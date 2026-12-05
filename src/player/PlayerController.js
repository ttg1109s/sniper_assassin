import * as THREE from 'three';

export class PlayerController {
  constructor(camera, input) {
    this.camera = camera;
    this.input = input;
    this.speed = 7.8;
    this.forward = new THREE.Vector3();
    this.right = new THREE.Vector3();
    this.up = new THREE.Vector3(0, 1, 0);
  }
  look(movementX, movementY) {
    this.camera.rotation.order = 'YXZ';
    this.camera.rotation.y -= movementX * 0.002;
    this.camera.rotation.x -= movementY * 0.002;
    this.camera.rotation.x = THREE.MathUtils.clamp(this.camera.rotation.x, -1.35, 1.35);
  }
  update(delta) {
    this.camera.getWorldDirection(this.forward);
    this.forward.y = 0;
    this.forward.normalize();
    this.right.crossVectors(this.forward, this.up).normalize();
    const distance = this.speed * delta;
    if (this.input.isDown('KeyW')) this.camera.position.addScaledVector(this.forward, distance);
    if (this.input.isDown('KeyS')) this.camera.position.addScaledVector(this.forward, -distance);
    if (this.input.isDown('KeyA')) this.camera.position.addScaledVector(this.right, distance);
    if (this.input.isDown('KeyD')) this.camera.position.addScaledVector(this.right, -distance);
    this.camera.position.y = 2.1;
  }
}
