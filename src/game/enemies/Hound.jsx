import { useFrame, useThree } from '@react-three/fiber';
import { useRef } from 'react';
import * as THREE from 'three';
import { useGameStore } from '../../store/gameStore.js';
export function Hound({id,position}) {
 const root=useRef();const {camera,scene}=useThree();const eliminated=useGameStore(s=>s.eliminatedEnemies.includes(id));
 useFrame(({clock},delta)=>{if(!root.current||eliminated)return;const t=clock.elapsedTime+position[0],p=root.current.position,d=p.distanceTo(camera.position);if(d<18&&d>4){const v=new THREE.Vector3().subVectors(camera.position,p);v.y=0;v.normalize();p.addScaledVector(v,delta*1.6);root.current.rotation.y=Math.atan2(v.x,v.z);}else{p.x=position[0]+Math.sin(t*.28)*3.2;p.z=position[2]+Math.cos(t*.28)*2.4;root.current.rotation.y=Math.sin(t*.28)*.7;}scene.userData.threat=Math.max(scene.userData.threat||0,d<18?(18-d)/18:0);});
 if(eliminated)return null;
 return <group ref={root} position={position}>
  <mesh position={[0,.7,0]} castShadow userData={{damageable:true,kind:'enemy',entityId:id}}><boxGeometry args={[1.25,.58,.72]}/><meshStandardMaterial color="#333b3d" metalness={.65} roughness={.4}/></mesh>
  <mesh position={[0,.72,.56]} castShadow userData={{damageable:true,kind:'enemy',entityId:id}}><boxGeometry args={[.55,.42,.55]}/><meshStandardMaterial color="#4a5150" metalness={.5}/></mesh>
  <mesh position={[0,.83,.84]}><boxGeometry args={[.32,.13,.08]}/><meshStandardMaterial color="#ff563d" emissive="#ff3b20" emissiveIntensity={2.8}/></mesh>
  {[-1,1].flatMap(x=>[-1,1].map(z=><mesh key={x+':'+z} position={[x*.42,.28,z*.22]}><boxGeometry args={[.16,.55,.17]}/><meshStandardMaterial color="#242b2c"/></mesh>))}
  <mesh position={[0,1.12,-.18]}><cylinderGeometry args={[.05,.05,.65,7]}/><meshStandardMaterial color="#7e8580"/></mesh>
 </group>;
}
