#include "internal.h"
#include <stdlib.h>

int tree_init(Octree *tree, unsigned count, unsigned leaf, unsigned depth) {
    tree->next = malloc((size_t)count * sizeof(*tree->next));
    tree->leaf = leaf;
    tree->max_depth = depth;
    return tree->next != NULL;
}

void tree_free(Octree *tree) {
    free(tree->nodes);
    free(tree->next);
}

static unsigned new_node(Octree *tree, const double center[3], double half, unsigned level) {
    if (tree->used == tree->capacity) {
        unsigned capacity = tree->capacity ? tree->capacity * 2 : 128;
        OctNode *nodes = realloc(tree->nodes, (size_t)capacity * sizeof(*nodes));
        if (!nodes) return DM_NONE;
        tree->nodes = nodes;
        tree->capacity = capacity;
    }
    unsigned index = tree->used++;
    OctNode *node = &tree->nodes[index];
    *node = (OctNode){ .half = half, .head = DM_NONE, .level = level };
    memcpy(node->center, center, sizeof(node->center));
    for (unsigned k = 0; k < 8; ++k) node->child[k] = DM_NONE;
    if (level > tree->depth) tree->depth = level;
    return index;
}

static unsigned octant(const OctNode *node, const Particles *p, unsigned i) {
    return (unsigned)(p->x[0][i] >= node->center[0])
        | ((unsigned)(p->x[1][i] >= node->center[1]) << 1)
        | ((unsigned)(p->x[2][i] >= node->center[2]) << 2);
}

static unsigned append_child(Octree *tree, unsigned index, unsigned oct) {
    const OctNode *node = &tree->nodes[index];
    if (node->child[oct] != DM_NONE) return node->child[oct];
    double center[3], half = node->half * 0.5;
    for (unsigned k = 0; k < 3; ++k) {
        center[k] = node->center[k] + ((oct & (1u << k)) ? half : -half);
    }
    unsigned child = new_node(tree, center, half, node->level + 1);
    tree->nodes[index].child[oct] = child;
    return child;
}

static int insert(Octree *tree, const Particles *p, unsigned index, unsigned particle) {
    OctNode *node = &tree->nodes[index];
    /* Internal nodes have size zero and a sentinel head distinct from a fresh leaf. */
    if (node->head == p->count) {
        unsigned child = append_child(tree, index, octant(node, p, particle));
        return child != DM_NONE && insert(tree, p, child, particle);
    }
    if (node->size < tree->leaf || node->level == tree->max_depth) {
        tree->next[particle] = node->head;
        node->head = particle;
        ++node->size;
        return 1;
    }
    unsigned old = node->head;
    node->head = p->count;
    node->size = 0;
    while (old != DM_NONE) {
        unsigned next = tree->next[old];
        if (!insert(tree, p, index, old)) return 0;
        old = next;
    }
    return insert(tree, p, index, particle);
}

int tree_build(Octree *tree, const Particles *p, double softening) {
    double center[3], half = softening;
    for (unsigned k = 0; k < 3; ++k) {
        double lo = p->x[k][0], hi = lo;
        for (unsigned i = 1; i < p->count; ++i) {
            lo = fmin(lo, p->x[k][i]);
            hi = fmax(hi, p->x[k][i]);
        }
        center[k] = (hi + lo) * 0.5;
        half = fmax(half, (hi - lo) * 0.5);
    }
    tree->used = tree->depth = 0;
    if (new_node(tree, center, half * 1.000001, 0) == DM_NONE) return 0;
    for (unsigned i = 0; i < p->count; ++i) if (!insert(tree, p, 0, i)) return 0;
    for (unsigned index = tree->used; index-- > 0;) {
        OctNode *node = &tree->nodes[index];
        if (node->head == p->count) {
            for (unsigned oct = 0; oct < 8; ++oct) {
                if (node->child[oct] == DM_NONE) continue;
                const OctNode *child = &tree->nodes[node->child[oct]];
                node->mass += child->mass;
                for (unsigned k = 0; k < 3; ++k) node->com[k] += child->mass * child->com[k];
            }
        } else {
            for (unsigned i = node->head; i != DM_NONE; i = tree->next[i]) {
                node->mass += p->mass[i];
                for (unsigned k = 0; k < 3; ++k) node->com[k] += p->mass[i] * p->x[k][i];
            }
        }
        for (unsigned k = 0; k < 3; ++k) node->com[k] /= node->mass;
    }
    return 1;
}

static double force_term(const double delta[3], double r2, double mass, double acceleration[3]) {
    double phi = DM_G * mass / sqrt(r2);
    for (unsigned k = 0; k < 3; ++k) acceleration[k] += delta[k] * phi / r2;
    return -phi;
}

double tree_gravity(const Octree *tree, Particles *p, double softening, double theta, DmStats *s) {
    double potential = 0, eps2 = sq(softening);
    uint64_t opened = 0, accepted = 0, pushes = 0, pops = 0, interactions = 0;
#ifdef _OPENMP
    #pragma omp parallel for schedule(static) reduction(+:potential,opened,accepted,pushes,pops,interactions)
#endif
    for (unsigned i = 0; i < p->count; ++i) {
        typedef struct { unsigned index; unsigned contains_target; } Entry;
        /* Depth-first walk adds at most seven pending siblings at each level. */
        Entry stack[1 + 7 * DM_MAX_DEPTH];
        unsigned top = 0;
        stack[top++] = (Entry){0, 1};
        ++pushes;
        double a[3] = {0}, phi = 0;
        while (top) {
            Entry entry = stack[--top];
            ++pops;
            const OctNode *node = &tree->nodes[entry.index];
            if (node->head != p->count) {
                for (unsigned j = node->head; j != DM_NONE; j = tree->next[j]) {
                    if (i == j) continue;
                    double d[3], r2 = eps2;
                    for (unsigned k = 0; k < 3; ++k) {
                        d[k] = p->x[k][j] - p->x[k][i];
                        r2 += sq(d[k]);
                    }
                    phi += force_term(d, r2, p->mass[j], a);
                    ++interactions;
                }
                continue;
            }
            double d[3], r2 = 0;
            for (unsigned k = 0; k < 3; ++k) {
                d[k] = node->com[k] - p->x[k][i];
                r2 += sq(d[k]);
            }
            if (!entry.contains_target && 4 * sq(node->half) < sq(theta) * r2) {
                phi += force_term(d, r2 + eps2, node->mass, a);
                ++accepted;
                ++interactions;
                continue;
            }
            unsigned target_octant = octant(node, p, i);
            for (unsigned oct = 0; oct < 8; ++oct) {
                if (node->child[oct] == DM_NONE) continue;
                stack[top++] = (Entry){node->child[oct], entry.contains_target && oct == target_octant};
                ++pushes;
            }
            ++opened;
        }
        for (unsigned k = 0; k < 3; ++k) p->a[k][i] = a[k];
        potential += phi * p->mass[i] * 0.5;
    }
    s->nodes = tree->used;
    s->depth = tree->depth;
    s->opened = opened;
    s->accepted = accepted;
    s->pushes = pushes;
    s->pops = pops;
    s->interactions = interactions;
    return potential;
}
