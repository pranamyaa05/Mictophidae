#include "internal.h"

static void link_pair(void *context, unsigned i, unsigned j, double distance2) {
    (void)distance2;
    sets_union(context, i, j);
}

void measure_groups(DmSim *sim) {
    const Particles *p = &sim->p;
    unsigned n = p->count;
    sets_reset(&sim->sets, n);
    grid_build(&sim->grid, p, sim->config.link);
    uint64_t candidates = 0;
    grid_pairs(&sim->grid, p, sim->config.link, link_pair, &sim->sets, &candidates);
    memset(sim->groups, 0, n * sizeof(*sim->groups));
    for (unsigned i = 0; i < n; ++i) {
        unsigned root = sets_find(&sim->sets, i);
        DmGroup *group = &sim->groups[root];
        ++group->count;
        group->mass += p->mass[i];
        for (unsigned k = 0; k < 3; ++k) group->center[k] += p->mass[i] * p->x[k][i];
    }
    sim->stats.groups = sim->stats.largest = 0;
    for (unsigned i = 0; i < n; ++i) {
        DmGroup *group = &sim->groups[i];
        if (!group->count) continue;
        ++sim->stats.groups;
        if (group->count > sim->stats.largest) sim->stats.largest = group->count;
        for (unsigned k = 0; k < 3; ++k) group->center[k] /= group->mass;
    }
    if (!sim->config.sigma) {
        sim->stats.cells = sim->grid.used;
        sim->stats.collisions = sim->grid.collisions;
        sim->stats.candidates = candidates;
    }
}

DmStats dm_measure(DmSim *sim) {
    if (!sim) return (DmStats){0};
    measure_groups(sim);
    Particles *p = &sim->p;
    DmStats *s = &sim->stats;
    double momentum[3] = {0}, angular[3] = {0}, center[2][3] = {{0}}, mass[2] = {0};
    s->kinetic = 0;
    for (unsigned i = 0; i < p->count; ++i) {
        unsigned halo = p->halo[i];
        mass[halo] += p->mass[i];
        for (unsigned k = 0; k < 3; ++k) {
            s->kinetic += 0.5 * p->mass[i] * sq(p->v[k][i]);
            momentum[k] += p->mass[i] * p->v[k][i];
            center[halo][k] += p->mass[i] * p->x[k][i];
            unsigned a = (k + 1) % 3, b = (k + 2) % 3;
            angular[k] += p->mass[i] * (p->x[a][i] * p->v[b][i] - p->x[b][i] * p->v[a][i]);
        }
    }
    s->momentum = sqrt(sq(momentum[0]) + sq(momentum[1]) + sq(momentum[2]));
    s->angular = sqrt(sq(angular[0]) + sq(angular[1]) + sq(angular[2]));
    s->energy = s->potential + s->kinetic;
    s->virial = -2 * s->kinetic / s->potential;
    s->drift = sim->initial_energy
        ? (s->energy - sim->initial_energy) / fabs(sim->initial_energy) : 0;
    s->separation = 0;
    if (mass[1]) {
        for (unsigned k = 0; k < 3; ++k) s->separation += sq(center[1][k] / mass[1] - center[0][k] / mass[0]);
        s->separation = sqrt(s->separation);
    }
    return *s;
}

size_t dm_groups(const DmSim *sim, DmGroup *groups, size_t capacity) {
    if (!sim || !groups) return 0;
    size_t written = 0;
    for (unsigned i = 0; i < sim->p.count && written < capacity; ++i) {
        if (sim->groups[i].count) groups[written++] = sim->groups[i];
    }
    return written;
}

int dm_mass_map(const DmSim *sim, unsigned axis, unsigned bins, double radius, double *out) {
    if (!sim || !out || axis >= 3 || bins < 2 || bins > 1024 || !isfinite(radius) || radius <= 0) return 0;
    memset(out, 0, (size_t)bins * bins * sizeof(double));
    double width = 2 * radius / bins, factor = 1 / sq(width);
    for (unsigned i = 0; i < sim->p.count; ++i) {
        double x = (sim->p.x[(axis + 1) % 3][i] + radius) / width;
        double y = (sim->p.x[(axis + 2) % 3][i] + radius) / width;
        if (x >= 0 && y >= 0 && x < bins && y < bins) {
            out[(size_t)y * bins + (size_t)x] += sim->p.mass[i] * 1e12 * factor;
        }
    }
    return 1;
}
