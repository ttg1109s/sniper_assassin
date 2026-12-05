import * as THREE from 'three';
import './style.css';

const scene = new THREE.Scene();
scene.background = new THREE.Color(0x9eb5c5);
scene.fog = new THREE.Fog(0x9eb5c5, 35, 125);
const camera = new THREE.PerspectiveCamera(70, innerWidth / innerHeight, 0.1, 180);
camera.position.set(0, 2.1, 12);
const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(innerWidth, innerHeight);
renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
document.body.appendChild(renderer.domElement);

scene.add(new THREE.HemisphereLight(0xdcecff, 0x39404a, 2.0));
const sun = new THREE.DirectionalLight(0xffe1b5, 3.0);
sun.position.set(-18, 30, 12);
sun.castShadow = true;
scene.add(sun);

const mat = (color, roughness = 0.85) => new THREE.MeshStandardMaterial({ color, roughness });
const ground = new THREE.Mesh(new THREE.PlaneGeometry(240, 240), mat(0x68736e));
ground.rotation.x = -Math.PI / 2;
ground.position.y = -0.08;
ground.receiveShadow = true;
scene.add(ground);

function box(w, h, d, color, x, y, z) {
  const mesh = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat(color));
  mesh.position.set(x, y, z);
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  scene.add(mesh);
  return mesh;
}

// Khối nhà đô thị và các vật cản tạo chiều sâu cho bản đồ.
for (let i = 0; i < 13; i++) {
  const x = (i % 5 - 2) * 13 + (Math.random() - 0.5) * 2;
  const z = -18 - Math.floor(i / 5) * 19;
  const h = 7 + Math.random() * 13;
  box(9, h, 9, [0x737d86, 0x8b8980, 0x596a76][i % 3], x, h / 2, z);
  for (let k = 0; k < 4; k++) {
    box(0.85, 1.1, 0.12, 0x273b4a, x - 2.8 + (k % 2) * 5, h * 0.55 + Math.floor(k / 2) * 2, z + 4.56);
  }
}
for (let i = 0; i < 9; i++) box(1.2, 1.8, 1.2, 0x4d565b, -18 + i * 4, 0.9, 5);

// Mục tiêu huấn luyện dạng hình khối, không dùng mô hình người chân thực.
const targets = [];
function makeTarget(x, y, z) {
  const group = new THREE.Group();
  group.position.set(x, y, z);
  const body = new THREE.Mesh(new THREE.CylinderGeometry(0.34, 0.43, 1.25, 12), mat(0x9c5638));
  body.position.y = 0.95;
  body.castShadow = true;
  group.add(body);
  const head = new THREE.Mesh(new THREE.SphereGeometry(0.29, 14, 12), mat(0xd5ad86));
  head.position.y = 1.82;
  head.castShadow = true;
  group.add(head);
  const plate = new THREE.Mesh(new THREE.BoxGeometry(1.15, 2.45, 0.12), mat(0x26333a));
  plate.position.set(0, 1.18, -0.24);
  group.add(plate);
  group.userData.alive = true;
  group.userData.baseX = x;
  group.userData.phase = Math.random() * 6;
  scene.add(group);
  targets.push(group);
}
[[-9, 0, -23], [-2, 0, -33], [7, 0, -29], [14, 0, -45], [-13, 0, -48]].forEach(p => makeTarget(...p));

const raycaster = new THREE.Raycaster();
const keys = new Set();
let locked = false;
let scoped = false;
let score = 0;
const scoreEl = document.querySelector('#score');
const targetsEl = document.querySelector('#targets');
const message = document.querySelector('#message');
const scope = document.querySelector('#scope');
const crosshair = document.querySelector('#crosshair');

renderer.domElement.addEventListener('click', () => {
  if (!locked) renderer.domElement.requestPointerLock();
  else shoot();
});
document.addEventListener('pointerlockchange', () => {
  locked = document.pointerLockElement === renderer.domElement;
  message.style.display = locked ? 'none' : 'block';
});
document.addEventListener('mousemove', e => {
  if (!locked) return;
  camera.rotation.order = 'YXZ';
  camera.rotation.y -= e.movementX * 0.002;
  camera.rotation.x -= e.movementY * 0.002;
  camera.rotation.x = THREE.MathUtils.clamp(camera.rotation.x, -1.35, 1.35);
});
document.addEventListener('keydown', e => {
  keys.add(e.code);
  if (e.code === 'KeyQ' && !e.repeat) {
    scoped = !scoped;
    camera.fov = scoped ? 24 : 70;
    camera.updateProjectionMatrix();
    scope.style.display = scoped ? 'block' : 'none';
    crosshair.style.display = scoped ? 'none' : 'block';
  }
});
document.addEventListener('keyup', e => keys.delete(e.code));

function shoot() {
  raycaster.setFromCamera(new THREE.Vector2(0, 0), camera);
  const alive = targets.filter(t => t.userData.alive);
  const meshes = [];
  alive.forEach(target => target.traverse(object => {
    if (object.isMesh && object !== target.children[2]) meshes.push(object);
  }));
  const hit = raycaster.intersectObjects(meshes, false)[0];
  if (!hit) return;
  const target = alive.find(item => {
    let found = false;
    item.traverse(object => { if (object === hit.object) found = true; });
    return found;
  });
  if (!target) return;
  target.userData.alive = false;
  target.visible = false;
  score += 100;
  scoreEl.textContent = score;
  const remaining = targets.filter(t => t.userData.alive).length;
  targetsEl.textContent = remaining;
  if (remaining === 0) {
    message.textContent = 'HOÀN THÀNH NHIỆM VỤ · ' + score + ' ĐIỂM';
    message.style.display = 'block';
    document.exitPointerLock?.();
  }
}

function animate() {
  requestAnimationFrame(animate);
  const forward = new THREE.Vector3();
  camera.getWorldDirection(forward);
  forward.y = 0;
  forward.normalize();
  const right = new THREE.Vector3().crossVectors(forward, new THREE.Vector3(0, 1, 0)).normalize();
  const speed = 0.13;
  if (keys.has('KeyW')) camera.position.addScaledVector(forward, speed);
  if (keys.has('KeyS')) camera.position.addScaledVector(forward, -speed);
  if (keys.has('KeyA')) camera.position.addScaledVector(right, speed);
  if (keys.has('KeyD')) camera.position.addScaledVector(right, -speed);
  camera.position.y = 2.1;
  const time = performance.now() * 0.001;
  targets.forEach(target => {
    if (target.userData.alive) target.position.x = target.userData.baseX + Math.sin(time * 0.7 + target.userData.phase) * 0.8;
  });
  renderer.render(scene, camera);
}
animate();

addEventListener('resize', () => {
  camera.aspect = innerWidth / innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(innerWidth, innerHeight);
});
