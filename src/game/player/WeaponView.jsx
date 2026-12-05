import { useEffect, useRef } from 'react';
import { useThree } from '@react-three/fiber';

export function WeaponView(){
 const {camera}=useThree();const root=useRef();
 useEffect(()=>{const group=root.current;if(!group)return;camera.add(group);return()=>camera.remove(group);},[camera]);
 return <group ref={root} position={[.31,-.31,-.58]} rotation={[-.08,-.18,.02]}>
  <mesh position={[0,0,0]} castShadow><boxGeometry args={[.16,.17,.68]}/><meshStandardMaterial color="#20282a" metalness={.72} roughness={.32}/></mesh>
  <mesh position={[0,-.06,.42]} rotation={[.12,0,0]}><boxGeometry args={[.13,.12,.48]}/><meshStandardMaterial color="#343b39" roughness={.8}/></mesh>
  <mesh position={[0,.01,-.52]} rotation={[Math.PI/2,0,0]}><cylinderGeometry args={[.043,.055,.72,12]}/><meshStandardMaterial color="#59615d" metalness={.85} roughness={.24}/></mesh>
  <mesh position={[0,.14,-.08]}><boxGeometry args={[.13,.13,.34]}/><meshStandardMaterial color="#171e20" metalness={.5}/></mesh>
  <mesh position={[0,.24,-.1]} rotation={[Math.PI/2,0,0]}><cylinderGeometry args={[.072,.072,.38,12]}/><meshStandardMaterial color="#252e30" metalness={.75}/></mesh>
  <mesh position={[0,.24,-.1]} rotation={[Math.PI/2,0,0]}><cylinderGeometry args={[.052,.052,.4,12]}/><meshStandardMaterial color="#111719" roughness={.2}/></mesh>
  <mesh position={[0,.24,-.31]} rotation={[Math.PI/2,0,0]}><cylinderGeometry args={[.09,.09,.07,12]}/><meshStandardMaterial color="#9b6e3e" metalness={.6}/></mesh>
  <mesh position={[0,-.16,-.02]}><boxGeometry args={[.09,.23,.17]}/><meshStandardMaterial color="#171c1d" roughness={.85}/></mesh>
  <mesh position={[0,-.03,.16]} rotation={[.25,0,0]}><boxGeometry args={[.14,.25,.26]}/><meshStandardMaterial color="#5a4938" roughness={.92}/></mesh>
 </group>;
}
