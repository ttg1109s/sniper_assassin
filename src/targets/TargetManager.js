import { Target } from './Target.js';

export class TargetManager {
  constructor(scene, events) {
    this.scene = scene;
    this.events = events;
    this.targets = [];
    [[-9, 0, -23], [-2, 0, -33], [7, 0, -29], [14, 0, -45], [-13, 0, -48]]
      .forEach(position => this.add(...position));
  }
  add(x, y, z) {
    const target = new Target(x, y, z);
    this.targets.push(target);
    this.scene.add(target.group);
    return target;
  }
  update(time) { this.targets.forEach(target => target.update(time)); }
  getHitMeshes() { return this.targets.filter(target => target.alive).flatMap(target => target.hitMeshes); }
  findByObject(object) { return this.targets.find(target => target.hitMeshes.includes(object)); }
  eliminate(target) {
    if (!target?.eliminate()) return;
    this.events.emit('target:eliminated', { target, remaining: this.remaining });
  }
  get remaining() { return this.targets.filter(target => target.alive).length; }
}
