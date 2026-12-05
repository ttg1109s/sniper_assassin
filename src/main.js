import './style.css';
import { Game } from './core/Game.js';

const game = new Game();
game.start();

if (import.meta.hot) {
  import.meta.hot.dispose(() => game.dispose());
}
