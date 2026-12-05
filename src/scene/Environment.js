import * as THREE from 'three';

const material = color => new THREE.MeshStandardMaterial({ color, roughness: 0.85 });

function addBox(scene, width, height, depth, color, x, y, z) {
  const mesh = new THREE.Mesh(new THREE.BoxGeometry(width, height, depth), material(color));
  mesh.position.set(x, y, z);
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  scene.add(mesh);
  return mesh;
}

export function createEnvironment(scene) {
  const ground = new THREE.Mesh(new THREE.PlaneGeometry(240, 240), material(0x68736e));
  ground.rotation.x = -Math.PI / 2;
  ground.position.y = -0.08;
  ground.receiveShadow = true;
  scene.add(ground);

  for (let i = 0; i < 13; i++) {
    const x = (i % 5 - 2) * 13 + (Math.random() - 0.5) * 2;
    const z = -18 - Math.floor(i / 5) * 19;
    const height = 7 + Math.random() * 13;
    addBox(scene, 9, height, 9, [0x737d86, 0x8b8980, 0x596a76][i % 3], x, height / 2, z);
    for (let k = 0; k < 4; k++) {
      addBox(scene, 0.85, 1.1, 0.12, 0x273b4a, x - 2.8 + (k % 2) * 5, height * 0.55 + Math.floor(k / 2) * 2, z + 4.56);
    }
  }
  for (let i = 0; i < 9; i++) addBox(scene, 1.2, 1.8, 1.2, 0x4d565b, -18 + i * 4, 0.9, 5);
}
