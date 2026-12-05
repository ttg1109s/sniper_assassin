function Building({ position, size, color }) {
  return (
    <group position={position}>
      <mesh castShadow receiveShadow>
        <boxGeometry args={size} />
        <meshStandardMaterial color={color} roughness={0.85} />
      </mesh>
      {Array.from({ length: 4 }, (_, index) => (
        <mesh
          key={index}
          position={[-2.8 + (index % 2) * 5, size[1] * 0.05 + Math.floor(index / 2) * 2, size[2] / 2 + 0.065]}
        >
          <boxGeometry args={[0.85, 1.1, 0.12]} />
          <meshStandardMaterial color="#273b4a" roughness={0.7} />
        </mesh>
      ))}
    </group>
  );
}

export function Environment() {
  const buildings = Array.from({ length: 13 }, (_, index) => {
    const height = 7 + ((index * 17) % 13);
    return {
      id: index,
      position: [(index % 5 - 2) * 13, height / 2, -18 - Math.floor(index / 5) * 19],
      size: [9, height, 9],
      color: ['#737d86', '#8b8980', '#596a76'][index % 3]
    };
  });

  return (
    <>
      <hemisphereLight args={['#dcecff', '#39404a', 2]} />
      <directionalLight
        castShadow
        position={[-18, 30, 12]}
        intensity={2.4}
        color="#ffe1b5"
        shadow-mapSize-width={1024}
        shadow-mapSize-height={1024}
      />
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.08, 0]} receiveShadow>
        <planeGeometry args={[240, 240]} />
        <meshStandardMaterial color="#68736e" roughness={0.9} />
      </mesh>
      {buildings.map((building) => <Building key={building.id} {...building} />)}
      {Array.from({ length: 9 }, (_, index) => (
        <mesh key={index} position={[-18 + index * 4, 0.9, 5]} castShadow>
          <boxGeometry args={[1.2, 1.8, 1.2]} />
          <meshStandardMaterial color="#4d565b" />
        </mesh>
      ))}
    </>
  );
}
