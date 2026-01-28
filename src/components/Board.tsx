import { Heap } from './Heap';

interface BoardProps {
    heaps: number[];
    onMove: (heapIndex: number, count: number) => void;
    isDisabled: boolean;
}

export const Board = ({ heaps, onMove, isDisabled }: BoardProps) => {
    return (
        <div className="flex flex-col items-center gap-12 min-h-[500px] p-12 glass-card glow-accent w-full max-w-4xl rounded-[3rem] border-white/5 shadow-2xl">
            {heaps.map((count, idx) => (
                <Heap
                    key={idx}
                    index={idx}
                    count={count}
                    onMove={onMove}
                    isDisabled={isDisabled}
                />
            ))}
        </div>
    );
};
