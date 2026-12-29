#include "internal.h"
#include <stdlib.h>

int grid_init(Grid *grid, unsigned count) {
    grid->capacity = 1;
    while (grid->capacity < count * 2) grid->capacity *= 2;
    grid->table = malloc((size_t)grid->capacity * sizeof(*grid->table));
    grid->next = malloc((size_t)count * sizeof(*grid->next));
    return grid->table && grid->next;
}

void grid_free(Grid *grid) {
    free(grid->table);
    free(grid->next);
}

static unsigned slot_for(const Grid *grid, const int64_t cell[3], uint64_t *collisions) {
    uint64_t hash = (uint64_t)cell[0] * UINT64_C(0x9e3779b97f4a7c15);
    hash ^= (uint64_t)cell[1] * UINT64_C(0xbf58476d1ce4e5b9);
    hash ^= (uint64_t)cell[2] * UINT64_C(0x94d049bb133111eb);
    unsigned index = (unsigned)dm_rng(&hash) & (grid->capacity - 1);
    while (grid->table[index].head != DM_NONE &&
           memcmp(grid->table[index].key, cell, sizeof(grid->table[index].key))) {
        if (collisions) ++*collisions;
        index = (index + 1) & (grid->capacity - 1);
    }
    return index;
}

static void cell_coords(const Grid *grid, const Particles *p, unsigned i, int64_t cell[3]) {
    for (unsigned k = 0; k < 3; ++k) {
        double value = floor(p->x[k][i] / grid->width);
        cell[k] = (int64_t)fmin(0x1p62, fmax(-0x1p62, value));
    }
}

void grid_build(Grid *grid, const Particles *p, double width) {
    grid->width = width;
    grid->used = 0;
    grid->collisions = 0;
    for (unsigned i = 0; i < grid->capacity; ++i) grid->table[i].head = DM_NONE;
    for (unsigned i = 0; i < p->count; ++i) {
        int64_t coords[3];
        cell_coords(grid, p, i, coords);
        Cell *cell = &grid->table[slot_for(grid, coords, &grid->collisions)];
        if (cell->head == DM_NONE) {
            memcpy(cell->key, coords, sizeof(cell->key));
            ++grid->used;
        }
        grid->next[i] = cell->head;
        cell->head = i;
    }
}

void grid_pairs(const Grid *grid, const Particles *p, double radius, PairFn fn, void *ctx, uint64_t *candidates) {
    int range = (int)ceil(radius / grid->width);
    double r2 = sq(radius);
    for (unsigned i = 0; i < p->count; ++i) {
        int64_t cell[3];
        cell_coords(grid, p, i, cell);
        for (int x = -range; x <= range; ++x) {
            for (int y = -range; y <= range; ++y) {
                for (int z = -range; z <= range; ++z) {
                    const int64_t key[3] = {cell[0] + x, cell[1] + y, cell[2] + z};
                    unsigned slot = slot_for(grid, key, NULL);
                    for (unsigned j = grid->table[slot].head; j != DM_NONE && j > i; j = grid->next[j]) {
                        ++*candidates;
                        double d2 = 0;
                        for (unsigned k = 0; k < 3; ++k) d2 += sq(p->x[k][i] - p->x[k][j]);
                        if (d2 < r2) fn(ctx, i, j, d2);
                    }
                }
            }
        }
    }
}
