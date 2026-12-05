import { useFrame,useThree } from '@react-three/fiber';
import { useEffect,useRef } from 'react';
import * as THREE from 'three';
import { useGameStore } from '../../store/gameStore.js';

export function WeaponView(){
 const {camera}=useThree(),root=useRef(),stock=useRef();
 const aiming=useGameStore(s=>s.aiming),sprinting=useGameStore(s=>s.sprinting),crouching=useGameStore(s=>s.crouching);
 useEffect(()=>{const group=root.current;if(!group)return;camera.add(group);return()=>camera.remove(group);},[camera]);
 useFrame(({clock},delta)=>{
  if(!root.current)return;
  const t=clock.elapsedTime,bob=sprinting?1.8:1;
  const targetX=aiming?0:.28,targetY=aiming?-.19:(crouching?-.4:-.32);
  root.current.position.x=THREE.MathUtils.damp(root.current.position.x,targetX,9,delta);
  root.current.position.y=THREE.MathUtils.damp(root.current.position.y,targetY+Math.sin(t*8)*.008*bob,8,delta);
  root.current.rotation.z=THREE.MathUtils.damp(root.current.rotation.z,aiming?0:.025+Math.sin(t*4)*.008,7,delta);
 });
 return <group ref={root} position={[.28,-.32,-.55]} rotation={[-.06,-.13,.025]}>
  <mesh position={[0,0,0]} castShadow><boxGeometry args={[.16,.18,.62]}/><meshStandardMaterial color="#202729" metalness={.72} roughness={.34}/></mesh>
  <mesh position={[0,-.035,.42]} castShadow><boxGeometry args={[.14,.13,.42]}/><meshStandardMaterial color="#343a35" roughness={.82}/></mesh>
  <mesh position={[0,-.02,.64]} castShadow><boxGeometry args={[.12,.15,.28]}/><meshStandardMaterial color="#514637" roughness={.92}/></mesh>
  <mesh position={[0,-.07,.1]} castShadow><boxGeometry args={[.105,.3,.17]}/><meshStandardMaterial color="#1a2020" roughness={.8}/></mesh>
  <mesh position={[0,.01,-.5]} rotation={[Math.PI/2,0,0]} castShadow><cylinderGeometry args={[.032,.04,.9,12]}/><meshStandardMaterial color="#59615d" metalness={.9} roughness={.24}/></mesh>
  <mesh position={[0,.01,-.95]} rotation={[Math.PI/2,0,0]}><cylinderGeometry args={[.05,.05,.09,12]}/><meshStandardMaterial color="#171c1d" metalness={.8}/></mesh>
  <mesh position={[0,.14,-.14]}><boxGeometry args={[.12,.12,.31]}/><meshStandardMaterial color="#1b2223" metalness={.55}/></mesh>
  <mesh position={[0,.22,-.15]}><boxGeometry args={[.055,.09,.23]}/><meshStandardMaterial color="#323b3a" metalness={.65}/></mesh>
  <mesh position={[0,.19,-.55]}><boxGeometry args={[.06,.11,.08]}/><meshStandardMaterial color="#a4a18e" metalness={.75}/></mesh>
  <mesh position={[0,.16,-.04]}><boxGeometry args={[.08,.045,.12]}/><meshStandardMaterial color="#bd8b4d" metalness={.6}/></mesh>
  <mesh position={[0,-.19,.18]} rotation={[.25,0,0]}><boxGeometry args={[.13,.24,.22]}/><meshStandardMaterial color="#343b38" roughness={.88}/></mesh>
  <mesh position={[0,-.29,.24]}><boxGeometry args={[.18,.16,.23]}/><meshStandardMaterial color="#282d2b" roughness={.92}/></mesh>
  <mesh position={[0,-.1,-.35]}><boxGeometry args={[.045,.05,.22]}/><meshStandardMaterial color="#111719" metalness={.6}/></mesh>
 </group>;
}
