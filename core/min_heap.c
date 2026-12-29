#include "internal.h"
#include <stdlib.h>

static int earlier(Event a, Event b) {
    return a.time < b.time || (a.time == b.time && a.id < b.id);
}

static void swap(MinHeap *heap, unsigned left, unsigned right) {
    Event temporary = heap->events[left];
    heap->events[left] = heap->events[right];
    heap->events[right] = temporary;
    heap->index[heap->events[left].id] = left;
    heap->index[heap->events[right].id] = right;
}

static void sink(MinHeap *heap, unsigned i) {
    while (2 * i + 1 < heap->count) {
        unsigned child = 2 * i + 1;
        if (child + 1 < heap->count && earlier(heap->events[child + 1], heap->events[child])) ++child;
        if (!earlier(heap->events[child], heap->events[i])) break;
        swap(heap, i, child);
        i = child;
    }
}

static void rise(MinHeap *heap, unsigned i) {
    while (i && earlier(heap->events[i], heap->events[(i - 1) / 2])) {
        swap(heap, i, (i - 1) / 2);
        i = (i - 1) / 2;
    }
}

int heap_init(MinHeap *heap, const Event *events, unsigned count, unsigned capacity) {
    *heap = (MinHeap){0};
    if (count > capacity || capacity == 0 || capacity > UINT32_MAX / 2 || (count && !events)) return 0;
    heap->events = malloc((size_t)capacity * sizeof(*heap->events));
    heap->index = malloc((size_t)capacity * sizeof(*heap->index));
    if (!heap->events || !heap->index) { heap_free(heap); return 0; }
    heap->count = count;
    heap->capacity = capacity;
    for (unsigned i = 0; i < capacity; ++i) heap->index[i] = DM_NONE;
    for (unsigned i = 0; i < count; ++i) {
        Event event = events[i];
        if (event.id >= capacity || heap->index[event.id] != DM_NONE || !isfinite(event.time)) {
            heap_free(heap);
            return 0;
        }
        heap->index[event.id] = i;
        heap->events[i] = event;
    }
    heapify(heap);
    return 1;
}

void heapify(MinHeap *heap) {
    for (unsigned i = heap->count / 2; i-- > 0;) sink(heap, i);
}

void heap_free(MinHeap *heap) {
    free(heap->events);
    free(heap->index);
    *heap = (MinHeap){0};
}

int heap_insert(MinHeap *heap, Event event) {
    if (event.id >= heap->capacity || heap->index[event.id] != DM_NONE || !isfinite(event.time)) return 0;
    unsigned i = heap->count++;
    heap->index[event.id] = i;
    heap->events[i] = event;
    rise(heap, i);
    return 1;
}

int heap_peek(const MinHeap *heap, Event *event) {
    if (!heap->count) return 0;
    *event = heap->events[0];
    return 1;
}

int heap_pop(MinHeap *heap, Event *event) {
    if (!heap_peek(heap, event)) return 0;
    swap(heap, 0, --heap->count);
    heap->index[event->id] = DM_NONE;
    sink(heap, 0);
    return 1;
}

int heap_update(MinHeap *heap, unsigned id, double time) {
    if (!isfinite(time) || id >= heap->capacity || heap->index[id] == DM_NONE) return 0;
    unsigned i = heap->index[id];
    double old = heap->events[i].time;
    heap->events[i].time = time;
    if (time < old) rise(heap, i);
    else sink(heap, i);
    return 1;
}
