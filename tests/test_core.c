#include "../core/internal.h"
#include <stdio.h>
#include <stdlib.h>

#define CHECK(condition) do { if (!(condition)) { \
    fprintf(stderr, "%s:%d: %s\n", __FILE__, __LINE__, #condition); exit(1); } } while (0)

static void test_profiles(void) {
    for (int p = DM_NFW; p <= DM_EINASTO; ++p) {
        double step = 1e-4, r = 340, a = 420, rho = 2e5;
        double derivative = (dm_profile_mass(p, r + step, a, rho, .18) -
                             dm_profile_mass(p, r - step, a, rho, .18)) / (2 * step);
        double expected = 4 * DM_PI * r * r * dm_profile_density(p, r, a, rho, .18);
        CHECK(fabs(derivative / expected - 1) < 1e-7);
        CHECK(dm_profile_mass(p, 0, a, rho, .18) == 0);
    }
    CHECK(fabs(dm_profile_mass(DM_PLUMMER, 420, 420, 3 / (4 * DM_PI * pow(420, 3)), .18)
               - pow(2, -1.5)) < 1e-14);
}

static void test_heap(void) {
    Event initial[] = {{5, 0}, {2, 1}, {3, 2}}, event;
    MinHeap heap;
    CHECK(heap_init(&heap, initial, 3, 6));
    CHECK(heap_peek(&heap, &event) && event.id == 1);
    CHECK(heap_insert(&heap, (Event){3, 3}));
    CHECK(heap_update(&heap, 0, 1));
    CHECK(!heap_insert(&heap, (Event){0, 0}));
    CHECK(heap_pop(&heap, &event) && event.id == 0);
    CHECK(heap_update(&heap, 1, 4));
    CHECK(heap_pop(&heap, &event) && event.id == 2);
    CHECK(heap_pop(&heap, &event) && event.id == 3);
    CHECK(heap_pop(&heap, &event) && event.id == 1);
    CHECK(!heap_pop(&heap, &event));
    heap_free(&heap);
}

typedef struct { unsigned pair_mask, count; } PairResult;
static void record_pair(void *ctx, unsigned i, unsigned j, double r2) {
    PairResult *result = ctx;
    (void)r2;
    result->pair_mask |= 1u << (4 * i + j);
    ++result->count;
}

static void test_neighbors(void) {
    Particles p = {0};
    Grid grid = {0};
    CHECK(particles_init(&p, 4));
    CHECK(grid_init(&grid, 4));
    const double x[] = {-0.4, 0.2, 0.8, 2.8};
    memcpy(p.x[0], x, sizeof(x));
    grid_build(&grid, &p, 1);
    PairResult result = {0};
    uint64_t candidates = 0;
    grid_pairs(&grid, &p, 1, record_pair, &result, &candidates);
    CHECK(result.count == 2 && result.pair_mask == ((1u << 1) | (1u << 6)));
    UnionFind sets = {0};
    CHECK(sets_init(&sets, 4));
    sets_reset(&sets, 4);
    sets_union(&sets, 0, 1);
    sets_union(&sets, 2, 1);
    CHECK(sets_find(&sets, 0) == sets_find(&sets, 2));
    CHECK(sets_find(&sets, 0) != sets_find(&sets, 3));
    sets_free(&sets);
    grid_free(&grid);
    particles_free(&p);
}

static void test_coincident(void) {
    Particles p = {0};
    Octree tree = {0};
    DmStats stats = {0};
    CHECK(particles_init(&p, 64));
    CHECK(tree_init(&tree, p.count, 1, DM_MAX_DEPTH));
    for (unsigned i = 0; i < p.count; ++i) p.mass[i] = 1;
    CHECK(tree_build(&tree, &p, 1));
    CHECK(tree.depth == DM_MAX_DEPTH);
    double energy = tree_gravity(&tree, &p, 1, .5, &stats);
    CHECK(fabs(energy + DM_G * 64 * 63 / 2) < 1e-9);
    CHECK(stats.pushes == stats.pops && stats.accepted == 0);
    for (unsigned i = 0; i < p.count; ++i) CHECK(p.a[0][i] == 0);
    particles_free(&p);
    tree_free(&tree);
}

static void test_scattering(void) {
    DmSim sim = {0};
    CHECK(particles_init(&sim.p, 2));
    CHECK(grid_init(&sim.grid, 2));
    sim.config.smoothing = 10;
    sim.config.sigma = 1;
    sim.p.mass[0] = sim.p.mass[1] = 1;
    sim.p.x[0][0] = -1;
    sim.p.x[0][1] = 1;
    sim.p.v[0][0] = -1;
    sim.p.v[0][1] = 1;
    const unsigned trials = 20000;
    for (unsigned i = 0; i < trials; ++i) {
        scatter_step(&sim, 1);
        double speed2 = 0;
        for (unsigned k = 0; k < 3; ++k) {
            CHECK(fabs(sim.p.v[k][0] + sim.p.v[k][1]) < 1e-12);
            speed2 += sq(sim.p.v[k][0]) + sq(sim.p.v[k][1]);
        }
        CHECK(fabs(speed2 - 2) < 1e-11 && sim.stats.pairs == 1);
    }
    double expected = -expm1(-2 * DM_SIGMA * 3 / (4 * DM_PI * 1000));
    double actual = (double)sim.stats.scatter / trials;
    CHECK(fabs(actual - expected) < 5 * sqrt(expected * (1 - expected) / trials));
    printf("SIDM probability: expected %.5f, sampled %.5f (%u trials)\n", expected, actual, trials);
    grid_free(&sim.grid);
    particles_free(&sim.p);
}

static void compare_gravity(unsigned count) {
    DmConfig c = dm_default();
    c.count = count;
    DmSim *tree = dm_create(&c);
    c.direct = 1;
    DmSim *direct = dm_create(&c);
    CHECK(tree && direct);
    double error2 = 0, norm2 = 0;
    for (unsigned k = 0; k < 3; ++k) {
        CHECK(!memcmp(dm_position(tree, k), dm_position(direct, k), count * sizeof(double)));
        for (unsigned i = 0; i < count; ++i) {
            error2 += sq(tree->p.a[k][i] - direct->p.a[k][i]);
            norm2 += sq(direct->p.a[k][i]);
        }
    }
    DmStats a = dm_measure(tree), b = dm_measure(direct);
    double rms = sqrt(error2 / norm2);
    CHECK(rms < .04);
    CHECK(a.pushes == a.pops && a.nodes > 8 && a.accepted > 0);
    printf("%u particles: force error %.4f%% | tree %.3f ms + force %.3f ms | direct %.3f ms\n",
           count, rms * 100, a.tree_ms, a.force_ms, b.force_ms);
    dm_free(tree);
    dm_free(direct);
}

static double radius_fraction(const Particles *p, double radius) {
    unsigned selected = 0;
    for (unsigned i = 0; i < p->count; ++i) {
        double r2 = 0;
        for (unsigned k = 0; k < 3; ++k) r2 += sq(p->x[k][i]);
        if (r2 < sq(radius)) ++selected;
    }
    return (double)selected / p->count;
}

static void test_isolated(void) {
    DmConfig c = dm_default();
    c.preset = 1;
    c.count = 1024;
    c.direct = 1;
    DmSim *sim = dm_create(&c);
    CHECK(sim && dm_measure(sim).momentum < 1e-10);
    double before = radius_fraction(&sim->p, c.scale);
    double expected = pow(2, -1.5);
    CHECK(fabs(before - expected) < .06);
    CHECK(dm_advance(sim, 150));
    DmStats stats = dm_measure(sim);
    double after = radius_fraction(&sim->p, c.scale);
    CHECK(stats.time == 600 && fabs(stats.drift) < .001 && stats.momentum < 1e-9);
    CHECK(fabs(after - before) < .10);
    printf("Isolated halo, 600 Myr: energy drift %+.6f%%, fraction within scale radius %.3f → %.3f\n",
           stats.drift * 100, before, after);
    double map[32 * 32];
    CHECK(dm_mass_map(sim, 2, 32, 1e5, map));
    double mass = 0;
    for (unsigned i = 0; i < 32 * 32; ++i) mass += map[i] * sq(2e5 / 32);
    CHECK(fabs(mass / 1e12 - c.primary) < 1e-9);
    dm_free(sim);
}

static void test_convergence(void) {
    DmConfig c = dm_default();
    c.count = 128;
    c.direct = 1;
    c.dt = 8;
    DmSim *coarse = dm_create(&c);
    c.dt = 4;
    DmSim *medium = dm_create(&c);
    c.dt = 1;
    DmSim *fine = dm_create(&c);
    CHECK(coarse && medium && fine);
    CHECK(dm_advance(coarse, 20) && dm_advance(medium, 40) && dm_advance(fine, 160));
    double err_coarse = 0, err_medium = 0;
    for (unsigned k = 0; k < 3; ++k) {
        for (unsigned i = 0; i < c.count; ++i) {
            err_coarse += sq(coarse->p.x[k][i] - fine->p.x[k][i]);
            err_medium += sq(medium->p.x[k][i] - fine->p.x[k][i]);
        }
    }
    CHECK(err_medium * 4 < err_coarse);
    printf("Step convergence: 8 Myr RMS %.3f kpc, 4 Myr RMS %.3f kpc vs 1 Myr\n",
           sqrt(err_coarse / c.count), sqrt(err_medium / c.count));
    dm_free(coarse);
    dm_free(medium);
    dm_free(fine);
}

static void test_adaptive(void) {
    DmConfig c = dm_default();
    c.preset = 1;
    c.count = 384;
    c.direct = 1;
    c.dt = 12;
    c.adaptive = 1;
    DmSim *sim = dm_create(&c);
    CHECK(sim);
    double sum = 0;
    for (unsigned i = 0; i < 64; ++i) {
        CHECK(dm_advance(sim, 1));
        CHECK(sim->stats.last_dt >= c.min_dt && sim->stats.last_dt <= c.dt);
        sum += sim->stats.last_dt;
    }
    DmStats stats = dm_measure(sim);
    CHECK(stats.heap_builds == 64 && stats.heap_peeks == 64 && stats.time == sum && sum < 64 * c.dt);
    CHECK(fabs(stats.drift) < .001 && stats.momentum < 1e-9);
    printf("Adaptive CDM: %llu heap builds, %.1f Myr elapsed, energy drift %+.6f%%\n",
           (unsigned long long)stats.heap_builds, stats.time, stats.drift * 100);
    dm_free(sim);
    c.sigma = 1;
    CHECK(!dm_create(&c));
}

int main(void) {
    test_profiles();
    test_heap();
    test_neighbors();
    test_coincident();
    test_scattering();
    compare_gravity(1000);
    compare_gravity(3200);
    compare_gravity(10000);
    test_isolated();
    test_convergence();
    test_adaptive();
    puts("All C checks passed.");
}
