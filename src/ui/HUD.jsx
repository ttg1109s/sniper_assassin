import { useRef } from 'react';
import { useGameStore } from '../store/gameStore.js';
export function HUD() {
  const score = useGameStore((s) => s.score), remaining = useGameStore((s) => s.remaining);
  const locked = useGameStore((s) => s.locked), scopeEnabled = useGameStore((s) => s.scopeEnabled);
  const completed = useGameStore((s) => s.completed), resetGame = useGameStore((s) => s.resetGame);
  const setLocked = useGameStore((s) => s.setLocked), setMove = useGameStore((s) => s.setMove);
  const requestFire = useGameStore((s) => s.requestFire), toggleScope = useGameStore((s) => s.toggleScope);
  const joystick = useRef(null);
  const updateJoystick = (e) => {
    const r = joystick.current?.getBoundingClientRect(); if (!r) return;
    const radius = r.width * .34, dx = e.clientX - (r.left + r.width / 2), dy = e.clientY - (r.top + r.height / 2);
    const len = Math.max(1, Math.hypot(dx, dy)), scale = Math.min(1, radius / len);
    setMove(dx * scale / radius, -dy * scale / radius);
  };
  return <section className="hud" aria-label="Giao diện trong game">
    <div className="brand">SNIPER <span>ASSASSIN</span></div>
    <div className="stats"><span>NHIỆM VỤ 01 · KHU ĐÔ THỊ</span><span>ĐIỂM: <b>{score}</b></span><span>MỤC TIÊU: <b>{remaining}</b></span></div>
    <div className="hint desktop-hint">WASD di chuyển · Chuột ngắm · Click bắn · Q bật ống ngắm · ESC nhả chuột</div>
    <div className="hint mobile-hint">Kéo bên phải để ngắm · Cần trái để di chuyển</div>
    {!scopeEnabled && <div className="crosshair"><i /><b /></div>}
    {scopeEnabled && <div className="scope"><div className="scope-ring" /><div className="scope-cross" /></div>}
    {(!locked || completed) && <div className="message">
      {completed ? <><strong>HOÀN THÀNH NHIỆM VỤ</strong><span>Điểm số: {score}</span><button onClick={resetGame}>CHƠI LẠI</button></> :
      <><strong>SNIPER ASSASSIN</strong><span className="desktop-start-hint">NHẤN VÀO MÀN HÌNH ĐỂ BẮT ĐẦU</span><span className="mobile-start-hint">ĐIỀU KHIỂN CẢM ỨNG ĐÃ SẴN SÀNG</span><button className="start-button" onClick={() => {
        const touchMode = window.matchMedia?.('(pointer: coarse)').matches || navigator.maxTouchPoints > 0;
        if (touchMode) setLocked(true);
        else document.querySelector('.game-shell canvas')?.requestPointerLock?.();
      }}>BẮT ĐẦU</button></>}
    </div>}
    <div className="mobile-controls">
      <div className="joystick" ref={joystick}
        onPointerDown={(e) => { e.currentTarget.setPointerCapture(e.pointerId); updateJoystick(e); }}
        onPointerMove={(e) => { if (e.buttons) updateJoystick(e); }}
        onPointerUp={() => setMove(0, 0)} onPointerCancel={() => setMove(0, 0)}>
        <div className="joystick-knob" />
      </div>
      <div className="action-controls">
        <button className="scope-button" onClick={toggleScope}>ỐNG NGẮM</button>
        <button className="fire-button" onClick={requestFire}>BẮN</button>
      </div>
    </div>
  </section>;
}
