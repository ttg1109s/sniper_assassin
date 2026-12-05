import { useRef, useState } from 'react';
import { useGameStore } from '../store/gameStore.js';
import { playReload,setGameVolume } from '../game/audio/audioSystem.js';

export function HUD(){
 const [panel,setPanel]=useState('none');
 const score=useGameStore(s=>s.score),ammo=useGameStore(s=>s.ammo),reserve=useGameStore(s=>s.reserve);
 const health=useGameStore(s=>s.health),alert=useGameStore(s=>s.alert),relays=useGameStore(s=>s.relays);
 const kills=useGameStore(s=>s.kills),phase=useGameStore(s=>s.phase),aiming=useGameStore(s=>s.aiming);
 const reloading=useGameStore(s=>s.reloading),nearRelay=useGameStore(s=>s.nearRelay),cutProgress=useGameStore(s=>s.cutProgress);
 const completed=useGameStore(s=>s.completed),failed=useGameStore(s=>s.failed);
 const setMove=useGameStore(s=>s.setMove),fire=useGameStore(s=>s.requestFire),setAim=useGameStore(s=>s.setAim);
 const reload=useGameStore(s=>s.reload),startMission=useGameStore(s=>s.startMission),setPhase=useGameStore(s=>s.setPhase);
 const setLocked=useGameStore(s=>s.setLocked),setCutting=useGameStore(s=>s.setCutting),requestJump=useGameStore(s=>s.requestJump),reset=useGameStore(s=>s.resetGame),updateSettings=useGameStore(s=>s.updateSettings);
 const reloadWithSound=()=>{reload();playReload();};
 const stick=useRef(null);
 const updateStick=e=>{const r=stick.current?.getBoundingClientRect();if(!r)return;const dx=e.clientX-r.left-r.width/2,dy=e.clientY-r.top-r.height/2,rad=r.width*.32,len=Math.max(1,Math.hypot(dx,dy)),k=Math.min(1,rad/len);setMove(dx*k/rad,-dy*k/rad);};
 const deploy=()=>{const touch=window.matchMedia?.('(pointer: coarse)').matches||navigator.maxTouchPoints>0;startMission('campaign','standard');if(touch)setLocked(true);else document.querySelector('.game-shell canvas')?.requestPointerLock?.();};
 const resume=()=>{setPhase('playing');document.querySelector('.game-shell canvas')?.requestPointerLock?.();};
 return <section className="hud">
 {phase==='playing'&&<>
  <header className="topbar"><div className="wordmark">SALTLINE <span>/ PORT AUTHORITY</span></div><div className="mission-tag">BERTH 04 · 05:42 <i>● LIVE</i></div><div className="score-tag">SCORE <b>{String(score).padStart(5,'0')}</b></div></header>
  <div className="compass-readout">N <span>·</span> 045° <span>·</span> E</div>
  <aside className="objective-panel"><div className="eyebrow">PRIMARY OBJECTIVE</div><h2>{relays.every(r=>r.disabled)?'REACH THE BOAT':'CUT THE UPLINKS'}</h2><p>{relays.every(r=>r.disabled)?'All relays are offline. Move to the extraction point at the outer berth.':'Disable the three relay nodes. Hold E when close to a relay.'}</p>
   {relays.map((r,i)=><div className="relay-row" key={r.id}><span className={r.disabled?'done':''}>{r.disabled?'✓':'0'+(i+1)}</span>{r.label}<b>{r.disabled?'OFFLINE':'ACTIVE'}</b></div>)}
  </aside>
  <aside className="status-panel"><div className="eyebrow">THREAT LEVEL</div><div className="alert-track"><i style={{width:alert+'%'}}/></div><div className="status-line"><span>{alert>65?'HOSTILES CLOSING':alert>15?'SIGNATURE DETECTED':'LOW VISIBILITY'}</span><b>{Math.round(alert)}%</b></div><div className="health-label">VITALS <b>{health}%</b></div><div className="health-track"><i style={{width:health+'%'}}/></div><div className="enemy-count">HOSTILES NEUTRALIZED <b>{kills}</b></div></aside>
  <div className="weapon-panel"><div className="weapon-name">SERVICE RIFLE <span>5.56 × 45 MM · SEMI / AUTO</span></div><div className="ammo"><b>{String(ammo).padStart(2,'0')}</b><span> / {String(reserve).padStart(3,'0')}</span></div><div className="weapon-actions"><span>{reloading?'RELOADING…':'R  RELOAD'}</span><span>{aiming?'AIMING':'RMB  AIM'}</span></div></div>
  {!aiming&&<div className="crosshair"><i/><b/></div>}
  {aiming&&<div className="scope-overlay"><div className="scope-glass"><div className="scope-hair horizontal"/><div className="scope-hair vertical"/><div className="scope-center">+</div><span className="scope-range">100M</span></div></div>}
  {nearRelay&&<div className="relay-interact"><span className="relay-key">E</span><div><b>HOLD TO CUT RELAY</b><div className="cut-track"><i style={{width:(cutProgress*100)+'%'}}/></div></div></div>}
  <div className="bottom-hint desktop-hint">WASD MOVE <i>·</i> MOUSE LOOK <i>·</i> LMB FIRE <i>·</i> RMB AIM <i>·</i> E CUT RELAY <i>·</i> SHIFT SPRINT <i>·</i> SPACE JUMP</div>
  <div className="mobile-hint">JOYSTICK DI CHUYỂN · KÉO ĐỂ NHÌN · NÚT FIRE / AIM</div>
  <div className="mobile-controls"><div className="joystick" ref={stick} onPointerDown={e=>{e.currentTarget.setPointerCapture(e.pointerId);updateStick(e);}} onPointerMove={e=>{if(e.buttons)updateStick(e);}} onPointerUp={()=>setMove(0,0)} onPointerCancel={()=>setMove(0,0)}><div className="joystick-knob"/></div><div className="touch-actions">{nearRelay&&<button onPointerDown={e=>{e.currentTarget.setPointerCapture(e.pointerId);setCutting(true);}} onPointerUp={()=>setCutting(false)} onPointerCancel={()=>setCutting(false)}>CUT</button>}<button onClick={requestJump}>JUMP</button><button onClick={()=>setAim(!aiming)}>AIM</button><button className="touch-fire" onClick={fire}>FIRE</button><button onClick={reloadWithSound}>R</button></div></div>
 </>}
 {phase!=='playing'&&<div className="mission-modal"><div className="modal-kicker">PORT AUTHORITY BREACH UNIT · SALTLINE TERMINAL · 05:42</div>
  <h1>{completed?'EXTRACTION COMPLETE':failed?'OPERATOR DOWN':phase==='paused'?'MISSION PAUSED':'SALTLINE'}</h1>
  <p>{completed?'All three uplinks are offline. You reached the boat and cleared the terminal.':failed?'Your vitals reached zero. The port security network remains active.':phase==='paused'?'The operation is paused. Resume when ready.':'The port security network has turned hostile. Cut its three uplinks, then reach the boat.'}</p>
  <div className="modal-objectives"><span>01 / CUT THREE UPLINK RELAYS</span><span>02 / SURVIVE GULL DRONES AND HOUNDS</span><span>03 / REACH THE EXTRACTION BOAT</span></div>
  {phase==='title'&&<div className="menu-actions"><button onClick={deploy}>DEPLOY</button><button className="secondary" onClick={()=>setPanel('settings')}>SETTINGS</button><button className="secondary" onClick={()=>setPanel('controls')}>CONTROLS</button></div>}
  {phase==='paused'&&<div className="menu-actions"><button onClick={resume}>RESUME</button><button className="secondary" onClick={reset}>RESTART</button></div>}
  {(completed||failed)&&<button onClick={reset}>REDEPLOY</button>}
  {panel!=='none'&&<div className="subpanel"><button className="panel-close" onClick={()=>setPanel('none')}>CLOSE ×</button>
   {panel==='controls'?<div><b>CONTROLS</b><p>WASD move · Mouse look · LMB fire · RMB aim · R reload · E cut relay · Space jump · Shift sprint · C crouch · Esc pause</p></div>:
   <div><b>SETTINGS</b><label>Mouse sensitivity <input type="range" min=".3" max="2" step=".1" defaultValue="1" onChange={e=>updateSettings({sensitivity:Number(e.target.value)})}/></label><label>Field of view <input type="range" min="60" max="100" step="1" defaultValue="76" onChange={e=>updateSettings({fov:Number(e.target.value)})}/></label><label>Volume <input type="range" min="0" max="1" step=".05" defaultValue=".7" onChange={e=>{const value=Number(e.target.value);updateSettings({volume:value});setGameVolume(value);}}/></label></div>}
  </div>}
  <small>{phase==='title'?'A FIVE-MINUTE FIRST-PERSON RAID · DESKTOP RECOMMENDED':'SCORE '+String(score).padStart(5,'0')+' · '+kills+' HOSTILES NEUTRALIZED'}</small>
 </div>}
 </section>;
}
