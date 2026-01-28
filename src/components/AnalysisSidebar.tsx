import { motion, AnimatePresence } from 'framer-motion';
import { calculateNimSum, getOptimalMove } from '../logic/nimCore';
import { Brain, Info, AlertTriangle, CheckCircle2, X } from 'lucide-react';

interface AnalysisSidebarProps {
    heaps: number[];
    isOpen: boolean;
    onClose?: () => void;
}

export const AnalysisSidebar = ({ heaps, isOpen, onClose }: AnalysisSidebarProps) => {
    const nimSum = calculateNimSum(heaps);
    const isSafe = nimSum === 0;

    let bestMove = null;
    try {
        bestMove = getOptimalMove(heaps);
    } catch (e) {
        // No moves possible
    }

    return (
        <AnimatePresence>
            {isOpen && (
                <>
                    {/* Backdrop for mobile */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={onClose}
                        className="fixed inset-0 bg-slate-950/60 backdrop-blur-sm z-[45] lg:hidden"
                    />

                    <motion.div
                        initial={{
                            x: window.innerWidth < 1024 ? 0 : 300,
                            y: window.innerWidth < 1024 ? 500 : 0,
                            opacity: 0
                        }}
                        animate={{ x: 0, y: 0, opacity: 1 }}
                        exit={{
                            x: window.innerWidth < 1024 ? 0 : 300,
                            y: window.innerWidth < 1024 ? 500 : 0,
                            opacity: 0
                        }}
                        transition={{ type: 'spring', damping: 25, stiffness: 200 }}
                        className="fixed bottom-0 left-0 right-0 h-[70vh] lg:h-auto lg:bottom-24 lg:top-24 lg:right-6 lg:left-auto lg:w-80 glass-card p-6 flex flex-col gap-6 z-50 border-cyan-500/20 rounded-t-[2.5rem] lg:rounded-3xl"
                    >
                        <div className="flex items-center justify-between border-b border-white/10 pb-4">
                            <div className="flex items-center gap-3">
                                <Brain className="text-cyan-400" size={24} />
                                <h2 className="text-xl font-bold tracking-tight text-white uppercase italic">Analysis</h2>
                            </div>
                            {onClose && (
                                <button
                                    onClick={onClose}
                                    className="lg:hidden p-2 rounded-full hover:bg-white/5 text-white/40"
                                >
                                    <X size={20} />
                                </button>
                            )}
                        </div>

                        <div className="space-y-6 overflow-y-auto pr-2 custom-scrollbar">
                            {/* Nim-sum Section */}
                            <div className="space-y-2">
                                <span className="text-[10px] uppercase tracking-[0.3em] text-cyan-500/50 font-bold">Calculation</span>
                                <div className="flex items-center justify-between bg-white/5 p-4 rounded-2xl border border-white/5">
                                    <span className="text-sm text-white/60">Nim-sum (XOR)</span>
                                    <span className="text-2xl font-mono font-bold text-cyan-400">{nimSum}</span>
                                </div>
                            </div>

                            {/* Status Section */}
                            <div className="space-y-2">
                                <span className="text-[10px] uppercase tracking-[0.3em] text-cyan-500/50 font-bold">Position Status</span>
                                <div className={`flex items-center gap-3 p-4 rounded-2xl border ${isSafe
                                    ? 'bg-emerald-500/10 border-emerald-500/20 text-emerald-400'
                                    : 'bg-amber-500/10 border-amber-500/20 text-amber-400'
                                    }`}>
                                    {isSafe ? <CheckCircle2 size={20} /> : <AlertTriangle size={20} />}
                                    <span className="font-bold uppercase tracking-wider text-sm">
                                        {isSafe ? 'Safe Position' : 'Unsafe Position'}
                                    </span>
                                </div>
                            </div>

                            {/* Row Detail Section */}
                            <div className="space-y-2">
                                <div className="flex items-center justify-between">
                                    <span className="text-[10px] uppercase tracking-[0.3em] text-cyan-500/50 font-bold">Row Detail</span>
                                </div>
                                <div className="grid grid-cols-1 gap-2">
                                    {heaps.map((count, idx) => (
                                        <div key={idx} className="flex items-center justify-between bg-white/5 px-4 py-2 rounded-xl border border-white/5 group hover:border-cyan-500/30 transition-colors">
                                            <div className="flex flex-col">
                                                <span className="text-[10px] uppercase text-white/40 font-mono">Row {idx + 1}</span>
                                                <span className="text-sm font-bold text-white">{count}</span>
                                            </div>
                                            <div className="flex items-center gap-2">
                                                <span className="text-[10px] font-mono text-cyan-500/50">BIN:</span>
                                                <span className="text-xs font-mono font-bold text-cyan-400">
                                                    {count.toString(2).padStart(3, '0')}
                                                </span>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* Bitwise Breakdown */}
                            <div className="space-y-2">
                                <span className="text-[10px] uppercase tracking-[0.3em] text-cyan-500/50 font-bold">Bitwise XOR Breakdown</span>
                                <div className="bg-white/5 p-4 rounded-2xl border border-white/5">
                                    <div className="space-y-2">
                                        {/* Header */}
                                        <div className="grid grid-cols-4 gap-2 border-b border-white/10 pb-2 mb-2">
                                            <div className="text-[9px] text-white/40 uppercase font-mono">Row</div>
                                            <div className="text-[9px] text-white/40 uppercase font-mono text-center">4s (2²)</div>
                                            <div className="text-[9px] text-white/40 uppercase font-mono text-center">2s (2¹)</div>
                                            <div className="text-[9px] text-white/40 uppercase font-mono text-center">1s (2⁰)</div>
                                        </div>
                                        {/* Rows */}
                                        {heaps.map((count, idx) => {
                                            const bits = count.toString(2).padStart(3, '0').split('').map(Number);
                                            return (
                                                <div key={idx} className="grid grid-cols-4 gap-2 items-center">
                                                    <div className="text-[10px] text-white/60 font-mono">#{idx + 1}</div>
                                                    {bits.map((bit, bitIdx) => (
                                                        <div key={bitIdx} className={`text-center font-mono text-sm transition-all duration-300 ${bit ? 'text-cyan-400 font-bold' : 'text-white/10'}`}>
                                                            {bit}
                                                        </div>
                                                    ))}
                                                </div>
                                            );
                                        })}
                                        {/* XOR Divider */}
                                        <div className="border-t border-cyan-500/20 mt-3 pt-3">
                                            <div className="grid grid-cols-4 gap-2 items-center">
                                                <div className="text-[10px] text-cyan-400 font-bold font-mono">SUM</div>
                                                {nimSum.toString(2).padStart(3, '0').split('').map(Number).map((bit, bitIdx) => (
                                                    <div key={bitIdx} className={`text-center font-mono text-sm transition-all duration-500 ${bit ? 'text-amber-400 font-black drop-shadow-[0_0_8px_rgba(251,191,36,0.6)]' : 'text-white/5'}`}>
                                                        {bit}
                                                    </div>
                                                ))}
                                            </div>
                                        </div>
                                    </div>
                                    <p className="mt-4 text-[9px] text-white/30 italic leading-relaxed text-center px-2">
                                        Binary digits (bits) are added vertically without carrying. An odd number of 1s in a column results in a 1 in the Nim-sum.
                                    </p>
                                </div>
                            </div>

                            {/* Recommended Move */}
                            {bestMove && !isSafe && (
                                <div className="space-y-4">
                                    <div className="space-y-2">
                                        <span className="text-[10px] uppercase tracking-[0.3em] text-cyan-500/50 font-bold">Best Move</span>
                                        <div className="bg-cyan-500 p-4 rounded-2xl text-slate-950 shadow-lg shadow-cyan-500/20">
                                            <div className="text-xs uppercase font-black opacity-60">Take {bestMove.count} from</div>
                                            <div className="text-2xl font-bold italic">Row {bestMove.heapIndex + 1}</div>
                                        </div>
                                    </div>

                                    <div className="space-y-2">
                                        <span className="text-[10px] uppercase tracking-[0.3em] text-cyan-500/50 font-bold flex items-center gap-1">
                                            <Info size={10} /> Explanation
                                        </span>
                                        <p className="text-xs leading-relaxed text-white/50 italic">
                                            Reducing the Nim-sum to <span className="text-cyan-400 font-bold">0</span> forces the opponent into an unsafe state. In the Misère variant, we also ensure an odd number of heaps of size 1 remain when clearing larger heaps.
                                        </p>
                                    </div>
                                </div>
                            )}

                            {isSafe && (
                                <div className="space-y-2">
                                    <span className="text-[10px] uppercase tracking-[0.3em] text-cyan-500/50 font-bold flex items-center gap-1">
                                        Strategy
                                    </span>
                                    <p className="text-xs leading-relaxed text-white/50 italic">
                                        You are currently in a "Safe" state. Any move you make will increase the Nim-sum, potentially giving the AI an advantage if it plays optimally.
                                    </p>
                                </div>
                            )}
                        </div>
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    );
};
