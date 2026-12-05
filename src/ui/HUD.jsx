import { useGameStore } from '../store/gameStore.js';

export function HUD() {
  const score = useGameStore((state) => state.score);
  const remaining = useGameStore((state) => state.remaining);
  const locked = useGameStore((state) => state.locked);
  const scopeEnabled = useGameStore((state) => state.scopeEnabled);
  const completed = useGameStore((state) => state.completed);
  const resetGame = useGameStore((state) => state.resetGame);

  return (
    <section className="hud" aria-label="Giao diện trong game">
      <div className="brand">SNIPER <span>ASSASSIN</span></div>
      <div className="stats">
        <span>NHIỆM VỤ 01 · KHU ĐÔ THỊ</span>
        <span>ĐIỂM: <b>{score}</b></span>
        <span>MỤC TIÊU: <b>{remaining}</b></span>
      </div>
      <div className="hint">WASD di chuyển · Chuột ngắm · Click bắn · Q bật ống ngắm · ESC nhả chuột</div>
      {!scopeEnabled && <div className="crosshair"><i /><b /></div>}
      {scopeEnabled && <div className="scope"><div className="scope-ring" /><div className="scope-cross" /></div>}
      {(!locked || completed) && (
        <div className="message">
          {completed ? (
            <>
              <strong>HOÀN THÀNH NHIỆM VỤ</strong>
              <span>Điểm số: {score}</span>
              <button type="button" onClick={resetGame}>CHƠI LẠI</button>
            </>
          ) : 'NHẤN VÀO MÀN HÌNH ĐỂ BẮT ĐẦU'}
        </div>
      )}
    </section>
  );
}
