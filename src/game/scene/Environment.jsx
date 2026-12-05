function Container({ position, color = '#53616a', size = [8, 3.2, 3.2], label = false }) {
  return <group position={position}>
    <mesh castShadow receiveShadow><boxGeometry args={size} /><meshStandardMaterial color={color} roughness={0.78} metalness={0.38} /></mesh>
    {Array.from({ length: 9 }, (_, i) => <mesh key={i} position={[-size[0]/2 + .45 + i*(size[0]-.9)/8, 0, size[2]/2+.012]}>
      <boxGeometry args={[.055, size[1]-.18, .025]} /><meshStandardMaterial color="#a6a49a" metalness={.5} roughness={.65} />
    </mesh>)}
    {label && <mesh position={[0, .65, size[2]/2+.03]}><planeGeometry args={[2.4,.55]} /><meshBasicMaterial color="#d69b4d" /></mesh>}
  </group>;
}
function Crane({ position }) {
  return <group position={position}>
    <mesh position={[0,8,0]}><boxGeometry args={[.7,16,.7]} /><meshStandardMaterial color="#3d4a4e" metalness={.7} /></mesh>
    <mesh position={[0,15,-3]}><boxGeometry args={[1, .8, 18]} /><meshStandardMaterial color="#59666a" metalness={.65} /></mesh>
    <mesh position={[0,10,-10]}><boxGeometry args={[.25,10,.25]} /><meshStandardMaterial color="#7a7568" /></mesh>
    <mesh position={[0,5,-10]}><boxGeometry args={[2,.35,2]} /><meshStandardMaterial color="#c27a39" /></mesh>
  </group>;
}
export function Environment() {
  const stacks = [
    [-18,1.6,-24,'#6d4031'],[-9,1.6,-24,'#334f5a'],[0,1.6,-24,'#a45b32'],[9,1.6,-24,'#3e5963'],
    [-20,1.6,-48,'#3b5960'],[-11,1.6,-48,'#8d4e34'],[0,1.6,-48,'#59666b'],[9,1.6,-48,'#a15b36'],
    [-17,1.6,-72,'#a15b36'],[-8,1.6,-72,'#425a60'],[1,1.6,-72,'#6f4937'],[10,1.6,-72,'#344d59']
  ];
  return <>
    <hemisphereLight args={['#a9c0cc','#11191d',1.35]} />
    <ambientLight intensity={.35} />
    <directionalLight castShadow position={[-24,35,12]} intensity={2.1} color="#c7d7df" shadow-mapSize-width={2048} shadow-mapSize-height={2048} />
    <pointLight position={[0,8,-36]} color="#e7a454" intensity={32} distance={35} />
    <pointLight position={[-19,7,-66]} color="#d34d36" intensity={22} distance={28} />
    <mesh rotation={[-Math.PI/2,0,0]} position={[0,-.22,-38]} receiveShadow><planeGeometry args={[240,190]} /><meshStandardMaterial color="#28363a" roughness={.34} metalness={.3} /></mesh>
    <mesh rotation={[-Math.PI/2,0,0]} position={[0,-.28,-105]}><planeGeometry args={[240,45]} /><meshStandardMaterial color="#152d35" roughness={.2} metalness={.25} /></mesh>
    {stacks.map(([x,y,z,c],i) => <Container key={i} position={[x,y,z]} color={c} label={i%3===0} />)}
    <Crane position={[-24,0,-53]} /><Crane position={[26,0,-83]} />
    {Array.from({length:14},(_,i)=><group key={i} position={[-26+(i%7)*8,0,-12-Math.floor(i/7)*47]}>
      <mesh position={[0,2.2,0]} castShadow><cylinderGeometry args={[.1,.14,4.4,8]} /><meshStandardMaterial color="#3b494d" /></mesh>
      <mesh position={[0,4.35,0]}><boxGeometry args={[.5,.3,.5]} /><meshStandardMaterial emissive="#ffad56" emissiveIntensity={2.3} color="#e9a34e" /></mesh>
      <pointLight position={[0,4.2,0]} color="#f5a64f" intensity={5} distance={12} />
    </group>)}
    {Array.from({length:20},(_,i)=><mesh key={i} position={[-30+(i%10)*6,.08,-10-Math.floor(i/10)*50]} rotation={[-Math.PI/2,0,0]}>
      <planeGeometry args={[.7,5]} /><meshBasicMaterial color="#849094" transparent opacity={.2} />
    </mesh>)}
  </>;
}
