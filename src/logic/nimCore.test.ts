import { describe, it, expect } from 'vitest';
import {
    calculateNimSum,
    validateMove,
    applyMoveToHeaps,
    checkWinCondition,
    transitionState,
    getOptimalMove,
    getAIMove
} from './nimCore';

describe('nimCore', () => {
    describe('calculateNimSum', () => {
        it('should calculate XOR sum correctly', () => {
            expect(calculateNimSum([3, 4, 5])).toBe(3 ^ 4 ^ 5); // 2
            expect(calculateNimSum([1, 1, 1])).toBe(1);
            expect(calculateNimSum([0, 0, 0])).toBe(0);
        });
    });

    describe('validateMove', () => {
        const heaps = [3, 4, 5];
        it('should allow legal moves', () => {
            expect(validateMove(heaps, { heapIndex: 0, count: 1 })).toBe(true);
            expect(validateMove(heaps, { heapIndex: 1, count: 4 })).toBe(true);
            expect(validateMove(heaps, { heapIndex: 2, count: 5 })).toBe(true);
        });

        it('should disallow illegal moves', () => {
            expect(validateMove(heaps, { heapIndex: 0, count: 0 })).toBe(false);
            expect(validateMove(heaps, { heapIndex: 0, count: 4 })).toBe(false);
            expect(validateMove(heaps, { heapIndex: 3, count: 1 })).toBe(false);
            expect(validateMove(heaps, { heapIndex: -1, count: 1 })).toBe(false);
        });
    });

    describe('applyMoveToHeaps', () => {
        it('should update heaps correctly', () => {
            const heaps = [3, 4, 5];
            expect(applyMoveToHeaps(heaps, { heapIndex: 0, count: 1 })).toEqual([2, 4, 5]);
            expect(applyMoveToHeaps(heaps, { heapIndex: 1, count: 4 })).toEqual([3, 0, 5]);
        });

        it('should not mutate original heaps', () => {
            const heaps = [3, 4, 5];
            applyMoveToHeaps(heaps, { heapIndex: 0, count: 1 });
            expect(heaps).toEqual([3, 4, 5]);
        });
    });

    describe('checkWinCondition (Misère)', () => {
        it('should return isGameOver: true and winner: currentPlayer when no tokens left', () => {
            const heaps = [0, 0, 0];
            const result = checkWinCondition(heaps, 'human');
            expect(result.isGameOver).toBe(true);
            expect(result.winner).toBe('human');
        });

        it('should return isGameOver: false when tokens remain', () => {
            const heaps = [0, 1, 0];
            const result = checkWinCondition(heaps, 'human');
            expect(result.isGameOver).toBe(false);
            expect(result.winner).toBe(null);
        });
    });

    describe('transitionState', () => {
        it('should transition game state correctly', () => {
            const initialState = {
                heaps: [1, 0, 0],
                currentPlayer: 'human' as const,
                isGameOver: false,
                winner: null,
            };
            const move = { heapIndex: 0, count: 1 };
            const nextState = transitionState(initialState, move);

            expect(nextState.heaps).toEqual([0, 0, 0]);
            expect(nextState.currentPlayer).toBe('ai');
            expect(nextState.isGameOver).toBe(true);
            expect(nextState.winner).toBe('ai'); // AI wins because Human took the last token
        });
    });

    describe('getOptimalMove (Misère)', () => {
        it('should find a move to reduce nim-sum to 0 (normal case)', () => {
            const heaps = [3, 4, 5]; // nim-sum 2
            const move = getOptimalMove(heaps);
            const newHeaps = applyMoveToHeaps(heaps, move);
            expect(calculateNimSum(newHeaps)).toBe(0);
        });

        it('should apply Misère "Golden Rule": leave odd number of 1s when possible', () => {
            // Case where only one heap has size > 1
            // Heaps: [3, 1, 1]. Nim-sum: 3.
            // Normal Nim would reduce to [0, 1, 1] (nim-sum 0).
            // But in Misère, [0, 1, 1] is a loss for the next player IF they follow rules?
            // Wait, if I leave [1, 1, 1], the next player takes one, leaves [1, 1], then I take one, leave [1], then they take last and lose.
            // So [1, 1, 1] is better than [0, 1, 1]? 
            // If I leave [1, 1, 1], nim-sum is 1. If I leave [0, 1, 1], nim-sum is 0.
            // In normal Nim, leaving 0 is winning.
            // In Misère, if only size-1 heaps are left, we want an odd number of them.

            const heaps = [3, 1, 1];
            const move = getOptimalMove(heaps);
            expect(move).toEqual({ heapIndex: 0, count: 2 }); // Leaves [1, 1, 1] (3 heaps of size 1)
        });

        it('should leave an odd number of 1-size heaps when reducing the last multi-item heap', () => {
            expect(getOptimalMove([5, 1, 1, 1])).toEqual({ heapIndex: 0, count: 5 }); // Leaves [1, 1, 1] (3 heaps)
            expect(getOptimalMove([5, 1, 1])).toEqual({ heapIndex: 0, count: 4 });    // Leaves [1, 1, 1] (3 heaps)
            expect(getOptimalMove([5, 1])).toEqual({ heapIndex: 0, count: 5 });       // Leaves [1] (1 heap)
        });

        it('should return a legal move (take 1) when all heaps are size 1', () => {
            // State: [1, 1, 1]. Nim-sum: 1.
            // Should just take 1 from any heap, e.g., { heapIndex: 0, count: 1 }
            const move = getOptimalMove([1, 1, 1]);
            expect(move.count).toBe(1);
            expect(move.heapIndex).toBeLessThan(3);
        });
    });

    describe('getAIMove', () => {
        it('should return a legal move for neophyte', () => {
            const heaps = [3, 4, 5];
            const move = getAIMove(heaps, 'neophyte');
            expect(validateMove(heaps, move)).toBe(true);
        });

        it('should return the optimal move for grandmaster', () => {
            const heaps = [3, 4, 5];
            const move = getAIMove(heaps, 'grandmaster');
            const newHeaps = applyMoveToHeaps(heaps, move);
            expect(calculateNimSum(newHeaps)).toBe(0);
        });
    });
});
