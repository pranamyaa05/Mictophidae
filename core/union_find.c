#include "internal.h"
#include <stdlib.h>

int sets_init(UnionFind *sets, unsigned count) {
    sets->parent = malloc((size_t)count * sizeof(*sets->parent));
    sets->size = malloc((size_t)count * sizeof(*sets->size));
    return sets->parent && sets->size;
}

void sets_free(UnionFind *sets) {
    free(sets->parent);
    free(sets->size);
}

void sets_reset(UnionFind *sets, unsigned count) {
    for (unsigned i = 0; i < count; ++i) {
        sets->parent[i] = i;
        sets->size[i] = 1;
    }
}

unsigned sets_find(UnionFind *sets, unsigned i) {
    unsigned root = i;
    while (sets->parent[root] != root) root = sets->parent[root];
    while (i != root) {
        unsigned parent = sets->parent[i];
        sets->parent[i] = root;
        i = parent;
    }
    return root;
}

void sets_union(UnionFind *sets, unsigned i, unsigned j) {
    i = sets_find(sets, i);
    j = sets_find(sets, j);
    if (i == j) return;
    if (sets->size[i] < sets->size[j]) {
        unsigned swap = i;
        i = j;
        j = swap;
    }
    sets->parent[j] = i;
    sets->size[i] += sets->size[j];
}
