function Container({position,color='#53616a',size=[8,3.2,3.2],code='04',door=false}){
 return <group position={position}>
  <mesh castShadow receiveShadow><boxGeometry args={size}/><meshStandardMaterial color={color} roughness={.68} metalness={.42}/></mesh>
  {Array.from({length:17},(_,i)=><mesh key={i} position={[-size[0]/2+.12+i*(size[0]-.24)/16,0,size[2]/2+.018]}><boxGeometry args={[.035,size[1]-.12,.035]}/><meshStandardMaterial color="#a6a49a" metalness={.55} roughness={.58}/></mesh>)}
  {[-1,1].map(x=><mesh key={x} position={[x*(size[0]/2-.1),0,size[2]/2+.05]}><boxGeometry args={[.12,size[1],.12]}/><meshStandardMaterial color="#c0b8a7" metalness={.62}/></mesh>)}
  {door&&<group position={[0,0,size[2]/2+.04]}><mesh><boxGeometry args={[size[0]*.35,size[1]*.78,.04]}/><meshStandardMaterial color="#242d31" metalness={.65}/></mesh><mesh position={[0,0,.03]}><boxGeometry args={[size[0]*.29,size[1]*.68,.025]}/><meshStandardMaterial color="#59656a" metalness={.55}/></mesh></group>}
  <mesh position={[0,size[1]*.23,size[2]/2+.06]}><planeGeometry args={[1.1,.28]}/><meshBasicMaterial color="#d5c8a7"/></mesh>
  <mesh position={[0,-size[1]/2+.12,size[2]/2+.06]}><boxGeometry args={[size[0]*.82,.12,.06]}/><meshStandardMaterial color="#1c272b"/></mesh>
 </group>;
}
function Crane({position}){
 return <group position={position}>
  <mesh position={[0,8,0]} castShadow><boxGeometry args={[.9,16,.9]}/><meshStandardMaterial color="#344247" metalness={.78}/></mesh>
  <mesh position={[0,15,-3]} castShadow><boxGeometry args={[1.3,1,22]}/><meshStandardMaterial color="#59666a" metalness={.72}/></mesh>
  <mesh position={[0,13,-10]}><boxGeometry args={[.45,4,.45]}/><meshStandardMaterial color="#b85f35" metalness={.6}/></mesh>
  <mesh position={[0,10,-10]}><boxGeometry args={[.22,9,.22]}/><meshStandardMaterial color="#85877d" metalness={.7}/></mesh>
  <mesh position={[0,5,-10]}><boxGeometry args={[2,.38,2]}/><meshStandardMaterial color="#c27a39" metalness={.45}/></mesh>
  {[-1,1].map(side=><mesh key={side} position={[side*.35,12,-3]} rotation={[0,0,side*.5]}><boxGeometry args={[.18,7,.18]}/><meshStandardMaterial color="#7a8584" metalness={.7}/></mesh>)}
  <pointLight position={[0,14,-10]} color="#ff9b4a" intensity={5} distance={22}/>
 </group>;
}
function Floodlight({position,color='#ffb45e'}){
 return <group position={position}><mesh position={[0,2.4,0]}><cylinderGeometry args={[.09,.13,4.8,8]}/><meshStandardMaterial color="#3b484b" metalness={.7}/></mesh><mesh position={[0,4.85,0]}><boxGeometry args={[.65,.32,.38]}/><meshStandardMaterial color="#d3c7aa" emissive={color} emissiveIntensity={1.7}/></mesh><pointLight position={[0,4.6,0]} color={color} intensity={8} distance={17}/></group>;
}
function PatrolBoat(){
 return <group position={[0,-.2,-108]} rotation={[0,Math.PI,0]}>
  <mesh position={[0,.55,0]} castShadow><boxGeometry args={[5.5,1.1,13]}/><meshStandardMaterial color="#263b40" metalness={.6} roughness={.32}/></mesh>
  <mesh position={[0,1.35,-1.4]} castShadow><boxGeometry args={[3.4,1.5,4.2]}/><meshStandardMaterial color="#a6a18f" roughness={.65}/></mesh>
  <mesh position={[0,2.2,-1.4]}><boxGeometry args={[2.2,.4,2.2]}/><meshStandardMaterial color="#27363a" metalness={.5}/></mesh>
  <mesh position={[0,2.9,-1.4]}><cylinderGeometry args={[.055,.055,1.3,8]}/><meshStandardMaterial color="#9b9a8c" metalness={.8}/></mesh>
  {[-1,1].map(side=><mesh key={side} position={[side*2.65,.8,0]}><boxGeometry args={[.18,.22,12]}/><meshStandardMaterial color="#b2aa93"/></mesh>)}
  <mesh position={[0,.2,6.65]}><boxGeometry args={[4,.3,.4]}/><meshStandardMaterial color="#b95d3a"/></mesh>
  <pointLight position={[0,3,-1.4]} color="#ffb347" intensity={2.5} distance={9}/>
 </group>;
}
export function Environment(){
 const stacks=[
  [-18,1.6,-24,'#6d4031'],[-9,1.6,-24,'#334f5a'],[0,1.6,-24,'#a45b32'],[9,1.6,-24,'#3e5963'],
  [-20,1.6,-48,'#3b5960'],[-11,1.6,-48,'#8d4e34'],[0,1.6,-48,'#59666b'],[9,1.6,-48,'#a15b36'],
  [-17,1.6,-72,'#a15b36'],[-8,1.6,-72,'#425a60'],[1,1.6,-72,'#6f4937'],[10,1.6,-72,'#344d59'],
  [-23,4.9,-35,'#43565b'],[-14,4.9,-35,'#8c4b32'],[4,4.9,-58,'#40535b'],[13,4.9,-58,'#9a5939']
 ];
 return <>
  <hemisphereLight args={['#a9c0cc','#11191d',1.1]}/><ambientLight intensity={.32}/>
  <directionalLight castShadow position={[-24,35,12]} intensity={2.2} color="#c7d7df" shadow-mapSize-width={2048} shadow-mapSize-height={2048}/>
  <pointLight position={[0,8,-36]} color="#e7a454" intensity={32} distance={35}/><pointLight position={[-19,7,-66]} color="#d34d36" intensity={22} distance={28}/>
  <mesh rotation={[-Math.PI/2,0,0]} position={[0,-.22,-48]} receiveShadow><planeGeometry args={[240,190]}/><meshStandardMaterial color="#28363a" roughness={.28} metalness={.38}/></mesh>
  <mesh rotation={[-Math.PI/2,0,0]} position={[0,-.28,-113]}><planeGeometry args={[240,55]}/><meshStandardMaterial color="#142a32" roughness={.16} metalness={.35}/></mesh>
  {stacks.map(([x,y,z,c],i)=><Container key={i} position={[x,y,z]} color={c} door={i%4===0}/>)}
  <Crane position={[-24,0,-53]}/><Crane position={[26,0,-83]}/>
  {Array.from({length:14},(_,i)=><Floodlight key={i} position={[-26+(i%7)*8,0,-12-Math.floor(i/7)*47]}/>)}
  {Array.from({length:28},(_,i)=><mesh key={i} position={[-28+(i%14)*4,.035,-13-Math.floor(i/14)*53]} rotation={[-Math.PI/2,0,0]}><planeGeometry args={[1.4,5+((i*7)%5)]}/><meshBasicMaterial color="#9ca5a2" transparent opacity={.13}/></mesh>)}
  <group position={[0,0,-91]}>
   <mesh position={[-15,1,0]}><boxGeometry args={[.3,2,30]}/><meshStandardMaterial color="#424e50" metalness={.7}/></mesh>
   <mesh position={[15,1,0]}><boxGeometry args={[.3,2,30]}/><meshStandardMaterial color="#424e50" metalness={.7}/></mesh>
   {Array.from({length:15},(_,i)=><mesh key={i} position={[-15+i*2.14,1,0]}><boxGeometry args={[.08,2,.08]}/><meshStandardMaterial color="#697476" metalness={.65}/></mesh>)}
  </group>
  <PatrolBoat/>
 </>;
}
