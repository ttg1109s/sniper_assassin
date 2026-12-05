import * as THREE from 'three';

const material = color => new THREE.MeshStandardMaterial({ color, roughness: 0.82 });

export class Target {
  constructor(x, y, z) {
    this.group = new THREE.Group();
    this.group.position.set(x, y, z);
    this.group.userData.target = this;
    this.alive = true;
    this.baseX = x;
    this.phase = Math.random() * Math.PI * 2;
    this.hitMeshes = [];

    const body = new THREE.Mesh(new THREE.CylinderGeometry(0.34, 0.43, 1.25, 12), material(0x9c5638));
    body.position.y = 0.95;
    body.castShadow = true;
    const head = new THREE.Mesh(new THREE.SphereGeometry(0.29, 14, 12), material(0xd5ad86));
    head.position.y = 1.82;
    head.castShadow = true;
    const plate = new THREE.Mesh(new THREE.BoxGeometry(1.15, 2.45, 0.12), material(0x26333a));
    plate.position.set(0, 1.18, -0.24);
    this.group.add(body, head, plate);
    this.hitMeshes.push(body, head);
  }
  update(time) {
    if (this.alive) this.group.position.x = this.baseX + Math.sin(time * 0.7 + this.phase) * 0.8;
  }
  eliminate() {
    if (!this.alive) return false;
    this.alive = false;
    this.group.visible = false;
    return true;
  }
}
