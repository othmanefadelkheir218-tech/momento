// ── Which hero frame to download next (desktop, "full" mode) ──
// Base order: coarse-to-fine (every 16th frame, then every 8th, 4th, 2nd, then all), so a frame close
// to any scroll position is ready early.
// 1. The first `headCount` frames of that order (every 16th + every 8th) always come first: wherever the
//    hero is, a frame at most 8 away is then ready, so a missing frame never makes a big jump.
// 2. Then the frames JUST AHEAD of the scroll: on a first visit (empty cache) the coarse order alone
//    meant the hero often reached frames that were not there yet, so it held an older frame and then
//    jumped (measured: only 81 of 193 frames shown at 20 Mbps).
// 3. Then the rest of the coarse-to-fine order.

/** How many frames past the scroll position are fetched before the rest. */
const AHEAD = 14;

export function createFrameQueue(baseOrder: number[], count: number, headCount: number) {
    const requested = new Set<number>();
    let base = 0; // position in baseOrder

    const fromBase = (): number | undefined => {
        while (base < baseOrder.length) {
            const i = baseOrder[base++];
            if (!requested.has(i)) {
                requested.add(i);
                return i;
            }
        }
        return undefined;
    };

    /** Next frame to download, or undefined when all are requested.
     *  `at`: frame shown now, `target`: frame the scroll is heading to, `dir`: +1 down / -1 up. */
    const next = (at: number, target: number, dir: number): number | undefined => {
        if (base < headCount) return fromBase();
        const from = Math.min(at, target) - (dir < 0 ? AHEAD : 0);
        const to = Math.max(at, target) + (dir > 0 ? AHEAD : 0);
        // in the order they will be shown, every 4th first, then every 2nd, then the rest
        for (const step of [4, 2, 1]) {
            for (let k = 0; k <= to - from; k++) {
                const i = dir < 0 ? to - k : from + k;
                if (i < 0 || i >= count || i % step !== 0 || requested.has(i)) continue;
                requested.add(i);
                return i;
            }
        }
        return fromBase();
    };

    const take = (i: number) => requested.add(i);

    return { next, take };
}
