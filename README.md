# Nim (Misère Variant)

A high-fidelity, web-based implementation of the classic game of Nim, specifically the **Misère variant**, featuring a sophisticated AI and real-time board analysis.

## ✨ Features

- **Optimal Play AI**: Three difficulty levels, including a "Grandmaster" AI that utilizes the mathematical Nim-sum strategy for Misère play.
- **Real-time Analysis**: Interactive sidebar explaining the current game state, Nim-sum, and recommending the optimal move.
- **Premium UI/UX**: Modern glassmorphic design system using Tailwind CSS and Framer Motion for smooth, high-fidelity animations.
- **Undo/Redo History**: Full state history management allowing players to backtrack and explore different move patterns.
- **Responsive Design**: Fully playable on mobile and desktop devices.
- **Immersive Soundscape**: Procedurally generated audio feedback for interactions and game outcomes.

## 🛠️ Technical Stack

- **Framework**: React 18+ via Vite
- **Language**: TypeScript
- **Styling**: Tailwind CSS + Custom CSS Modules
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Testing**: Vitest

## 🚀 Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (v16.0.0 or higher)
- npm or yarn

### Installation

1. Clone the repository:
   ```bash
   git clone <repository-url>
   cd NimGame
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

4. Open your browser to `http://localhost:5173`

## 🕹️ How to Play

### Rules (Misère Variant)

- Players take turns removing any number of tokens from a single heap.
- You must take at least one token per turn.
- In the **Misère variant**, the player forced to take the last token **loses**.

### Controls

- **Select Tokens**: Click a token to select it and all tokens above it in the stack.
- **Confirm Move**: Press the "Confirm" button to finalize your selection.
- **Undo/Redo**: Use the history controls in the HUD to backtrack moves.
- **Analysis**: Toggle the "Brain" icon to see the mathematical breakdown of the current board.

## 🧪 Testing

Run the unit tests to verify mathematical integrity:

```bash
npm test
```

## 📄 License

MIT License - feel free to use and adapt this code!
