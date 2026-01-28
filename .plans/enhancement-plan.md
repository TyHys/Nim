# Enhancement Plan - Nim Game

This plan outlines the enhancements to the Nim Game to improve its visual appeal, functionality, and user experience.

## Proposed Changes

### [Board & Layout]

#### [MODIFY] [Board.tsx](file:///home/tq/CodeProjects/NimGame/src/components/Board.tsx)
- Change the container from `flex-row` to `flex-col` to support a vertical pyramid structure.
- Align items to the center.
- Adjust padding and gap to accommodate the new layout.

#### [MODIFY] [Heap.tsx](file:///home/tq/CodeProjects/NimGame/src/components/Heap.tsx)
- Remove the "Heap {index + 1}" label.
- Change the token layout from vertical (`flex-col-reverse`) to horizontal (`flex-row`) to form the levels of the pyramid.
- Ensure tokens are centered within each row.

### [Game Logic & HUD]

#### [MODIFY] [App.tsx](file:///home/tq/CodeProjects/NimGame/src/App.tsx)
- Add a `startingPlayer` state (defaulting to 'human').
- Implement logic to reset the game with the selected starting player.
- Update the subtitle from "Misère Variant • Optimal Play Engine" to "Misère".
- Remove the footer "Built with Vite • Framer Motion • Tailwind".
- Apply a 20% scale up to the main container (using `scale-110` or custom CSS).

#### [MODIFY] [HUD.tsx](file:///home/tq/CodeProjects/NimGame/src/components/HUD.tsx)
- Add a "Who goes first?" selector with options for "Player" and "AI".
- The selector should be disabled once the game has started (or it should trigger a reset).

### [Analysis & Polish]

#### [MODIFY] [AnalysisSidebar.tsx](file:///home/tq/CodeProjects/NimGame/src/components/AnalysisSidebar.tsx)
- Remove the footer "Mathematical analysis based on combinatorial game theory."
- Add a new section "Row Detail" that shows for each row:
    - Row number (though we removed labels on the board, they are still logically indexed).
    - Current token count.
    - Binary representation of the count.
    - Contribution to the current Nim-sum.

#### [MODIFY] [useSound.ts](file:///home/tq/CodeProjects/NimGame/src/hooks/useSound.ts)
- Add a `playLoss` function with a "losing" sound effect (e.g., a descending arpeggio or a dissonant chord).

#### [MODIFY] [App.tsx](file:///home/tq/CodeProjects/NimGame/src/App.tsx)
- Update the win/loss sound logic:
    - If `state.winner === 'human'`, call `playWin()`.
    - If `state.winner === 'ai'`, call `playLoss()`.

### [Global Styling]

#### [MODIFY] [index.css](file:///home/tq/CodeProjects/NimGame/src/index.css)
- Implement a global scale factor or update the `main` container in `App.tsx` to be 20% larger.

## Verification Plan

### Manual Verification
1.  **Pyramid Layout**: Confirm that rows are centered and stacked vertically, forming a pyramid shape (1, 3, 5, 7 tokens).
2.  **First Player Selector**: Verify that changing the "First Player" works and starts the game correctly for both 'Player' and 'AI'.
3.  **Analysis Pane**: Open the analysis sidebar and verify that binary contributions for each row are displayed correctly.
4.  **Sound**: Lose to the AI and confirm the sound is a "losing" sound. Win and confirm the "triumphant" sound still plays.
5.  **Scaling**: Visually confirm that the entire UI occupies ~20% more space than before.
6.  **Text Removals**: Confirm the specific footer texts and labels are gone.
