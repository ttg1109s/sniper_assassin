import { Canvas } from '@react-three/fiber';
import { Suspense } from 'react';
import { GameScene } from './GameScene.jsx';

export function GameCanvas() {
  return <Canvas shadows dpr={[1, 1.6]} camera={{ fov: 68, near: 0.1, far: 240, position: [0, 1.75, 15] }}
    gl={{ antialias: true, powerPreference: 'high-performance' }}
    onCreated={({ gl }) => { gl.setClearColor('#11191e'); gl.toneMappingExposure = 1.05; }}>
    <Suspense fallback={null}><GameScene /></Suspense>
  </Canvas>;
}
