#ifndef DM_H
#define DM_H
#include <stddef.h>
#include <stdint.h>

typedef struct DmSim DmSim;

typedef struct {
    unsigned count, preset, direct, leaf, depth, adaptive;
    uint64_t seed;
    double primary, ratio, scale, separation, speed, impact;
    double dt, softening, theta, sigma, smoothing, link, min_dt, eta;
} DmConfig;

typedef struct {
    double time, separation, energy, kinetic, potential, momentum, angular;
    double drift, virial, max_pair_probability, max_particle_optical_depth;
    uint64_t step, scatter, nodes, opened, accepted, pushes, pops, interactions;
    uint64_t cells, collisions, candidates, pairs, groups, largest, depth;
    double tree_ms, force_ms, last_dt;
    uint64_t heap_builds, heap_peeks;
} DmStats;

typedef struct {
    double mass, center[3];
    unsigned count;
} DmGroup;

enum DmProfile { DM_NFW, DM_PLUMMER, DM_HERNQUIST, DM_BURKERT, DM_EINASTO };

DmConfig dm_default(void);
DmSim *dm_create(const DmConfig *config);
void dm_free(DmSim *sim);
int dm_advance(DmSim *sim, unsigned steps);
DmStats dm_measure(DmSim *sim);
const double *dm_position(const DmSim *sim, unsigned axis);
const double *dm_velocity(const DmSim *sim, unsigned axis);
const double *dm_acceleration(const DmSim *sim, unsigned axis);
const double *dm_mass(const DmSim *sim);
const unsigned char *dm_halo(const DmSim *sim);
void dm_snapshot(const DmSim *sim, float *xyzh);
size_t dm_boxes(const DmSim *sim, unsigned max_level, float *xyzh, size_t capacity);
size_t dm_groups(const DmSim *sim, DmGroup *groups, size_t capacity);
int dm_mass_map(const DmSim *sim, unsigned axis, unsigned bins, double radius, double *out);
double dm_profile_mass(enum DmProfile profile, double radius, double scale, double rho, double alpha);
double dm_profile_density(enum DmProfile profile, double radius, double scale, double rho, double alpha);
#endif
