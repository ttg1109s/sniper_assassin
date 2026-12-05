import * as THREE from 'three';
import { addLighting } from './Lighting.js';
import { createEnvironment } from './Environment.js';

export class World {
  constructor() {
    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color(0x9eb5c5);
    this.scene.fog = new THREE.Fog(0x9eb5c5, 35, 125);
    addLighting(this.scene);
    createEnvironment(this.scene);
  }
}
