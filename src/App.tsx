import { useState, useEffect, useCallback } from 'react';
import { Board } from './components/Board';
import { HUD } from './components/HUD';
import { AnalysisSidebar } from './components/AnalysisSidebar';
import {
  transitionState,
  getAIMove,
} from './logic/nimCore';
import type {
  GameState,
  Difficulty,
  Player,
} from './logic/nimCore';
import { useHistory } from './hooks/useHistory';
import { useSound } from './hooks/useSound';
import { motion } from 'framer-motion';

const INITIAL_HEAPS = [1, 3, 5, 7];

const INITIAL_STATE: GameState = {
  heaps: INITIAL_HEAPS,
  currentPlayer: 'human',
  isGameOver: false,
  winner: null,
};

function App() {
  const {
    state,
    past,
    set,
    undo,
    redo,
    reset,
    canUndo,
    canRedo
  } = useHistory<GameState>(INITIAL_STATE);

  const [difficulty, setDifficulty] = useState<Difficulty>(() => {
    const saved = localStorage.getItem('nim-difficulty');
    return (saved as Difficulty) || 'strategist';
  });
  const [startingPlayer, setStartingPlayer] = useState<Player>(() => {
    return (localStorage.getItem('nim-starting-player') as Player) || 'human';
  });
  const [isThinking, setIsThinking] = useState(false);
  const [showAnalysis, setShowAnalysis] = useState(() => {
    return localStorage.getItem('nim-show-analysis') === 'true';
  });

  const { playWin, playLoss } = useSound();

  // Persist startingPlayer
  useEffect(() => {
    localStorage.setItem('nim-starting-player', startingPlayer);
  }, [startingPlayer]);

  // Persist difficulty
  useEffect(() => {
    localStorage.setItem('nim-difficulty', difficulty);
  }, [difficulty]);

  // Persist showAnalysis
  useEffect(() => {
    localStorage.setItem('nim-show-analysis', String(showAnalysis));
  }, [showAnalysis]);

  // Handle Win/Loss Sound
  useEffect(() => {
    if (state.isGameOver && state.winner) {
      if (state.winner === 'human') {
        playWin();
      } else {
        playLoss();
      }
    }
  }, [state.isGameOver, state.winner, playWin, playLoss]);

  // Handle AI turn
  useEffect(() => {
    if (state.currentPlayer === 'ai' && !state.isGameOver) {
      setIsThinking(true);
      const timer = setTimeout(() => {
        try {
          const aiMove = getAIMove(state.heaps, difficulty);
          const newState = transitionState(state, aiMove);
          set(newState);
        } catch (error) {
          console.error('AI Move Error:', error);
        } finally {
          setIsThinking(false);
        }
      }, 1200); // Slightly longer delay for "thinking" feel
      return () => clearTimeout(timer);
    }
  }, [state, difficulty, set]);

  const handleMove = useCallback((heapIndex: number, count: number) => {
    if (state.currentPlayer !== 'human' || state.isGameOver) return;

    try {
      const newState = transitionState(state, { heapIndex, count });
      set(newState);
    } catch (error) {
      console.error('Move Error:', error);
    }
  }, [state, set]);

  const handleUndo = useCallback(() => {
    if (!canUndo) return;

    // If it's the human's turn, it means the AI just moved (or it's the start).
    // We want to undo the AI move AND the human's preceding move to return to the human's turn.
    if (state.currentPlayer === 'human' && past.length >= 2) {
      undo();
      undo();
    } else {
      // Otherwise (AI's turn or start), just undo once.
      undo();
    }
  }, [canUndo, state.currentPlayer, past.length, undo]);

  const handleReset = () => {
    reset({
      ...INITIAL_STATE,
      currentPlayer: startingPlayer,
    });
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4 gap-8 relative z-10">
      <main className="w-full flex flex-col items-center gap-12 max-w-5xl scale-[1.2] transition-transform relative">
        <header className="absolute -top-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 z-50 pointer-events-none">
          <motion.h1
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-6xl font-black tracking-tighter text-white uppercase italic text-glow select-none"
          >
            NIM
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-cyan-500/60 font-mono text-[10px] uppercase tracking-[0.4em] select-none"
          >
            Misère
          </motion.p>
        </header>

        <Board
          heaps={state.heaps}
          onMove={handleMove}
          isDisabled={state.currentPlayer !== 'human' || state.isGameOver}
        />

        <HUD
          currentPlayer={state.currentPlayer}
          isGameOver={state.isGameOver}
          winner={state.winner}
          difficulty={difficulty}
          onDifficultyChange={setDifficulty}
          startingPlayer={startingPlayer}
          onStartingPlayerChange={setStartingPlayer}
          onUndo={handleUndo}
          onRedo={redo}
          onReset={handleReset}
          canUndo={canUndo}
          canRedo={canRedo}
          isThinking={isThinking}
          showAnalysis={showAnalysis}
          onToggleAnalysis={() => setShowAnalysis(!showAnalysis)}
          hasMoves={state.heaps.reduce((a, b) => a + b, 0) < INITIAL_HEAPS.reduce((a, b) => a + b, 0)}
        />
      </main>

      <AnalysisSidebar
        heaps={state.heaps}
        isOpen={showAnalysis}
        onClose={() => setShowAnalysis(false)}
      />


    </div>
  );
}

export default App;
