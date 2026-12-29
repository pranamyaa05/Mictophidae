#include "internal.h"

typedef struct {
    DmSim *sim;
    double volume_inverse, sigma_dt;
} ScatterContext;

void scatter_elastic(double first[3], double second[3], double m1, double m2, uint64_t *seed) {
    double relative2 = 0, center[3], direction[3];
    for (unsigned k = 0; k < 3; ++k) {
        relative2 += sq(first[k] - second[k]);
        center[k] = (m1 * first[k] + m2 * second[k]) / (m1 + m2);
    }
    double relative_speed = sqrt(relative2);
    dm_direction(seed, direction);
    for (unsigned k = 0; k < 3; ++k) {
        first[k] = center[k] + m2 / (m1 + m2) * relative_speed * direction[k];
        second[k] = center[k] - m1 / (m1 + m2) * relative_speed * direction[k];
    }
}

static void scatter_pair(void *raw, unsigned i, unsigned j, double distance2) {
    ScatterContext *context = raw;
    DmSim *sim = context->sim;
    Particles *p = &sim->p;
    double velocity1[3], velocity2[3], relative2 = 0;
    for (unsigned k = 0; k < 3; ++k) {
        velocity1[k] = p->v[k][i];
        velocity2[k] = p->v[k][j];
        relative2 += sq(velocity1[k] - velocity2[k]);
    }
    /* Normalized top-hat kernel. The symmetric mass weight is exact for equal weights. */
    double mass = (p->mass[i] + p->mass[j]) * 0.5;
    double optical = mass * sqrt(relative2) * context->volume_inverse * context->sigma_dt;
    double probability = -expm1(-optical);
    sim->stats.max_pair_probability = fmax(sim->stats.max_pair_probability, probability);
    p->optical[i] += optical;
    p->optical[j] += optical;
    p->density[i] += p->mass[j] * context->volume_inverse;
    p->density[j] += p->mass[i] * context->volume_inverse;
    ++sim->stats.pairs;
    (void)distance2;
    if (dm_uniform(&sim->rng) >= probability) return;
    scatter_elastic(velocity1, velocity2, p->mass[i], p->mass[j], &sim->rng);
    for (unsigned k = 0; k < 3; ++k) {
        p->v[k][i] = velocity1[k];
        p->v[k][j] = velocity2[k];
    }
    ++sim->stats.scatter;
    ++p->scatter[i];
    ++p->scatter[j];
}

void scatter_step(DmSim *sim, double dt) {
    Particles *p = &sim->p;
    double radius = sim->config.smoothing;
    grid_build(&sim->grid, p, radius);
    sim->stats.cells = sim->grid.used;
    sim->stats.collisions = sim->grid.collisions;
    sim->stats.candidates = sim->stats.pairs = 0;
    sim->stats.max_pair_probability = sim->stats.max_particle_optical_depth = 0;
    memset(p->optical, 0, p->count * sizeof(double));
    memset(p->density, 0, p->count * sizeof(double));
    ScatterContext context = {sim, 3 / (4 * DM_PI * radius * sq(radius)), dt * sim->config.sigma * DM_SIGMA};
    grid_pairs(&sim->grid, p, radius, scatter_pair, &context, &sim->stats.candidates);
    for (unsigned i = 0; i < p->count; ++i) {
        sim->stats.max_particle_optical_depth = fmax(sim->stats.max_particle_optical_depth, p->optical[i]);
    }
}
