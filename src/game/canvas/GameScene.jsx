import { useFrame, useThree } from '@react-three/fiber';
import { useEffect, useMemo, useRef } from 'react';
import * as THREE from 'three';
import { Environment } from '../scene/Environment.jsx';
import { PlayerController } from '../player/PlayerController.jsx';
import { Target } from '../targets/Target.jsx';
import { useGameStore } from '../../store/gameStore.js';

const TARGETS = [
  { id: 'target-1', position: [-9, 0, -23] },
  { id: 'target-2', position: [-2, 0, -33] },
  { id: 'target-3', position: [7, 0, -29] },
  { id: 'target-4', position: [14, 0, -45] },
  { id: 'target-5', position: [-13, 0, -48] }
];

export function GameScene() {
  const { camera, gl, scene } = useThree();
  const keys = useRef(new Set());
  const raycaster = useRef(new THREE.Raycaster());
  const center = useRef(new THREE.Vector2(0, 0));
  const movement = useMemo(() => ({ forward: new THREE.Vector3(), right: new THREE.Vector3(), up: new THREE.Vector3(0, 1, 0) }), []);
  const locked = useGameStore((state) => state.locked);
  const scopeEnabled = useGameStore((state) => state.scopeEnabled);
  const completed = useGameStore((state) => state.completed);
  const setLocked = useGameStore((state) => state.setLocked);
  const toggleScope = useGameStore((state) => state.toggleScope);
  const eliminateTarget = useGameStore((state) => state.eliminateTarget);

  useEffect(() => {
    const canvas = gl.domElement;
    const onPointerLockChange = () => setLocked(document.pointerLockElement === canvas);
    const onClick = () => {
      if (completed) return;
      if (document.pointerLockElement !== canvas) {
        canvas.requestPointerLock?.();
        return;
      }
      raycaster.current.setFromCamera(center.current, camera);
      const hitMeshes = [];
      scene.traverse((object) => {
        if (object.isMesh && object.userData.targetId && object.userData.hitTarget) {
          hitMeshes.push(object);
        }
      });
      const hit = raycaster.current.intersectObjects(hitMeshes, false)[0];
      if (hit?.object.userData.targetId) eliminateTarget(hit.object.userData.targetId);
    };
    const onMouseMove = (event) => {
      if (document.pointerLockElement !== canvas) return;
      camera.rotation.order = 'YXZ';
      camera.rotation.y -= event.movementX * 0.002;
      camera.rotation.x = THREE.MathUtils.clamp(
        camera.rotation.x - event.movementY * 0.002,
        -1.35,
        1.35
      );
    };
    const onKeyDown = (event) => {
      keys.current.add(event.code);
      if (event.code === 'KeyQ' && !event.repeat) toggleScope();
    };
    const onKeyUp = (event) => keys.current.delete(event.code);

    canvas.addEventListener('click', onClick);
    document.addEventListener('pointerlockchange', onPointerLockChange);
    document.addEventListener('mousemove', onMouseMove);
    document.addEventListener('keydown', onKeyDown);
    document.addEventListener('keyup', onKeyUp);

    return () => {
      canvas.removeEventListener('click', onClick);
      document.removeEventListener('pointerlockchange', onPointerLockChange);
      document.removeEventListener('mousemove', onMouseMove);
      document.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('keyup', onKeyUp);
      if (document.pointerLockElement === canvas) document.exitPointerLock?.();
    };
  }, [camera, gl, scene, setLocked, toggleScope, eliminateTarget, completed]);

  useEffect(() => {
    camera.fov = scopeEnabled ? 24 : 70;
    camera.updateProjectionMatrix();
  }, [camera, scopeEnabled]);

  useFrame((_, delta) => {
    if (!locked || completed) return;
    camera.getWorldDirection(movement.forward);
    movement.forward.y = 0;
    movement.forward.normalize();
    movement.right.crossVectors(movement.forward, movement.up).normalize();
    const distance = 7.8 * Math.min(delta, 0.05);
    if (keys.current.has('KeyW')) camera.position.addScaledVector(movement.forward, distance);
    if (keys.current.has('KeyS')) camera.position.addScaledVector(movement.forward, -distance);
    if (keys.current.has('KeyA')) camera.position.addScaledVector(movement.right, distance);
    if (keys.current.has('KeyD')) camera.position.addScaledVector(movement.right, -distance);
    camera.position.y = 2.1;
  });

  return (
    <>
      <color attach="background" args={['#9eb5c5']} />
      <fog attach="fog" args={['#9eb5c5', 35, 125]} />
      <Environment />
      <PlayerController />
      {TARGETS.map((target) => (
        <Target key={target.id} id={target.id} position={target.position} />
      ))}
    </>
  );
}
