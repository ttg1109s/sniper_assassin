import { useFrame, useThree } from '@react-three/fiber';
import { useEffect, useMemo, useRef } from 'react';
import * as THREE from 'three';
import { Environment } from '../scene/Environment.jsx';
import { PlayerController } from '../player/PlayerController.jsx';
import { Relay } from '../objectives/Relay.jsx';
import { Gull } from '../enemies/Gull.jsx';
import { Hound } from '../enemies/Hound.jsx';
import { Rain } from '../effects/Rain.jsx';
import { useGameStore } from '../../store/gameStore.js';

const RELAYS = [
  { id: 'relay-north', name: 'NORTH UPLINK', position: [-16, 2.1, -52] },
  { id: 'relay-yard', name: 'CONTAINER YARD', position: [10, 2.1, -35] },
  { id: 'relay-crane', name: 'CRANE CONTROL', position: [22, 3.2, -68] }
];

export function GameScene() {
  const { camera, gl, scene } = useThree();
  const keys = useRef(new Set());
  const touchPointer = useRef(null);
  const lastTouch = useRef({ x: 0, y: 0 });
  const raycaster = useRef(new THREE.Raycaster());
  const center = useMemo(() => new THREE.Vector2(0, 0), []);
  const cooldown = useRef(0);
  const damageClock = useRef(0);
  const move = useMemo(() => ({ forward: new THREE.Vector3(), right: new THREE.Vector3(), up: new THREE.Vector3(0,1,0) }), []);
  const locked = useGameStore((s) => s.locked);
  const scopeEnabled = useGameStore((s) => s.scopeEnabled);
  const completed = useGameStore((s) => s.completed);
  const failed = useGameStore((s) => s.failed);
  const fireVersion = useGameStore((s) => s.fireVersion);
  const setLocked = useGameStore((s) => s.setLocked);
  const toggleScope = useGameStore((s) => s.toggleScope);
  const spendRound = useGameStore((s) => s.spendRound);
  const reload = useGameStore((s) => s.reload);
  const disableRelay = useGameStore((s) => s.disableRelay);
  const eliminateEnemy = useGameStore((s) => s.eliminateEnemy);
  const registerHit = useGameStore((s) => s.registerHit);

  const shoot = () => {
    if (cooldown.current > 0 || !spendRound()) return;
    cooldown.current = 0.48;
    raycaster.current.setFromCamera(center, camera);
    raycaster.current.far = 150;
    const hitMeshes = [];
    scene.traverse((o) => { if (o.isMesh && o.userData.damageable) hitMeshes.push(o); });
    const hit = raycaster.current.intersectObjects(hitMeshes, false)[0];
    if (!hit) return;
    const data = hit.object.userData;
    if (data.kind === 'relay') disableRelay(data.entityId);
    if (data.kind === 'enemy') eliminateEnemy(data.entityId);
    registerHit(data.kind === 'relay' ? 500 : 100);
  };

  useEffect(() => {
    const canvas = gl.domElement;
    const touchMode = window.matchMedia?.('(pointer: coarse)').matches || navigator.maxTouchPoints > 0;
    const onLock = () => { if (!touchMode) setLocked(document.pointerLockElement === canvas); };
    const onClick = () => {
      if (completed || failed) return;
      if (touchMode) { if (!locked) setLocked(true); return; }
      if (document.pointerLockElement !== canvas) { canvas.requestPointerLock?.(); return; }
      shoot();
    };
    const onMouseMove = (e) => {
      if (document.pointerLockElement !== canvas) return;
      camera.rotation.order = 'YXZ';
      camera.rotation.y -= e.movementX * 0.0018;
      camera.rotation.x = THREE.MathUtils.clamp(camera.rotation.x - e.movementY * 0.0018, -1.28, 1.28);
    };
    const onPointerDown = (e) => {
      if (!touchMode || e.pointerType !== 'touch' || !locked || completed || failed) return;
      touchPointer.current = e.pointerId; lastTouch.current = { x: e.clientX, y: e.clientY };
      canvas.setPointerCapture?.(e.pointerId);
    };
    const onPointerMove = (e) => {
      if (e.pointerId !== touchPointer.current) return;
      const dx = e.clientX - lastTouch.current.x, dy = e.clientY - lastTouch.current.y;
      lastTouch.current = { x: e.clientX, y: e.clientY };
      camera.rotation.order = 'YXZ';
      camera.rotation.y -= dx * 0.0045;
      camera.rotation.x = THREE.MathUtils.clamp(camera.rotation.x - dy * 0.0045, -1.28, 1.28);
    };
    const onPointerUp = (e) => { if (e.pointerId === touchPointer.current) touchPointer.current = null; };
    const onKeyDown = (e) => {
      keys.current.add(e.code);
      if (e.code === 'KeyQ' && !e.repeat) toggleScope();
      if (e.code === 'KeyR' && !e.repeat) reload();
    };
    const onKeyUp = (e) => keys.current.delete(e.code);
    canvas.addEventListener('click', onClick);
    canvas.addEventListener('pointerdown', onPointerDown);
    canvas.addEventListener('pointermove', onPointerMove);
    canvas.addEventListener('pointerup', onPointerUp);
    canvas.addEventListener('pointercancel', onPointerUp);
    document.addEventListener('pointerlockchange', onLock);
    document.addEventListener('mousemove', onMouseMove);
    document.addEventListener('keydown', onKeyDown);
    document.addEventListener('keyup', onKeyUp);
    return () => {
      canvas.removeEventListener('click', onClick); canvas.removeEventListener('pointerdown', onPointerDown);
      canvas.removeEventListener('pointermove', onPointerMove); canvas.removeEventListener('pointerup', onPointerUp);
      canvas.removeEventListener('pointercancel', onPointerUp);
      document.removeEventListener('pointerlockchange', onLock); document.removeEventListener('mousemove', onMouseMove);
      document.removeEventListener('keydown', onKeyDown); document.removeEventListener('keyup', onKeyUp);
      if (document.pointerLockElement === canvas) document.exitPointerLock?.();
    };
  }, [camera, gl, scene, setLocked, toggleScope, reload, completed, failed, locked]);

  useEffect(() => { camera.fov = scopeEnabled ? 22 : 68; camera.updateProjectionMatrix(); }, [camera, scopeEnabled]);
  useEffect(() => { if (fireVersion > 0 && locked && !completed && !failed) shoot(); }, [fireVersion]);

  useFrame((_, delta) => {
    cooldown.current = Math.max(0, cooldown.current - delta);
    if (!locked || completed || failed) return;
    const { moveX, moveY } = useGameStore.getState();
    camera.getWorldDirection(move.forward); move.forward.y = 0; move.forward.normalize();
    move.right.crossVectors(move.forward, move.up).normalize();
    const speed = 6.2 * Math.min(delta, .05) * (scopeEnabled ? .45 : 1);
    const forward = keys.current.has('KeyW') ? 1 : keys.current.has('KeyS') ? -1 : moveY;
    const strafe = keys.current.has('KeyD') ? 1 : keys.current.has('KeyA') ? -1 : moveX;
    if (forward) camera.position.addScaledVector(move.forward, speed * forward);
    if (strafe) camera.position.addScaledVector(move.right, speed * strafe);
    camera.position.x = THREE.MathUtils.clamp(camera.position.x, -29, 29);
    camera.position.z = THREE.MathUtils.clamp(camera.position.z, -88, 18);
    camera.position.y = 1.75;
    const threat = scene.userData.threat || 0;
    damageClock.current += delta;
    if (threat > 0.82 && damageClock.current > 2.4) {
      useGameStore.getState().damagePlayer(4);
      damageClock.current = 0;
    }
  });

  return <>
    <color attach="background" args={['#10191e']} />
    <fog attach="fog" args={['#26343b', 28, 118]} />
    <Environment />
    <Rain />
    <PlayerController />
    {RELAYS.map((r) => <Relay key={r.id} {...r} />)}
    <Gull id="gull-east" position={[18, 10, -30]} />
    <Gull id="gull-north" position={[-19, 12, -61]} />
    <Hound id="hound-01" position={[-5, 0, -42]} />
    <Hound id="hound-02" position={[19, 0, -76]} />
  </>;
}
