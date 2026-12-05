export class Scope {
  constructor(camera, element, crosshair) {
    this.camera = camera;
    this.element = element;
    this.crosshair = crosshair;
    this.enabled = false;
    this.defaultFov = camera.fov;
  }
  toggle() {
    this.enabled = !this.enabled;
    this.camera.fov = this.enabled ? 24 : this.defaultFov;
    this.camera.updateProjectionMatrix();
    this.element.style.display = this.enabled ? 'block' : 'none';
    this.crosshair.style.display = this.enabled ? 'none' : 'block';
  }
}
