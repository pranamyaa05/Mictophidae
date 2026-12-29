#include "internal.h"
#include <stdlib.h>

uint64_t dm_rng(uint64_t *state) {
    uint64_t z = (*state += UINT64_C(0x9e3779b97f4a7c15));
    z = (z ^ (z >> 30)) * UINT64_C(0xbf58476d1ce4e5b9);
    z = (z ^ (z >> 27)) * UINT64_C(0x94d049bb133111eb);
    return z ^ (z >> 31);
}

double dm_uniform(uint64_t *state) {
    return (1.0 + (double)(dm_rng(state) >> 12)) / 4503599627370497.0;
}

void dm_direction(uint64_t *state, double unit[3]) {
    unit[2] = 2 * dm_uniform(state) - 1;
    double phase = 2 * DM_PI * dm_uniform(state);
    double radius = sqrt(1 - sq(unit[2]));
    unit[0] = radius * cos(phase);
    unit[1] = radius * sin(phase);
}

int particles_init(Particles *p, unsigned count) {
    p->count = count;
    p->storage = calloc((size_t)count * 12, sizeof(double));
    p->scatter = calloc(count, sizeof(*p->scatter));
    p->halo = calloc(count, sizeof(*p->halo));
    if (!p->storage || !p->halo || !p->scatter) return 0;
    for (unsigned axis = 0; axis < 3; ++axis) {
        p->x[axis] = p->storage + (size_t)axis * count;
        p->v[axis] = p->storage + (size_t)(axis + 3) * count;
        p->a[axis] = p->storage + (size_t)(axis + 6) * count;
    }
    p->mass = p->storage + (size_t)9 * count;
    p->density = p->mass + count;
    p->optical = p->density + count;
    return 1;
}

void particles_free(Particles *p) {
    free(p->storage);
    free(p->halo);
    free(p->scatter);
}

static void plummer(DmSim *sim, unsigned start, unsigned end, double mass, double scale,
                    unsigned halo, double offset, double impact, double speed) {
    Particles *p = &sim->p;
    double position_sum[3] = {0}, velocity_sum[3] = {0};
    double particle_mass = mass / (end - start);
    double max_pdf = (2.0 / 9) * pow(7.0 / 9, 3.5);
    for (unsigned i = start; i < end; ++i) {
        double u = dm_uniform(&sim->rng);
        double radius = scale / sqrt(expm1((-2.0 / 3) * log(u)));
        double q;
        do { q = dm_uniform(&sim->rng); }
        while (dm_uniform(&sim->rng) * max_pdf > sq(q) * pow(1 - sq(q), 3.5));
        double speed_local = q * sqrt(2 * DM_G * mass / hypot(radius, scale));
        double position[3], velocity[3];
        dm_direction(&sim->rng, position);
        dm_direction(&sim->rng, velocity);
        p->mass[i] = particle_mass;
        p->halo[i] = (unsigned char)halo;
        for (unsigned k = 0; k < 3; ++k) {
            p->x[k][i] = radius * position[k];
            p->v[k][i] = speed_local * velocity[k];
            position_sum[k] += p->x[k][i];
            velocity_sum[k] += p->v[k][i];
        }
    }
    const double shift[3] = { offset, impact, 0 };
    for (unsigned k = 0; k < 3; ++k) {
        for (unsigned i = start; i < end; ++i) {
            p->x[k][i] += shift[k] - position_sum[k] / (end - start);
            p->v[k][i] += (k == 0 ? speed : 0) - velocity_sum[k] / (end - start);
        }
    }
}

void halo_initialize(DmSim *sim) {
    DmConfig c = sim->config;
    if (c.preset == 1) {
        plummer(sim, 0, c.count, c.primary, c.scale, 0, 0, 0, 0);
        return;
    }
    double secondary_share = c.ratio / (1 + c.ratio);
    unsigned cut = (unsigned)round(c.count * (1 - secondary_share));
    double speed = c.speed * DM_KMS;
    plummer(sim, 0, cut, c.primary, c.scale, 0, -c.separation * secondary_share,
            -c.impact * secondary_share, speed * secondary_share);
    plummer(sim, cut, c.count, c.primary * c.ratio, c.scale * cbrt(c.ratio), 1,
            c.separation * (1 - secondary_share), c.impact * (1 - secondary_share),
            -speed * (1 - secondary_share));
}

double direct_gravity(Particles *p, double softening) {
    double potential = 0;
    for (unsigned k = 0; k < 3; ++k) memset(p->a[k], 0, p->count * sizeof(double));
    for (unsigned i = 0; i < p->count; ++i) {
        for (unsigned j = i + 1; j < p->count; ++j) {
            double d[3], r2 = sq(softening);
            for (unsigned k = 0; k < 3; ++k) {
                d[k] = p->x[k][j] - p->x[k][i];
                r2 += sq(d[k]);
            }
            double factor = DM_G / sqrt(r2);
            potential -= p->mass[i] * p->mass[j] * factor;
            for (unsigned k = 0; k < 3; ++k) {
                double acceleration = factor * d[k] / r2;
                p->a[k][i] += p->mass[j] * acceleration;
                p->a[k][j] -= p->mass[i] * acceleration;
            }
        }
    }
    return potential;
}
