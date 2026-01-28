# AI Bug Analysis & Solution Plan

## Issue Description
Occasionally, the game gets stuck when it is the AI's turn. The Analysis pane suggests an illegal move, such as **"Take 0 from heap 1"**.

## Root Cause Analysis
The issue lies in the `getOptimalMove` function within `src/logic/nimCore.ts`. This function implements the standard Nim strategy with a "Misère adjustment" (The Golden Rule).

### Current Flawed Logic:
```typescript
const count = heaps[i] - target;
const newHeaps = applyMoveToHeaps(heaps, { heapIndex: i, count });

const multiHeaps = newHeaps.filter(h => h > 1).length;
if (multiHeaps === 0) {
    const othersCount = newHeaps.filter((h, idx) => idx !== i && h === 1).length;
    return { heapIndex: i, count: heaps[i] - (othersCount % 2 === 0 ? 1 : 0) };
}
```

### The Bug:
When all heaps are already of size 1 (e.g., `[1, 1, 1]`):
1. `nimSum` is 1.
2. The loop finds `heapIndex: 0` where `target = 1 ^ 1 = 0`.
3. `count` is calculated as `1 - 0 = 1`.
4. `newHeaps` becomes `[0, 1, 1]`.
5. `multiHeaps` is 0 (as expected).
6. `othersCount` (number of 1s at indices other than 0) is **2**.
7. Since `othersCount` is even, the logic returns `count: heaps[0] - 1 = 1 - 1 = 0`.
8. Result: **Illegal move "Take 0 from Heap 1"**.

## Proposed Solution
Refactor `getOptimalMove` to ensure the "Golden Rule" is only applied when the move actually *changes* the number of heaps greater than 1 from 1 to 0.

### Revised Logic:
1. Identify if there is exactly one heap with more than 1 token.
2. If so, and we are proposing a move in that heap, adjust the move to leave an odd number of 1-size heaps.
3. If there are no heaps > 1 or more than one heap > 1, follow standard Nim-sum strategy.

## Verification Plan
1. **Unit Tests**: Add a specific test case to `src/logic/nimCore.test.ts` for the `[1, 1, 1]` state and other edge cases.
2. **Analysis Pane Verification**: Verify that the "Best Move" in the analysis pane always displays a legal move even when all heaps are size 1.
3. **End-to-End Play**: Run a full game against a "Grandmaster" AI to ensure no stalls occur.
