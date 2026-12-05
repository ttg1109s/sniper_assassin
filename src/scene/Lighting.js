import * as THREE from 'three';

export function addLighting(scene) {
  scene.add(new THREE.HemisphereLight(0xdcecff, 0x39404a, 2));
  const sun = new THREE.DirectionalLight(0xffe1b5, 3);
  sun.position.set(-18, 30, 12);
  sun.castShadow = true;
  sun.shadow.mapSize.set(1024, 1024);
  scene.add(sun);
}
