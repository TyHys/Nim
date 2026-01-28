import { useState } from 'react';
import { Token } from './Token';
import { AnimatePresence } from 'framer-motion';

interface HeapProps {
    index: number;
    count: number;
    onMove: (heapIndex: number, count: number) => void;
    isDisabled: boolean;
}

export const Heap = ({ index, count, onMove, isDisabled }: HeapProps) => {
    const [hoverIndex, setHoverIndex] = useState<number | null>(null);

    const handleTokenClick = (tokenIndex: number) => {
        if (isDisabled) return;
        // tokenIndex is 0-based from bottom
        // To take tokens from tokenIndex upwards:
        // number of tokens to take = current count - tokenIndex
        const toTake = count - tokenIndex;
        onMove(index, toTake);
    };

    // Create an array of token indices [0, 1, ..., count-1]
    const tokens = Array.from({ length: count }, (_, i) => i);

    return (
        <div className="flex flex-row-reverse gap-4 items-center justify-center p-2">
            <AnimatePresence mode="popLayout">
                {tokens.map((tIdx) => {
                    // A token is "selected/hovered" if it's at or above the hoverIndex
                    const isHovered = hoverIndex !== null && tIdx >= hoverIndex;

                    return (
                        <Token
                            key={`${index}-${tIdx}`}
                            index={tIdx}
                            isSelected={false} // Selection is transient during hover
                            isHovered={isHovered}
                            onHover={(val) => !isDisabled && setHoverIndex(val)}
                            onClick={handleTokenClick}
                        />
                    );
                })}
            </AnimatePresence>
        </div>
    );
};
