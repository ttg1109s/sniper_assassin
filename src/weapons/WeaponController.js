import * as THREE from 'three';

export class WeaponController {
  constructor(camera, targetManager, events) {
    this.camera = camera;
    this.targetManager = targetManager;
    this.events = events;
    this.raycaster = new THREE.Raycaster();
    this.center = new THREE.Vector2(0, 0);
  }
  fire() {
    this.raycaster.setFromCamera(this.center, this.camera);
    const hit = this.raycaster.intersectObjects(this.targetManager.getHitMeshes(), false)[0];
    if (!hit) {
      this.events.emit('weapon:miss');
      return;
    }
    const target = this.targetManager.findByObject(hit.object);
    if (target) this.targetManager.eliminate(target);
  }
}
