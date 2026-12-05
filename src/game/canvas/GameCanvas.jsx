import { Canvas } from '@react-three/fiber';
import { Suspense } from 'react';
import { GameScene } from './GameScene.jsx';

function LoadingFallback() {
  return null;
}

export function GameCanvas() {
  return (
    <Canvas
      shadows
      dpr={[1, 2]}
      camera={{ fov: 70, near: 0.1, far: 180, position: [0, 2.1, 12] }}
      gl={{ antialias: true, powerPreference: 'high-performance' }}
      onCreated={({ gl }) => {
        gl.setClearColor('#9eb5c5');
      }}
    >
      <Suspense fallback={<LoadingFallback />}>
        <GameScene />
      </Suspense>
    </Canvas>
  );
}
