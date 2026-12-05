export class InputController {
  constructor(element, { onLook, onFire, onScope, onLockChange }) {
    this.element = element;
    this.keys = new Set();
    this.locked = false;
    this.onLook = onLook;
    this.onFire = onFire;
    this.onScope = onScope;
    this.onLockChange = onLockChange;
    this.handleClick = this.handleClick.bind(this);
    this.handleKeyDown = this.handleKeyDown.bind(this);
    this.handleKeyUp = this.handleKeyUp.bind(this);
    this.handleMouseMove = this.handleMouseMove.bind(this);
    this.handleLockChange = this.handleLockChange.bind(this);
    element.addEventListener('click', this.handleClick);
    document.addEventListener('keydown', this.handleKeyDown);
    document.addEventListener('keyup', this.handleKeyUp);
    document.addEventListener('mousemove', this.handleMouseMove);
    document.addEventListener('pointerlockchange', this.handleLockChange);
  }
  handleClick() {
    if (!this.locked) this.element.requestPointerLock();
    else this.onFire?.();
  }
  handleKeyDown(event) {
    this.keys.add(event.code);
    if (event.code === 'KeyQ' && !event.repeat) this.onScope?.();
  }
  handleKeyUp(event) { this.keys.delete(event.code); }
  handleMouseMove(event) {
    if (this.locked) this.onLook?.(event.movementX, event.movementY);
  }
  handleLockChange() {
    this.locked = document.pointerLockElement === this.element;
    this.onLockChange?.(this.locked);
  }
  isDown(code) { return this.keys.has(code); }
  dispose() {
    this.element.removeEventListener('click', this.handleClick);
    document.removeEventListener('keydown', this.handleKeyDown);
    document.removeEventListener('keyup', this.handleKeyUp);
    document.removeEventListener('mousemove', this.handleMouseMove);
    document.removeEventListener('pointerlockchange', this.handleLockChange);
  }
}
