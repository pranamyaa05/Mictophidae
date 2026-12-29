#include "internal.h"

double synchronized_step(DmSim *sim) {
    const Particles *p = &sim->p;
    const DmConfig *c = &sim->config;
    MinHeap *heap = &sim->schedule;
    /* Every particle proposes a dyadic step from its current softened acceleration.
       The earliest proposal is a synchronization point for the whole system. */
    heap->count = p->count;
    for (unsigned i = 0; i < p->count; ++i) {
        double acceleration = sqrt(sq(p->a[0][i]) + sq(p->a[1][i]) + sq(p->a[2][i]));
        double limit = acceleration > 0 ? c->eta * sqrt(c->softening / acceleration) : c->dt;
        double step = c->dt;
        while (step > limit && step * .5 >= c->min_dt) step *= .5;
        if (step > limit) step = c->min_dt;
        heap->events[i] = (Event){ .time = step, .id = i };
        heap->index[i] = i;
    }
    heapify(heap);
    ++sim->stats.heap_builds;
    Event earliest;
    if (heap_peek(heap, &earliest)) {
        ++sim->stats.heap_peeks;
        return earliest.time;
    }
    return c->dt;
}
