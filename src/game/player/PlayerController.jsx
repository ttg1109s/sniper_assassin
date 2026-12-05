import { useThree } from '@react-three/fiber';
import { useEffect } from 'react';

export function PlayerController() {
  const { camera } = useThree();

  useEffect(() => {
    camera.position.set(0, 2.1, 12);
    camera.rotation.set(0, 0, 0);
  }, [camera]);

  return null;
}
