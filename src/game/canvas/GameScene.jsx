import { useFrame,useThree } from '@react-three/fiber';
import { useEffect,useMemo,useRef } from 'react';
import * as THREE from 'three';
import { Environment } from '../scene/Environment.jsx';
import { PlayerController } from '../player/PlayerController.jsx';
import { WeaponView } from '../player/WeaponView.jsx';
import { Relay } from '../objectives/Relay.jsx';
import { Gull } from '../enemies/Gull.jsx';
import { Hound } from '../enemies/Hound.jsx';
import { Rain } from '../effects/Rain.jsx';
import { useGameStore } from '../../store/gameStore.js';
import { playShot,playHit,playRelay,playDamage,playReload } from '../audio/audioSystem.js';
const RELAYS=[{id:'relay-north',name:'NORTH UPLINK',position:[-16,1.6,-30]},{id:'relay-yard',name:'BERTH CONTROL',position:[12,1.6,-53]},{id:'relay-crane',name:'CRANE CONTROL',position:[22,1.6,-76]}];
const THREATS=[[-19,9,-39],[18,10,-60],[-5,0,-42],[19,0,-82]];
const clamp=THREE.MathUtils.clamp;
export function GameScene(){
 const {camera,gl,scene}=useThree();
 const keys=useRef(new Set()),touchPointer=useRef(null),lastTouch=useRef({x:0,y:0});
 const raycaster=useRef(new THREE.Raycaster()),center=useMemo(()=>new THREE.Vector2(0,0),[]);
 const cooldown=useRef(0),damageClock=useRef(0),jumpVelocity=useRef(0),jumpOffset=useRef(0),cutClock=useRef(0),nearbyRelay=useRef(null);
 const movement=useMemo(()=>({forward:new THREE.Vector3(),right:new THREE.Vector3(),up:new THREE.Vector3(0,1,0)}),[]);
 const threatVectors=useMemo(()=>THREATS.map(p=>new THREE.Vector3(...p)),[]);
 const jumpVersion=useGameStore(s=>s.jumpVersion),locked=useGameStore(s=>s.locked),phase=useGameStore(s=>s.phase),aiming=useGameStore(s=>s.aiming),completed=useGameStore(s=>s.completed),failed=useGameStore(s=>s.failed),fireVersion=useGameStore(s=>s.fireVersion);
 lockedRef.current=locked;
 const setLocked=useGameStore(s=>s.setLocked),setAim=useGameStore(s=>s.setAim),spendRound=useGameStore(s=>s.spendRound),reload=useGameStore(s=>s.reload),disableRelay=useGameStore(s=>s.disableRelay),eliminateEnemy=useGameStore(s=>s.eliminateEnemy),registerHit=useGameStore(s=>s.registerHit);
 const shoot=()=>{if(cooldown.current>0||!spendRound())return;cooldown.current=.115;playShot();raycaster.current.setFromCamera(center,camera);raycaster.current.far=180;const meshes=[];scene.traverse(o=>{if(o.isMesh&&o.userData.damageable)meshes.push(o);});const hit=raycaster.current.intersectObjects(meshes,false)[0];if(!hit)return;if(hit.object.userData.kind==='enemy'){eliminateEnemy(hit.object.userData.entityId);playHit();}registerHit();};
 useEffect(()=>{
  const canvas=gl.domElement,touchMode=window.matchMedia?.('(pointer: coarse)').matches||navigator.maxTouchPoints>0;
  const onLock=()=>{if(!touchMode)setLocked(document.pointerLockElement===canvas);};
  const onMouseMove=e=>{if(document.pointerLockElement!==canvas)return;camera.rotation.order='YXZ';const sensitivity=useGameStore.getState().sensitivity||1;camera.rotation.y-=e.movementX*.0018*sensitivity;camera.rotation.x=clamp(camera.rotation.x-e.movementY*.0018*sensitivity,-1.35,1.35);};
  const onMouseDown=e=>{if(phase!=='playing'||completed||failed)return;if(!touchMode&&document.pointerLockElement!==canvas){canvas.requestPointerLock?.();return;}if(e.button===0)shoot();if(e.button===2)setAim(true);};
  const onMouseUp=e=>{if(e.button===2)setAim(false);};
  const onPointerDown=e=>{if(!touchMode||e.pointerType!=='touch'||!lockedRef.current||phase!=='playing')return;touchPointer.current=e.pointerId;lastTouch.current={x:e.clientX,y:e.clientY};canvas.setPointerCapture?.(e.pointerId);};
  const onPointerMove=e=>{if(e.pointerId!==touchPointer.current)return;const dx=e.clientX-lastTouch.current.x,dy=e.clientY-lastTouch.current.y;lastTouch.current={x:e.clientX,y:e.clientY};camera.rotation.order='YXZ';camera.rotation.y-=dx*.0045;camera.rotation.x=clamp(camera.rotation.x-dy*.0045,-1.35,1.35);};
  const onPointerUp=e=>{if(e.pointerId===touchPointer.current)touchPointer.current=null;};
  const onKeyDown=e=>{keys.current.add(e.code);if(e.code==='KeyR'&&!e.repeat){reload();playReload();}if(e.code==='Escape'&&phase==='playing')useGameStore.getState().setPhase('paused');if(e.code==='ShiftLeft'||e.code==='ShiftRight')useGameStore.getState().setSprint(true);if(e.code==='KeyC')useGameStore.getState().setCrouch(true);if(e.code==='Space'&&!e.repeat&&jumpOffset.current<=.02)jumpVelocity.current=5.3;if(e.code==='KeyE'&&!e.repeat&&nearbyRelay.current){const relay=useGameStore.getState().relays.find(r=>r.id===nearbyRelay.current);if(relay&&!relay.disabled){cutClock.current=0;useGameStore.getState().setCutting(true);useGameStore.getState().setCutProgress(.001);}}};
  const onKeyUp=e=>{keys.current.delete(e.code);if(e.code==='ShiftLeft'||e.code==='ShiftRight')useGameStore.getState().setSprint(false);if(e.code==='KeyC')useGameStore.getState().setCrouch(false);if(e.code==='KeyE'){cutClock.current=0;useGameStore.getState().setCutting(false);useGameStore.getState().setCutProgress(0);}};
  const onContext=e=>e.preventDefault();
  canvas.addEventListener('mousedown',onMouseDown);canvas.addEventListener('mouseup',onMouseUp);canvas.addEventListener('contextmenu',onContext);canvas.addEventListener('pointerdown',onPointerDown);canvas.addEventListener('pointermove',onPointerMove);canvas.addEventListener('pointerup',onPointerUp);canvas.addEventListener('pointercancel',onPointerUp);
  document.addEventListener('pointerlockchange',onLock);document.addEventListener('mousemove',onMouseMove);document.addEventListener('keydown',onKeyDown);document.addEventListener('keyup',onKeyUp);
  return()=>{canvas.removeEventListener('mousedown',onMouseDown);canvas.removeEventListener('mouseup',onMouseUp);canvas.removeEventListener('contextmenu',onContext);canvas.removeEventListener('pointerdown',onPointerDown);canvas.removeEventListener('pointermove',onPointerMove);canvas.removeEventListener('pointerup',onPointerUp);canvas.removeEventListener('pointercancel',onPointerUp);document.removeEventListener('pointerlockchange',onLock);document.removeEventListener('mousemove',onMouseMove);document.removeEventListener('keydown',onKeyDown);document.removeEventListener('keyup',onKeyUp);if(document.pointerLockElement===canvas)document.exitPointerLock?.();};
 },[camera,gl,scene,setLocked,setAim,reload,phase,completed,failed]);
 useEffect(()=>{camera.fov=aiming?48:(useGameStore.getState().fov||76);camera.updateProjectionMatrix();},[camera,aiming]);
 useEffect(()=>{if(jumpVersion>0)jumpVelocity.current=5.3;},[jumpVersion]);
 useEffect(()=>{if(fireVersion>0&&locked&&phase==='playing'&&!completed&&!failed)shoot();},[fireVersion]);
 useFrame((_,delta)=>{
  const dt=Math.min(delta,.05);cooldown.current=Math.max(0,cooldown.current-dt);
  if(phase!=='playing'||completed||failed)return;
  const state=useGameStore.getState(),{moveX,moveY,sprinting,crouching,relays,cutting}=state;
  camera.getWorldDirection(movement.forward);movement.forward.y=0;movement.forward.normalize();movement.right.crossVectors(movement.forward,movement.up).normalize();
  const forward=(keys.current.has('KeyW')?1:0)-(keys.current.has('KeyS')?1:0)+moveY;
  const strafe=(keys.current.has('KeyD')?1:0)-(keys.current.has('KeyA')?1:0)+moveX;
  const speed=(sprinting?8.6:crouching?2.1:5.2)*(aiming ? 0.62 : 1)*dt;
  if(forward)camera.position.addScaledVector(movement.forward,speed*clamp(forward,-1,1));
  if(strafe)camera.position.addScaledVector(movement.right,speed*clamp(strafe,-1,1));
  if(jumpVelocity.current!==0||jumpOffset.current>0){jumpOffset.current=Math.max(0,jumpOffset.current+jumpVelocity.current*dt);jumpVelocity.current-=13.5*dt;if(jumpOffset.current===0)jumpVelocity.current=0;}
  camera.position.y=(crouching?1.12:1.72)+jumpOffset.current;
  camera.position.x=clamp(camera.position.x,-31,31);camera.position.z=clamp(camera.position.z,-110,18);
  let closest=null,closestDistance=Infinity;
  for(const relay of RELAYS){if(relays.find(r=>r.id===relay.id)?.disabled)continue;const point=new THREE.Vector3(relay.position[0],1,relay.position[2]);const distance=camera.position.distanceTo(point);const facing=movement.forward.dot(point.sub(camera.position).normalize());if(distance<4.4&&facing>.25&&distance<closestDistance){closest=relay.id;closestDistance=distance;}}
  nearbyRelay.current=closest;state.setNearRelay(closest);
  if((keys.current.has('KeyE')||cutting)&&closest){cutClock.current+=dt;state.setCutProgress(cutClock.current/2.6);if(cutClock.current>=2.6){disableRelay(closest);playRelay();cutClock.current=0;}}else if(!keys.current.has('KeyE')&&!cutting){cutClock.current=0;if(state.cutProgress>0)state.setCutProgress(0);}
  if(relays.every(r=>r.disabled)&&camera.position.z<-100&&Math.abs(camera.position.x)<13)useGameStore.getState().extract();
  const nearest=Math.min(...threatVectors.map(p=>camera.position.distanceTo(p))),alert=Math.round(clamp((34-nearest)/34*100,0,100));
  if(Math.abs(alert-state.alert)>2)state.setAlert(alert);
  damageClock.current+=dt;if(nearest<5.2&&damageClock.current>2.8){state.damagePlayer(state.difficulty==='hard'?9:5);playDamage();damageClock.current=0;}
 });
 return <><color attach="background" args={['#10191e']}/><fog attach="fog" args={['#26343b',32,132]}/><Environment/><Rain/><PlayerController/><WeaponView/>
  {RELAYS.map(r=><Relay key={r.id} {...r}/>)}
  <Gull id="gull-east" position={[18,10,-38]}/><Gull id="gull-north" position={[-19,12,-62]}/>
  <Hound id="hound-01" position={[-5,0,-42]}/><Hound id="hound-02" position={[19,0,-82]}/>
 </>;
}
