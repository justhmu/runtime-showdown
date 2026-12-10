export type Watcher = () => void;

const subscribers = new Set<Watcher>;

const gcObserver = new FinalizationRegistry(() => {
    for (const s of subscribers) {
        s();
    }

    // Re-arm the canary to catch the next GC cycle
    armCanary();
});

let armed = false;
function armCanary() {
    armed = true;
    gcObserver.register({}, undefined);
}

export function watch(w:Watcher) {
    subscribers.add(w);
    if (!armed) {
        armCanary();
    }
}

export function unwatch(w: Watcher) {
    subscribers.delete(w);
}
