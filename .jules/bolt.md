## 2024-05-22 - [Throttling React State Updates in Animation Loop]
**Learning:** Frequent React state updates (e.g., 60fps) inside a `requestAnimationFrame` loop cause excessive re-renders and can degrade performance, even if React 18 batches updates. This is especially true when the state updates are only for UI display (like text counters) while the main animation (WebGL) runs independently.
**Action:** Always throttle UI state updates in high-frequency animation loops (e.g., update every 100ms instead of every frame) to balance smoothness and performance.

## 2024-05-22 - [Animation Loop Logic - Edge Cases]
**Learning:** When throttling updates in an animation loop, there's a risk of missing the final state update if the animation ends between throttle intervals. Also, checking `if (!startTime)` is buggy if `startTime` can be 0 (e.g., `performance.now()` returning 0 or forced 0 in tests).
**Action:** Always verify `startTime` with `undefined` check, and explicitly force a final UI update when the animation completes/promise resolves.
