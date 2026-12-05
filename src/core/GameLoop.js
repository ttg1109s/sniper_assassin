export class GameLoop {
  constructor(renderer, update) {
    this.renderer = renderer;
    this.update = update;
    this.previousTime = 0;
    this.running = false;
    this.frame = this.frame.bind(this);
  }
  start() {
    if (this.running) return;
    this.running = true;
    this.renderer.setAnimationLoop(this.frame);
  }
  stop() {
    this.running = false;
    this.renderer.setAnimationLoop(null);
  }
  frame(time) {
    if (!this.running) return;
    const delta = this.previousTime ? Math.min((time - this.previousTime) / 1000, 0.05) : 0;
    this.previousTime = time;
    this.update(delta, time / 1000);
    this.renderer.render(this.scene, this.camera);
  }
  attach(scene, camera) { this.scene = scene; this.camera = camera; }
}
