import { useFrame } from '@react-three/fiber';
import { useRef } from 'react';
import { useGameStore } from '../../store/gameStore.js';

export function Target({ id, position }) {
  const group = useRef();
  const phase = useRef(Math.random() * Math.PI * 2);
  const eliminated = useGameStore((state) => state.eliminated.includes(id));

  useFrame(({ clock }) => {
    if (!group.current || eliminated) return;
    group.current.position.x = position[0] + Math.sin(clock.elapsedTime * 0.7 + phase.current) * 0.8;
  });

  if (eliminated) return null;

  return (
    <group ref={group} position={position}>
      <mesh position={[0, 0.95, 0]} castShadow userData={{ targetId: id, hitTarget: true }}>
        <cylinderGeometry args={[0.43, 0.34, 1.25, 12]} />
        <meshStandardMaterial color="#9c5638" roughness={0.82} />
      </mesh>
      <mesh position={[0, 1.82, 0]} castShadow userData={{ targetId: id, hitTarget: true }}>
        <sphereGeometry args={[0.29, 14, 12]} />
        <meshStandardMaterial color="#d5ad86" roughness={0.82} />
      </mesh>
      <mesh position={[0, 1.18, -0.24]}>
        <boxGeometry args={[1.15, 2.45, 0.12]} />
        <meshStandardMaterial color="#26333a" roughness={0.9} />
      </mesh>
    </group>
  );
}
