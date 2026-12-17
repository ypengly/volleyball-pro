import * as THREE from 'three';
export type Pose = 'idle'|'jump'|'set'|'spike'|'bump'|'dive'|'win'|'lose';
const mat = (c: number) => new THREE.MeshStandardMaterial({ color: c, roughness: .7 });
function limb(len: number, r: number, m: THREE.Material, x: number, y: number) {
  const pivot = new THREE.Group(); pivot.position.set(x,y,0);
  const mesh = new THREE.Mesh(new THREE.CapsuleGeometry(r, len, 4, 8), m);
  mesh.position.y = -len/2; mesh.castShadow = true; pivot.add(mesh); return pivot;
}
export class Player {
  root = new THREE.Group(); body = new THREE.Group();
  arms: THREE.Group[]; legs: THREE.Group[];
  pose: Pose = 'idle'; poseT = 0; vy = 0; y = 0; phase = 0; stamina = 1; slot = 0;
  constructor(public team: number, shirt: number) {
    const skin = mat(0xc98d65), top = mat(shirt), shorts = mat(0x111a2e);
    const torso = new THREE.Mesh(new THREE.CapsuleGeometry(.24,.45,4,10), top); torso.position.y = 1.25;
    const head = new THREE.Mesh(new THREE.SphereGeometry(.16,16,12), skin); head.position.y = 1.82;
    torso.castShadow = head.castShadow = true;
    this.arms = [-.33,.33].map(x => limb(.6,.065,skin,x,1.52));
    this.legs = [-.14,.14].map(x => limb(.82,.095,shorts,x,.92));
    this.body.add(torso, head, ...this.arms, ...this.legs); this.root.add(this.body);
  }
  act(p: Pose, time = .45) { this.pose = p; this.poseT = time; }
  jump() { if (this.y === 0) { this.vy = 4.6; this.act('jump', .8); } }
  moveTo(x: number, z: number, speed: number, dt: number) {
    const p = this.root.position, dx = x-p.x, dz = z-p.z, d = Math.hypot(dx,dz);
    if (d < .08) return;
    const s = Math.min(d, speed*dt); p.x += dx/d*s; p.z += dz/d*s; this.phase += s*4;
  }
  update(dt: number) {
    this.vy -= 9.8*dt; this.y = Math.max(0, this.y + this.vy*dt); if (!this.y) this.vy = 0;
    this.root.position.y = this.y;
    this.root.rotation.y = this.team === 0 ? Math.PI/2 : -Math.PI/2;
    if ((this.poseT -= dt) <= 0) this.pose = 'idle';
    const run = Math.sin(this.phase)*.7, k = Math.min(1, dt*14);
    const arm = { idle: null, jump: -2.6, set: -2.7, spike: -.4, bump: -1.2, dive: -2.9, win: -3, lose: .25 }[this.pose];
    this.arms.forEach((a,i) => {
      const t = this.pose === 'spike' && i === 0 ? -2.8 : arm ?? (i ? run : -run);
      a.rotation.x += (t - a.rotation.x)*k;
    });
    this.legs.forEach((l,i) => l.rotation.x += ((this.y ? .25 : i ? -run : run) - l.rotation.x)*k);
    this.body.rotation.x += ((this.pose === 'dive' ? 1.25 : this.pose === 'lose' ? .25 : 0) - this.body.rotation.x)*k;
  }
}
