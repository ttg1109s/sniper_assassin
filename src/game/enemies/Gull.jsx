import { useFrame, useThree } from '@react-three/fiber';
import { useRef } from 'react';
import { useGameStore } from '../../store/gameStore.js';

export function Gull({ id, position }) {
  const root = useRef();
  const { camera, scene } = useThree();
  const eliminated = useGameStore((s) => s.kills > 99);
  useFrame(({ clock }) => {
    if (!root.current) return;
    const t = clock.elapsedTime;
    root.current.position.set(position[0] + Math.sin(t*.32 + position[0]) * 7, position[1] + Math.sin(t*1.6)*1.3, position[2] + Math.cos(t*.28)*5);
    root.current.rotation.z = Math.sin(t*.8)*.12;
    const d = root.current.position.distanceTo(camera.position);
    scene.userData.threat = Math.max(scene.userData.threat || 0, d < 24 ? (24-d)/24 : 0);
  });
  if (eliminated) return null;
  return <group ref={root} position={position}>
    <mesh castShadow userData={{damageable:true,kind:'enemy',entityId:id}}><sphereGeometry args={[.62,.8===.8?12:12,10]} /><meshStandardMaterial color="#28383d" metalness={.75} roughness={.3} /></mesh>
    <mesh position={[0,-.08,.48]} userData={{damageable:true,kind:'enemy',entityId:id}}><sphereGeometry args={[.22,10,8]} /><meshStandardMaterial color="#e5a24e" emissive="#e76a20" emissiveIntensity={2.2} /></mesh>
    {[-1,1].map((side)=><mesh key={side} position={[side*.95,0,0]} rotation={[0,0,side*.12]}><boxGeometry args={[1.2,.08,.42]} /><meshStandardMaterial color="#53656a" metalness={.7} /></mesh>)}
    <mesh position={[0,-.55,0]}><cylinderGeometry args={[.08,.08,.5,8]} /><meshStandardMaterial color="#a6a9a2" /></mesh>
    <pointLight color="#e65e32" intensity={1.4} distance={5} />
  </group>;
}
