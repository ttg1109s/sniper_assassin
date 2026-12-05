import { GameCanvas } from './game/canvas/GameCanvas.jsx';
import { HUD } from './ui/HUD.jsx';

export default function App() {
  return (
    <main className="game-shell">
      <GameCanvas />
      <HUD />
    </main>
  );
}
