import { useState, useCallback } from 'react';

export interface HistoryState<T> {
    past: T[];
    present: T;
    future: T[];
}

export const useHistory = <T,>(initialPresent: T) => {
    const [state, setState] = useState<HistoryState<T>>({
        past: [],
        present: initialPresent,
        future: [],
    });

    const canUndo = state.past.length > 0;
    const canRedo = state.future.length > 0;

    const undo = useCallback(() => {
        setState((curr) => {
            if (curr.past.length === 0) return curr;

            const previous = curr.past[curr.past.length - 1];
            const newPast = curr.past.slice(0, curr.past.length - 1);

            return {
                past: newPast,
                present: previous,
                future: [curr.present, ...curr.future],
            };
        });
    }, []);

    const redo = useCallback(() => {
        setState((curr) => {
            if (curr.future.length === 0) return curr;

            const next = curr.future[0];
            const newFuture = curr.future.slice(1);

            return {
                past: [...curr.past, curr.present],
                present: next,
                future: newFuture,
            };
        });
    }, []);

    const set = useCallback((newPresent: T) => {
        setState((curr) => ({
            past: [...curr.past, curr.present],
            present: newPresent,
            future: [],
        }));
    }, []);

    const reset = useCallback((newPresent: T) => {
        setState({
            past: [],
            present: newPresent,
            future: [],
        });
    }, []);

    return {
        state: state.present,
        past: state.past,
        set,
        undo,
        redo,
        reset,
        canUndo,
        canRedo,
    };
};
