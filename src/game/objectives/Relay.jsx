import { useGameStore } from '../../store/gameStore.js';
export function Relay({id,name,position}){
 const disabled=useGameStore(s=>s.relays.find(r=>r.id===id)?.disabled??false);
 return <group position={position}>
  <mesh position={[0,-.85,0]} castShadow receiveShadow><boxGeometry args={[1.45,1.7,.9]}/><meshStandardMaterial color="#303b3e" metalness={.68} roughness={.48}/></mesh>
  <mesh position={[0,.12,0]} castShadow><boxGeometry args={[.88,.9,.7]}/><meshStandardMaterial color={disabled?'#202c2d':'#a75b35'} emissive={disabled?'#071312':'#55210f'} emissiveIntensity={disabled ? 0.1 : 0.8} metalness={.62} roughness={.38}/></mesh>
  <mesh position={[0,.12,.37]}><boxGeometry args={[.38,.38,.04]}/><meshStandardMaterial color={disabled?'#36584b':'#ffb45e'} emissive={disabled?'#1b6d48':'#ff6a22'} emissiveIntensity={disabled?1.2:3}/></mesh>
  <mesh position={[0,.76,0]}><cylinderGeometry args={[.075,.075,.48,10]}/><meshStandardMaterial color="#7e8a87" metalness={.75}/></mesh>
  <mesh position={[0,1.18,0]}><boxGeometry args={[1.9,.22,.12]}/><meshStandardMaterial color="#171e21"/></mesh>
  <pointLight position={[0,.3,.55]} color={disabled?'#3cbd82':'#ff7a38'} intensity={disabled ? 0.6 : 3.2} distance={8}/>
 </group>;
}
