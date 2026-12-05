import * as THREE from 'three';
import { EventBus } from './EventBus.js';
import { GameLoop } from './GameLoop.js';
import { World } from '../scene/World.js';
import { InputController } from '../player/InputController.js';
import { PlayerController } from '../player/PlayerController.js';
import { Scope } from '../weapons/Scope.js';
import { WeaponController } from '../weapons/WeaponController.js';
import { TargetManager } from '../targets/TargetManager.js';
import { ScoreSystem } from '../systems/ScoreSystem.js';
import { MissionManager } from '../missions/MissionManager.js';
import { HUD } from '../ui/HUD.js';

export class Game {
  constructor() {
    this.events = new EventBus();
    this.world = new World();
    this.camera = new THREE.PerspectiveCamera(70, innerWidth / innerHeight, 0.1, 180);
    this.camera.position.set(0, 2.1, 12);

    this.renderer = new THREE.WebGLRenderer({ antialias: true });
    this.renderer.setSize(innerWidth, innerHeight);
    this.renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    document.body.appendChild(this.renderer.domElement);

    this.targets = new TargetManager(this.world.scene, this.events);
    this.score = new ScoreSystem(this.events);
    this.missions = new MissionManager(this.events, this.targets);
    this.hud = new HUD(this.events, this.targets);
    this.scope = new Scope(this.camera, document.querySelector('#scope'), document.querySelector('#crosshair'));
    this.weapon = new WeaponController(this.camera, this.targets, this.events);
    this.input = new InputController(this.renderer.domElement, {
      onLook: (x, y) => this.player.look(x, y),
      onFire: () => this.weapon.fire(),
      onScope: () => this.scope.toggle(),
      onLockChange: locked => this.hud.setLocked(locked)
    });
    this.player = new PlayerController(this.camera, this.input);
    this.loop = new GameLoop(this.renderer, (delta, time) => this.update(delta, time));
    this.loop.attach(this.world.scene, this.camera);
    this.handleResize = this.handleResize.bind(this);
    window.addEventListener('resize', this.handleResize);
  }
  update(delta, time) {
    this.player.update(delta);
    this.targets.update(time);
  }
  handleResize() {
    this.camera.aspect = innerWidth / innerHeight;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(innerWidth, innerHeight);
  }
  start() { this.loop.start(); }
  dispose() {
    this.loop.stop();
    this.input.dispose();
    window.removeEventListener('resize', this.handleResize);
    this.renderer.dispose();
    this.events.clear();
  }
}
