import type { Player, Difficulty } from '../logic/nimCore';
import { Undo2, Redo2, RotateCcw } from 'lucide-react';

interface HUDProps {
    currentPlayer: Player;
    isGameOver: boolean;
    winner: Player | null;
    difficulty: Difficulty;
    onDifficultyChange: (diff: Difficulty) => void;
    startingPlayer: Player;
    onStartingPlayerChange: (player: Player) => void;
    onUndo: () => void;
    onRedo: () => void;
    onReset: () => void;
    canUndo: boolean;
    canRedo: boolean;
    isThinking: boolean;
    showAnalysis: boolean;
    onToggleAnalysis: () => void;
    hasMoves: boolean;
}

export const HUD = ({
    currentPlayer,
    isGameOver,
    winner,
    difficulty,
    onDifficultyChange,
    startingPlayer,
    onStartingPlayerChange,
    onUndo,
    onRedo,
    onReset,
    canUndo,
    canRedo,
    isThinking,
    showAnalysis,
    onToggleAnalysis,
    hasMoves,
}: HUDProps) => {
    return (
        <div className="flex flex-col gap-6 w-full max-w-4xl">
            <div className="flex flex-col lg:flex-row justify-between items-center glass-card py-4 px-6 md:px-8 gap-6">
                <div className="flex flex-col items-center md:items-start shrink-0">
                    <span className="text-xs uppercase tracking-[0.2em] text-cyan-500/50 font-bold mb-1">Status</span>
                    <div className="text-lg md:text-xl font-light tracking-wide text-center md:text-left">
                        {isGameOver ? (
                            <span className="text-white">
                                Game Over: <span className="text-cyan-400 font-bold uppercase">{winner === 'human' ? 'You Win!' : 'AI Wins'}</span>
                            </span>
                        ) : (
                            <span className="text-white">
                                Turn: <span className="text-cyan-400 font-bold uppercase">
                                    {currentPlayer === 'human' ? 'You' : 'AI'}
                                </span>
                                {isThinking && (
                                    <span className="ml-2 inline-flex gap-1">
                                        <span className="w-1 h-1 bg-cyan-400 rounded-full animate-bounce [animation-delay:-0.3s]" />
                                        <span className="w-1 h-1 bg-cyan-400 rounded-full animate-bounce [animation-delay:-0.15s]" />
                                        <span className="w-1 h-1 bg-cyan-400 rounded-full animate-bounce" />
                                    </span>
                                )}
                            </span>
                        )}
                    </div>
                </div>

                <div className="flex flex-wrap items-center justify-center gap-4">
                    {/* Who goes first? */}
                    <div className="flex flex-col items-center md:items-start gap-1">
                        <span className="text-[10px] uppercase tracking-[0.2em] text-white/30 font-bold">First Player</span>
                        <div className="flex bg-white/5 p-1 rounded-full border border-white/10">
                            {(['human', 'ai'] as Player[]).map((p) => (
                                <button
                                    key={p}
                                    onClick={() => onStartingPlayerChange(p)}
                                    disabled={hasMoves && !isGameOver}
                                    className={`px-3 py-1 rounded-full text-[10px] uppercase font-bold transition-all disabled:opacity-50 ${startingPlayer === p
                                        ? 'bg-white/20 text-white shadow-lg'
                                        : 'text-white/30 hover:text-white/50'
                                        }`}
                                >
                                    {p === 'human' ? 'Player' : 'AI'}
                                </button>
                            ))}
                        </div>
                    </div>

                    <div className="h-8 w-[1px] bg-white/10 mx-1 hidden md:block" />

                    {/* Difficulty */}
                    <div className="flex flex-col items-center md:items-start gap-1">
                        <span className="text-[10px] uppercase tracking-[0.2em] text-white/30 font-bold">Difficulty</span>
                        <div className="flex bg-white/5 p-1 rounded-full border border-white/10">
                            {(['neophyte', 'strategist', 'grandmaster'] as Difficulty[]).map((d) => (
                                <button
                                    key={d}
                                    onClick={() => onDifficultyChange(d)}
                                    className={`px-3 py-1 rounded-full text-[10px] uppercase font-bold transition-all ${difficulty === d
                                        ? 'bg-cyan-500 text-slate-950 shadow-lg shadow-cyan-500/20'
                                        : 'text-white/40 hover:text-white/70'
                                        }`}
                                >
                                    {d}
                                </button>
                            ))}
                        </div>
                    </div>

                    <div className="h-8 w-[1px] bg-white/10 mx-1 hidden md:block" />

                    <div className="flex items-center gap-4">
                        <button
                            onClick={onToggleAnalysis}
                            className={`px-4 py-2 rounded-full text-[10px] font-bold transition-all border ${showAnalysis
                                ? 'bg-cyan-500/10 border-cyan-500 text-cyan-400 shadow-[0_0_15px_rgba(6,182,212,0.2)]'
                                : 'border-white/10 text-white/40 hover:text-white/60 hover:border-white/20'
                                }`}
                        >
                            ANALYSIS {showAnalysis ? 'ON' : 'OFF'}
                        </button>

                        <div className="flex items-center gap-1">
                            <button
                                onClick={onUndo}
                                disabled={!canUndo}
                                className="p-2 rounded-full hover:bg-white/10 disabled:opacity-20 transition-all text-white/70"
                                title="Undo"
                            >
                                <Undo2 size={18} />
                            </button>
                            <button
                                onClick={onRedo}
                                disabled={!canRedo}
                                className="p-2 rounded-full hover:bg-white/10 disabled:opacity-20 transition-all text-white/70"
                                title="Redo"
                            >
                                <Redo2 size={18} />
                            </button>
                            <button
                                onClick={onReset}
                                className="p-2 rounded-full hover:bg-white/10 text-rose-400/80 hover:text-rose-400 transition-all"
                                title="Reset Game"
                            >
                                <RotateCcw size={18} />
                            </button>
                        </div>
                    </div>
                </div>
            </div>


        </div>
    );
};
