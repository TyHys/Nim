export type Player = 'human' | 'ai';
export type Difficulty = 'neophyte' | 'strategist' | 'grandmaster';

export interface GameState {
    heaps: number[];
    currentPlayer: Player;
    isGameOver: boolean;
    winner: Player | null;
}

export interface Move {
    heapIndex: number;
    count: number;
}

/**
 * Calculates the Nim-sum (XOR sum) of the given heaps.
 */
export const calculateNimSum = (heaps: number[]): number => {
    return heaps.reduce((acc, curr) => acc ^ curr, 0);
};

/**
 * Validates if a move is legal given the current state.
 */
export const validateMove = (heaps: number[], move: Move): boolean => {
    const { heapIndex, count } = move;
    if (heapIndex < 0 || heapIndex >= heaps.length) return false;
    if (count <= 0 || count > heaps[heapIndex]) return false;
    return true;
};

/**
 * Applies a move to the current heaps and returns a new heaps array.
 */
export const applyMoveToHeaps = (heaps: number[], move: Move): number[] => {
    const newHeaps = [...heaps];
    newHeaps[move.heapIndex] -= move.count;
    return newHeaps;
};

/**
 * Checks if the game is over and returns the winner if so.
 * In Misère variant, the player who takes the last token LOSES.
 */
export const checkWinCondition = (heaps: number[], currentPlayer: Player): { isGameOver: boolean; winner: Player | null } => {
    const totalTokens = heaps.reduce((acc, curr) => acc + curr, 0);
    if (totalTokens === 0) {
        return { isGameOver: true, winner: currentPlayer };
    }
    return { isGameOver: false, winner: null };
};

/**
 * Functional transition for the entire game state.
 */
export const transitionState = (state: GameState, move: Move): GameState => {
    if (!validateMove(state.heaps, move)) {
        throw new Error('Invalid move');
    }

    const newHeaps = applyMoveToHeaps(state.heaps, move);
    const nextPlayer: Player = state.currentPlayer === 'human' ? 'ai' : 'human';
    const { isGameOver, winner } = checkWinCondition(newHeaps, nextPlayer);

    return {
        heaps: newHeaps,
        currentPlayer: nextPlayer,
        isGameOver,
        winner,
    };
};

/**
 * Returns an optimal move based on Nim-sum and Misère rules.
 */
export const getOptimalMove = (heaps: number[]): Move => {
    const nimSum = calculateNimSum(heaps);

    // Standard Nim strategy: reduce nim-sum to 0
    if (nimSum !== 0) {
        for (let i = 0; i < heaps.length; i++) {
            const target = heaps[i] ^ nimSum;
            if (target < heaps[i]) {
                const count = heaps[i] - target;
                const newHeaps = applyMoveToHeaps(heaps, { heapIndex: i, count });

                // Misère adjustment (The "Golden Rule")
                // If the move would leave only heaps of size 1, 
                // we must leave an odd number of such heaps.
                // We only apply this if we are reducing a heap from >1 to 0/1.
                const multiHeaps = newHeaps.filter(h => h > 1).length;
                if (multiHeaps === 0 && heaps.some(h => h > 1)) {
                    const othersCount = newHeaps.filter((h, idx) => idx !== i && h === 1).length;
                    return { heapIndex: i, count: heaps[i] - (othersCount % 2 === 0 ? 1 : 0) };
                }
                return { heapIndex: i, count };
            }
        }
    }

    // If nim-sum is already 0, or no optimal move found, pick a legal move
    for (let i = 0; i < heaps.length; i++) {
        if (heaps[i] > 0) return { heapIndex: i, count: 1 };
    }

    throw new Error('No legal moves available');
};

/**
 * Returns a move for the AI based on the selected difficulty.
 */
export const getAIMove = (heaps: number[], difficulty: Difficulty): Move => {
    if (difficulty === 'neophyte') {
        // Random legal move
        const availableHeaps = heaps.map((count, index) => ({ count, index })).filter(h => h.count > 0);
        const randomHeap = availableHeaps[Math.floor(Math.random() * availableHeaps.length)];
        const randomCount = Math.floor(Math.random() * randomHeap.count) + 1;
        return { heapIndex: randomHeap.index, count: randomCount };
    }

    if (difficulty === 'strategist') {
        // 50% chance of optimal move
        if (Math.random() > 0.5) return getOptimalMove(heaps);
        return getAIMove(heaps, 'neophyte');
    }

    // Grandmaster: Always optimal
    return getOptimalMove(heaps);
};
