#ifndef DM_INTERNAL_H
#define DM_INTERNAL_H
#include "dm.h"
#include <math.h>
#include <string.h>

#define DM_G 4.49850
#define DM_KMS 0.001022712165
#define DM_SIGMA 208.842
#define DM_PI 3.14159265358979323846
#define DM_MAX_DEPTH 24
#define DM_NONE UINT32_MAX

typedef struct {
    double *storage;
    double *x[3], *v[3], *a[3], *mass, *density, *optical;
    uint32_t *scatter;
    unsigned char *halo;
    unsigned count;
} Particles;

typedef struct {
    double center[3], half, mass, com[3];
    unsigned child[8], head, size, level;
} OctNode;

typedef struct {
    OctNode *nodes;
    unsigned *next;
    unsigned used, capacity, leaf, max_depth, depth;
} Octree;

typedef struct {
    int64_t key[3];
    unsigned head;
} Cell;

typedef struct {
    Cell *table;
    unsigned *next;
    unsigned capacity, used;
    uint64_t collisions;
    double width;
} Grid;

typedef struct { unsigned *parent, *size; } UnionFind;
typedef struct { double time; unsigned id; } Event;
typedef struct { Event *events; unsigned *index; unsigned count, capacity; } MinHeap;

struct DmSim {
    DmConfig config;
    Particles p;
    Octree tree;
    Grid grid;
    UnionFind sets;
    DmGroup *groups;
    MinHeap schedule;
    DmStats stats;
    uint64_t rng;
    double initial_energy;
};

static inline double sq(double v) { return v * v; }

uint64_t dm_rng(uint64_t *state);
double dm_uniform(uint64_t *state);
void dm_direction(uint64_t *state, double unit[3]);
int particles_init(Particles *p, unsigned count);
void particles_free(Particles *p);
void halo_initialize(DmSim *sim);
double direct_gravity(Particles *p, double softening);
int tree_init(Octree *tree, unsigned count, unsigned leaf, unsigned depth);
void tree_free(Octree *tree);
int tree_build(Octree *tree, const Particles *p, double softening);
double tree_gravity(const Octree *tree, Particles *p, double softening, double theta, DmStats *stats);
int grid_init(Grid *grid, unsigned count);
void grid_free(Grid *grid);
void grid_build(Grid *grid, const Particles *p, double width);
typedef void (*PairFn)(void *ctx, unsigned i, unsigned j, double distance2);
void grid_pairs(const Grid *grid, const Particles *p, double radius, PairFn fn, void *ctx, uint64_t *candidates);
int sets_init(UnionFind *sets, unsigned count);
void sets_free(UnionFind *sets);
void sets_reset(UnionFind *sets, unsigned count);
unsigned sets_find(UnionFind *sets, unsigned i);
void sets_union(UnionFind *sets, unsigned i, unsigned j);
int heap_init(MinHeap *heap, const Event *events, unsigned count, unsigned capacity);
void heap_free(MinHeap *heap);
int heap_insert(MinHeap *heap, Event event);
int heap_peek(const MinHeap *heap, Event *event);
int heap_pop(MinHeap *heap, Event *event);
int heap_update(MinHeap *heap, unsigned id, double time);
void heapify(MinHeap *heap);
double synchronized_step(DmSim *sim);
void scatter_step(DmSim *sim, double dt);
void scatter_elastic(double first[3], double second[3], double m1, double m2, uint64_t *seed);
void measure_groups(DmSim *sim);
#endif
