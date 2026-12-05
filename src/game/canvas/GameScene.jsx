import { useFrame, useThree } from '@react-three/fiber';
import { useEffect, useMemo, useRef } from 'react';
import * as THREE from 'three';
import { Environment } from '../scene/Environment.jsx';
import { PlayerController } from '../player/PlayerController.jsx';
import { Target } from '../targets/Target.jsx';
import { useGameStore } from '../../store/gameStore.js';
const TARGETS = [
  { id: 'target-1', position: [-9, 0, -23] }, { id: 'target-2', position: [-2, 0, -33] },
  { id: 'target-3', position: [7, 0, -29] }, { id: 'target-4', position: [14, 0, -45] },
  { id: 'target-5', position: [-13, 0, -48] }
];
export function GameScene() {
  const { camera, gl, scene } = useThree();
  const keys = useRef(new Set());
  const touchPointer = useRef(null);
  const lastTouch = useRef({ x: 0, y: 0 });
  const raycaster = useRef(new THREE.Raycaster());
  const center = useRef(new THREE.Vector2(0, 0));
  const movement = useMemo(() => ({ forward: new THREE.Vector3(), right: new THREE.Vector3(), up: new THREE.Vector3(0, 1, 0) }), []);
  const locked = useGameStore((s) => s.locked);
  const scopeEnabled = useGameStore((s) => s.scopeEnabled);
  const completed = useGameStore((s) => s.completed);
  const fireVersion = useGameStore((s) => s.fireVersion);
  const setLocked = useGameStore((s) => s.setLocked);
  const toggleScope = useGameStore((s) => s.toggleScope);
  const eliminateTarget = useGameStore((s) => s.eliminateTarget);
  const shoot = () => {
    raycaster.current.setFromCamera(center.current, camera);
    const meshes = [];
    scene.traverse((o) => { if (o.isMesh && o.userData.targetId && o.userData.hitTarget) meshes.push(o); });
    const hit = raycaster.current.intersectObjects(meshes, false)[0];
    if (hit?.object.userData.targetId) eliminateTarget(hit.object.userData.targetId);
  };
  useEffect(() => {
    const canvas = gl.domElement;
    const touchMode = window.matchMedia?.('(pointer: coarse)').matches || navigator.maxTouchPoints > 0;
    const onLock = () => { if (!touchMode) setLocked(document.pointerLockElement === canvas); };
    const onClick = () => {
      if (completed) return;
      if (touchMode) { if (!locked) setLocked(true); return; }
      if (document.pointerLockElement !== canvas) { canvas.requestPointerLock?.(); return; }
      shoot();
    };
    const onMouseMove = (e) => {
      if (document.pointerLockElement !== canvas) return;
      camera.rotation.order = 'YXZ';
      camera.rotation.y -= e.movementX * .002;
      camera.rotation.x = THREE.MathUtils.clamp(camera.rotation.x - e.movementY * .002, -1.35, 1.35);
    };
    const onPointerDown = (e) => {
      if (!touchMode || e.pointerType !== 'touch' || !locked || completed) return;
      touchPointer.current = e.pointerId; lastTouch.current = { x: e.clientX, y: e.clientY };
      canvas.setPointerCapture?.(e.pointerId);
    };
    const onPointerMove = (e) => {
      if (e.pointerId !== touchPointer.current) return;
      const dx = e.clientX - lastTouch.current.x, dy = e.clientY - lastTouch.current.y;
      lastTouch.current = { x: e.clientX, y: e.clientY };
      camera.rotation.order = 'YXZ';
      camera.rotation.y -= dx * .006;
      camera.rotation.x = THREE.MathUtils.clamp(camera.rotation.x - dy * .006, -1.35, 1.35);
    };
    const onPointerUp = (e) => { if (e.pointerId === touchPointer.current) touchPointer.current = null; };
    const onKeyDown = (e) => { keys.current.add(e.code); if (e.code === 'KeyQ' && !e.repeat) toggleScope(); };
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
  }, [camera, gl, scene, setLocked, toggleScope, eliminateTarget, completed, locked]);
  useEffect(() => { camera.fov = scopeEnabled ? 24 : 70; camera.updateProjectionMatrix(); }, [camera, scopeEnabled]);
  useEffect(() => { if (fireVersion > 0 && locked && !completed) shoot(); }, [fireVersion]);
  useFrame((_, delta) => {
    if (!locked || completed) return;
    const { moveX, moveY } = useGameStore.getState();
    camera.getWorldDirection(movement.forward); movement.forward.y = 0; movement.forward.normalize();
    movement.right.crossVectors(movement.forward, movement.up).normalize();
    const distance = 7.8 * Math.min(delta, .05);
    const forward = keys.current.has('KeyW') ? 1 : keys.current.has('KeyS') ? -1 : moveY;
    const strafe = keys.current.has('KeyD') ? 1 : keys.current.has('KeyA') ? -1 : moveX;
    if (forward) camera.position.addScaledVector(movement.forward, distance * forward);
    if (strafe) camera.position.addScaledVector(movement.right, distance * strafe);
    camera.position.y = 2.1;
  });
  return <><color attach="background" args={['#9eb5c5']} /><fog attach="fog" args={['#9eb5c5', 35, 125]} /><Environment /><PlayerController />{TARGETS.map((t) => <Target key={t.id} id={t.id} position={t.position} />)}</>;
}
