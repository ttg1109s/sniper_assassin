import { useGameStore } from '../../store/gameStore.js';

export function Relay({ id, name, position }) {
  const disabled = useGameStore((s) => s.relays.find((r) => r.id === id)?.disabled ?? false);
  if (disabled) return <group position={position}>
    <mesh><cylinderGeometry args={[.22,.22,.08,12]} /><meshStandardMaterial color="#26383a" /></mesh>
  </group>;
  return <group position={position}>
    <mesh position={[0,-.85,0]} castShadow><boxGeometry args={[1.35,1.7,.8]} /><meshStandardMaterial color="#35454b" metalness={.6} roughness={.48} /></mesh>
    <mesh position={[0,.08,0]} castShadow userData={{damageable:true,kind:'relay',entityId:id}}>
      <boxGeometry args={[.8,.9,.68]} /><meshStandardMaterial color="#bd6338" emissive="#6d2414" emissiveIntensity={.45} metalness={.55} />
    </mesh>
    <mesh position={[0,.1,.36]} userData={{damageable:true,kind:'relay',entityId:id}}>
      <boxGeometry args={[.34,.34,.04]} /><meshStandardMaterial color="#ffb45e" emissive="#ff6a22" emissiveIntensity={2.5} />
    </mesh>
    <mesh position={[0,.72,0]}><cylinderGeometry args={[.08,.08,.45,8]} /><meshStandardMaterial color="#7e8a87" metalness={.7} /></mesh>
    <pointLight position={[0,.3,.5]} color="#ff7a38" intensity={2.4} distance={7} />
    <group position={[0,1.15,0]}><mesh><boxGeometry args={[1.8,.22,.12]} /><meshStandardMaterial color="#171e21" /></mesh></group>
  </group>;
}
