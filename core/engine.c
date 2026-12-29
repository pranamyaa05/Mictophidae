#define _POSIX_C_SOURCE 200809L
#include "internal.h"
#include <stdlib.h>
#include <time.h>

static double now_ms(void) {
    struct timespec stamp;
#ifdef _WIN32
    timespec_get(&stamp, TIME_UTC);
#else
    clock_gettime(CLOCK_MONOTONIC, &stamp);
#endif
    return (double)stamp.tv_sec * 1000 + (double)stamp.tv_nsec * 1e-6;
}

DmConfig dm_default(void) {
    return (DmConfig){
        .count = 3200, .leaf = 8, .depth = 20, .seed = 42,
        .primary = 1000, .ratio = 1, .scale = 420, .separation = 4000,
        .speed = 1000, .dt = 4, .softening = 35, .theta = 0.5,
        .smoothing = 120, .link = 125, .min_dt = 0.25, .eta = 0.08
    };
}

static int bounded(double v, double lo, double hi) { return isfinite(v) && v >= lo && v <= hi; }

static int valid(DmConfig c) {
    return c.count >= 32 && c.count <= 1000000 && (!c.direct || c.count <= 16000) &&
        c.preset <= 1 && c.direct <= 1 && c.adaptive <= 1 && c.leaf >= 1 && c.leaf <= 128 &&
        c.depth >= 1 && c.depth <= DM_MAX_DEPTH &&
        bounded(c.primary, 0.001, 1e6) && bounded(c.ratio, 0.1, 1) &&
        bounded(c.scale, 1, 1e5) && bounded(c.separation, 0, 1e6) &&
        bounded(c.speed, 0, 5e4) && bounded(c.impact, 0, 1e6) &&
        bounded(c.dt, 0.001, 40) && bounded(c.softening, 0.001, 1e4) &&
        bounded(c.theta, 0, 1.5) && bounded(c.sigma, 0, 5) &&
        bounded(c.smoothing, 0.01, 1e5) && bounded(c.link, 0.01, 1e5) &&
        (!c.adaptive || (!c.sigma && bounded(c.min_dt, .001, c.dt) && bounded(c.eta, .001, 1)));
}

static int update_force(DmSim *sim) {
    DmConfig c = sim->config;
    double start = now_ms();
    if (c.direct) {
        sim->stats.potential = direct_gravity(&sim->p, c.softening);
        sim->stats.interactions = (uint64_t)c.count * (c.count - 1) / 2;
        sim->stats.force_ms = now_ms() - start;
        return 1;
    }
    if (!tree_build(&sim->tree, &sim->p, c.softening)) return 0;
    double tree_end = now_ms();
    sim->stats.tree_ms = tree_end - start;
    sim->stats.potential = tree_gravity(&sim->tree, &sim->p, c.softening, c.theta, &sim->stats);
    sim->stats.force_ms = now_ms() - tree_end;
    return isfinite(sim->stats.potential);
}

DmSim *dm_create(const DmConfig *config) {
    if (!config || !valid(*config)) return NULL;
    DmConfig c = *config;
    DmSim *sim = calloc(1, sizeof(*sim));
    if (!sim) return NULL;
    sim->config = c;
    sim->rng = c.seed;
    sim->groups = calloc(c.count, sizeof(*sim->groups));
    if (!sim->groups || !particles_init(&sim->p, c.count) ||
        (!c.direct && !tree_init(&sim->tree, c.count, c.leaf, c.depth)) ||
        !grid_init(&sim->grid, c.count) || !sets_init(&sim->sets, c.count) ||
        (c.adaptive && !heap_init(&sim->schedule, NULL, 0, c.count))) goto error;
    halo_initialize(sim);
    if (!update_force(sim)) goto error;
    sim->initial_energy = dm_measure(sim).energy;
    return sim;
error:
    dm_free(sim);
    return NULL;
}

void dm_free(DmSim *sim) {
    if (!sim) return;
    particles_free(&sim->p);
    tree_free(&sim->tree);
    grid_free(&sim->grid);
    sets_free(&sim->sets);
    free(sim->groups);
    heap_free(&sim->schedule);
    free(sim);
}

static void kick(Particles *p, double dt) {
    for (unsigned k = 0; k < 3; ++k) {
        for (unsigned i = 0; i < p->count; ++i) p->v[k][i] += dt * p->a[k][i];
    }
}

static void drift(Particles *p, double dt) {
    for (unsigned k = 0; k < 3; ++k) {
        for (unsigned i = 0; i < p->count; ++i) p->x[k][i] += dt * p->v[k][i];
    }
}

int dm_advance(DmSim *sim, unsigned steps) {
    if (!sim) return 0;
    for (unsigned step = 0; step < steps; ++step) {
        double dt = sim->config.adaptive ? synchronized_step(sim) : sim->config.dt;
        kick(&sim->p, dt * 0.5);
        if (sim->config.sigma) {
            drift(&sim->p, dt * 0.5);
            scatter_step(sim, dt);
            drift(&sim->p, dt * 0.5);
        } else {
            drift(&sim->p, dt);
        }
        if (!update_force(sim)) return 0;
        kick(&sim->p, dt * 0.5);
        ++sim->stats.step;
        sim->stats.last_dt = dt;
        if (sim->config.adaptive) sim->stats.time += dt;
        else sim->stats.time = (double)sim->stats.step * dt;
    }
    return 1;
}

const double *dm_position(const DmSim *sim, unsigned axis) { return sim && axis < 3 ? sim->p.x[axis] : NULL; }
const double *dm_velocity(const DmSim *sim, unsigned axis) { return sim && axis < 3 ? sim->p.v[axis] : NULL; }
const double *dm_acceleration(const DmSim *sim, unsigned axis) { return sim && axis < 3 ? sim->p.a[axis] : NULL; }
const double *dm_mass(const DmSim *sim) { return sim ? sim->p.mass : NULL; }
const unsigned char *dm_halo(const DmSim *sim) { return sim ? sim->p.halo : NULL; }

void dm_snapshot(const DmSim *sim, float *xyzh) {
    for (unsigned i = 0; i < sim->p.count; ++i) {
        for (unsigned k = 0; k < 3; ++k) xyzh[4 * i + k] = (float)sim->p.x[k][i];
        xyzh[4 * i + 3] = (float)sim->p.halo[i];
    }
}

size_t dm_boxes(const DmSim *sim, unsigned max_level, float *xyzh, size_t capacity) {
    size_t count = 0;
    for (unsigned i = 0; i < sim->tree.used && count < capacity; ++i) {
        const OctNode *node = &sim->tree.nodes[i];
        if (node->level > max_level) continue;
        for (unsigned k = 0; k < 3; ++k) xyzh[count * 4 + k] = (float)node->center[k];
        xyzh[count++ * 4 + 3] = (float)node->half;
    }
    return count;
}
