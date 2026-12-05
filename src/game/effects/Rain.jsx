import { useFrame } from '@react-three/fiber';
import { useMemo, useRef } from 'react';
import * as THREE from 'three';

export function Rain() {
  const points = useRef();
  const count = 1100;
  const positions = useMemo(() => {
    const a = new Float32Array(count*3);
    for (let i=0;i<count;i++) { a[i*3]=(Math.random()-.5)*100; a[i*3+1]=Math.random()*38; a[i*3+2]=(Math.random()-.5)*125-30; }
    return a;
  }, []);
  useFrame((_,delta) => {
    const a = points.current?.geometry.attributes.position;
    if (!a) return;
    for(let i=0;i<count;i++) { a.array[i*3+1]-=delta*26; a.array[i*3]-=delta*2.4; if(a.array[i*3+1]<0){a.array[i*3+1]=38;a.array[i*3+2]=(Math.random()-.5)*125-30;} }
    a.needsUpdate=true;
  });
  return <points ref={points}><bufferGeometry><bufferAttribute attach="attributes-position" args={[positions,3]} /></bufferGeometry><pointsMaterial color="#a9c4ce" size={.075} transparent opacity={.5} depthWrite={false} /></points>;
}
