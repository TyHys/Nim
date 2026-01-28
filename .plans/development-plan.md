# Development Plan: Nim (Misère Variant)

This document outlines the professional roadmap for building a high-fidelity, web-based implementation of Nim, specifically the **Misère variant**. The goal is to deliver a "triple-A" feel for a classic mathematical game through superior UI/UX, robust AI, and flawless state management.

## 1. Project Philosophy & Objectives
- **Aesthetic Excellence**: A sleek, minimal, yet "expensive" look using modern web design patterns (Glassmorphism, dark Mode).
- **Mathematical Integrity**: An AI that is impossible to beat on its highest setting, leveraging the optimal Nim-sum strategy for Misère play.
- **Educational Value**: A "Board Analysis" feature that explains the current game state (Nim-sum) to help players learn the strategy.
- **Flawless UX**: Perfect undo/redo history and smooth, low-latency animations.

## 2. Technical Architecture

### 2.1 Core Stack
- **Framework**: [Vite](https://vitejs.dev/) + [React 18+](https://reactjs.org/) (Project Bootstrapping).
- **Language**: [TypeScript](https://www.typescriptlang.org/) (Strict type safety for game logic).
- **State Management**: React `useReducer` for the core game loop, paired with a custom `useHistory` hook for undo/redo functionality.
- **Styling**: [Tailwind CSS](https://tailwindcss.com/) for structural layout and [Vanilla CSS/CSS Modules](https://developer.mozilla.org/en-US/docs/Web/CSS) for complex glassmorphic effects.
- **Animations**: [Framer Motion](https://www.framer.com/motion/) (Layout transitions, piece removal, state changes).
- **Icons & Assets**: [Lucide React](https://lucide.dev/) for UI icons; custom SVG/CSS for game tokens.

### 2.2 Component Hierarchy
- `App.tsx`: Layout container and Global Provider.
- `GameView.tsx`: Main game stage.
  - `Board.tsx`: Grid layout and heap management.
    - `Heap.tsx`: Vertical pile of tokens.
      - `Token.tsx`: Individual interactive elements.
  - `HUD.tsx`: Heads-up display for score, turn, and AI status.
- `Controls.tsx`: Move submission, Undo, and analysis toggle.
- `SettingsModal.tsx`: Difficulty, Theme, and Pile configuration.

## 3. Detailed Phased Roadmap

### Phase 1: Engine Development & Unit Logic
- [x] **Infrastructure**: Initialize Vite + Tailwind environment.
- [x] **NimCore Utility**:
  - Implement functional state transitions: `(gameState, move) => newGameState`.
  - Move validation: Ensure 1+ items are taken from exactly one heap.
  - Win condition: In Misère, if a player is forced to take the last token, they lose.
- [x] **History Stack**: Implement `undo` and `redo` by storing previous game state snapshots.

### Phase 2: AI & Mathematical Strategy
- [x] **Nim-Sum Logic**: Implement the standard XOR-based Nim-sum calculation.
- [x] **Misère Adjustment**:
  - The standard Nim strategy works until a move would leave only heaps of size 1. 
  - *Golden Rule*: When about to leave only heaps of size 1, make a move that leaves an **odd** number of size-1 heaps.
- [x] **AI Personalities**:
  - **Neophyte (Easy)**: Random legal moves.
  - **Strategist (Medium)**: Optimal move with a 50% probability; otherwise, a random move.
  - **Grandmaster (Hard)**: 100% optimal play with zero delay.

### Phase 3: High-Fidelity UI/UX
- [x] **Design System**: Define a palette of Slate-900, Cyan-500 (Glow), and Neutral-400.
- [x] **Token Interaction**:
  - Tokens should "dissolve" or "shatter" using Framer Motion when removed.
  - Multi-select: Allow clicking a token to select it and all tokens above it in the pile.
- [x] **Feedback Systems**:
  - Subtle haptic-like animations on turn changes.
  - Particle effects or glow pulses for the winner.

### Phase 4: Educational Features (Board Analysis)
- [x] **AI "Thinking" State**: Visual indicator when the AI is calculating.
- [x] **Analysis Sidebar**:
  - Display the current Nim-sum.
  - Suggest the "Best Move" based on the mathematical strategy.
  - Explain *why* a move is optimal (e.g., "This move reduces the Nim-sum to zero").

### Phase 5: Quality Assurance & Polish
- [x] **Responsive Design**: Ensure the board remains playable on mobile devices (touch-friendly heap interaction).
- [x] **Soundscape**: Subtle click sounds for token selection and a "digital chime" for wins.
- [x] **Persistence**: Save game settings (Difficulty, Theme) to `localStorage`.

## 4. Quality Assurance Strategy

### 4.1 Automated Testing
- **Unit Tests (Vitest)**:
  - Verify `NimCore` logic for all edge cases (1 heap, all piles size 1, etc.).
  - Verify AI optimal move selection for specific states.
- **Integration Tests**:
  - Test the "Undo" system maintains state integrity over 50+ moves.

### 4.2 Manual Verification
- Verify "Hard" AI is unbeatable (play 10 games as player-first and see if AI wins every time there's a winning move).
- Check mobile responsiveness on simulated device sizes.

## 5. Deployment & CI/CD
- **Static Hosting**: Deploy via Vercel or GitHub Pages.
- **CI**: GitHub Actions to run Vitest on every push to `main`.
