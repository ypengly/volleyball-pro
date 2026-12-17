import * as THREE from 'three';
import { arc, overNet, predict, G, NET, R } from './physics/ball';
import { Player, Pose } from './players/player';
import { buildArena } from './environments/arena';
import { initAudio, hit, whistle, roar } from './audio/sound';
import { listen, keys, pointer, Action } from './controls/input';
import { Match, SLOTS, side } from './gameplay/rules';
import { LEVELS, choose } from './AI/ai';
import { hud } from './UI/hud';

const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.shadowMap.enabled = true; renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
document.body.prepend(renderer.domElement);
const camera = new THREE.PerspectiveCamera(48, 1, .1, 200);
const resize = () => { renderer.setSize(innerWidth, innerHeight); camera.aspect = innerWidth/innerHeight; camera.updateProjectionMatrix(); };
addEventListener('resize', resize); resize();
const menu = document.getElementById('menu')!;
const el = (id: string) => document.getElementById(id) as HTMLInputElement;

let arena = buildArena(0), match = new Match(), players: Player[] = [], level = LEVELS[1];
let state: 'menu'|'serve'|'rally'|'point' = 'menu', wait = 0, touches = 0, lastTeam = 0, last: Player|null = null;
let me: Player, message = '', want: Action|null = null, wantT = 0, cam = 0, energy = 0, clock = 0;
const ball = new THREE.Mesh(new THREE.SphereGeometry(R*1.4, 20, 16), new THREE.MeshStandardMaterial({ color: 0xffd23f }));
ball.castShadow = true;
const vel = new THREE.Vector3();
const ring = new THREE.Mesh(new THREE.RingGeometry(.4,.52,24).rotateX(-Math.PI/2), new THREE.MeshBasicMaterial({ color: 0x66ffcc }));
const aim = new THREE.Vector3(5,0,0), ray = new THREE.Raycaster(), ground = new THREE.Plane(new THREE.Vector3(0,1,0), 0);

const home = (p: Player) => [side(p.team)*SLOTS[p.slot][0], -side(p.team)*SLOTS[p.slot][1]];
const server = () => players.find(p => p.team === match.serving && p.slot === 0)!;

function start() {
  initAudio(+el('vol').value);
  level = LEVELS[+el('diff').value];
  arena = buildArena((el('venue') as unknown as HTMLSelectElement).selectedIndex);
  match = new Match(); players = [];
  for (let team = 0; team < 2; team++) for (let slot = 0; slot < 6; slot++) {
    const p = new Player(team, team ? 0xe63946 : 0x1d7cf2); p.slot = slot;
    const [x,z] = home(p); p.root.position.set(x,0,z); players.push(p); arena.scene.add(p.root);
  }
  arena.scene.add(ball, ring); menu.hidden = true; (document.activeElement as HTMLElement).blur(); ready();
}
function ready() {
  state = 'serve'; wait = 1.8; touches = 0; last = null; want = null; me = server();
  if (match.serving === 1) me = players.find(p => p.team === 0 && p.slot === 5)!;
  message = match.serving === 0 ? 'Aim with the mouse, press F to serve' : 'Opponent serving';
  whistle();
}
function strike(p: Player, to: THREE.Vector3, t: number, pose: Pose) {
  p.act(pose); vel.copy(pose === 'set' || pose === 'bump' ? arc(ball.position,to,t) : overNet(ball.position,to,t));
  touches = p.team === lastTeam ? touches+1 : 1; lastTeam = p.team; last = p; hit(pose === 'spike');
  if (touches > 3) award(1-p.team, 'Four touches');
}
function serve() {
  const s = server(), err = s.team === 0 ? .4 : level.error;
  const to = s.team === 0 ? aim.clone() : new THREE.Vector3(-3-Math.random()*5, 0, (Math.random()-.5)*7);
  to.x += (Math.random()-.5)*err*2; to.z += (Math.random()-.5)*err*2;
  state = 'rally'; lastTeam = 1-s.team; strike(s, to, 1.35, 'spike'); touches = 0; message = '';
}
function award(team: number, why: string) {
  if (state !== 'rally') return;
  state = 'point'; wait = 2.5; energy = 1; roar(); whistle();
  message = `${why}. Point ${team ? 'Red Falcons' : 'Phnom Waves'}`;
  players.forEach(p => p.act(p.team === team ? 'win' : 'lose', 2));
  if (match.point(team)) players.filter(p => p.team === team).forEach(p => p.slot = (p.slot+5)%6);
  if (match.winner >= 0) { message = match.winner ? 'Red Falcons win the match' : 'Phnom Waves win the match!'; wait = 6; }
}
listen(a => {
  if (state === 'menu') return;
  if (a === 'camera') cam = (cam+1)%3;
  else if (a === 'serve') { if (state === 'serve' && match.serving === 0) serve(); }
  else if (a === 'jump') me.jump();
  else { want = a; wantT = .4; me.act(a, .4); }
});
addEventListener('keydown', e => { if (e.code === 'Escape') { state = 'menu'; menu.hidden = false; } });
el('play').onclick = start;

function rally(dt: number) {
  const prev = ball.position.clone();
  vel.y -= G*dt; ball.position.addScaledVector(vel, dt); ball.rotation.x += vel.z*dt*3; ball.rotation.z -= vel.x*dt*3;
  const b = ball.position;
  if (prev.x*b.x <= 0 && prev.x !== b.x) {
    const to = b.x > 0 ? 1 : 0;
    const blocker = players.find(p => p.team === to && p.y > .25 && Math.abs(p.root.position.x) < 1.2 && Math.abs(p.root.position.z-b.z) < .6);
    if (Math.abs(b.z) > 4.5) return award(1-lastTeam, 'Outside the antenna');
    if (b.y < NET + R) { b.x = prev.x; vel.x *= -.25; vel.z *= .5; hit(); }
    else if (blocker && b.y < 3.25) { b.x = prev.x; vel.set(-vel.x*.4, -1, vel.z*.5); lastTeam = blocker.team; touches = 0; last = null; hit(true); }
    else { touches = 0; lastTeam = 1-to; last = null; }
  }
  if (b.y <= R) {
    const inside = Math.abs(b.x) <= 9+R && Math.abs(b.z) <= 4.5+R;
    return award(inside ? (b.x < 0 ? 1 : 0) : 1-lastTeam, inside ? 'Ball down' : 'Out');
  }
}
function updatePlayers(dt: number) {
  const land = predict(ball.position, vel, 1);
  const team = land.x < 0 ? 0 : 1;
  const dist = (p: Player) => Math.hypot(p.root.position.x-land.x, p.root.position.z-land.z);
  const chaser = state === 'rally' ? players.filter(p => p.team === team && p !== last).sort((a,b) => dist(a)-dist(b))[0] : null;
  if (chaser && team === 0) me = chaser;
  for (const p of players) {
    let [x,z] = home(p), speed = p.team === 1 ? level.speed : 4.8;
    const mine = p === me;
    if (p === chaser) { x = land.x + side(p.team)*.2; z = land.z; }
    if (state === 'serve' && p === server()) { x = side(p.team)*9.8; z = 0; speed = 8; }
    const dx = +keys.has('KeyD') - +keys.has('KeyA'), dz = +keys.has('KeyS') - +keys.has('KeyW');
    if (mine && state === 'rally' && (dx || dz)) {
      const sprint = keys.has('ShiftLeft') && p.stamina > 0;
      p.stamina = Math.max(0, Math.min(1, p.stamina + (sprint ? -.3 : .15)*dt));
      const s = (sprint ? 7 : 4.8) * (p.pose === 'dive' ? 1.4 : 1);
      p.moveTo(p.root.position.x+dx, p.root.position.z+dz, s, dt);
      p.root.position.x = Math.min(-.4, Math.max(-12, p.root.position.x));
    } else if (state !== 'point') { p.moveTo(x, z, speed, dt); p.stamina = Math.min(1, p.stamina + .1*dt); }

    // Front-row opponents jump to block an attack near the net.
    if (p.team === 1 && p !== chaser && lastTeam === 0 && touches === 3 && SLOTS[p.slot][0] < 3 && Math.abs(ball.position.x) < 1.2 && Math.abs(ball.position.z-p.root.position.z) < 1 && Math.random() < .08) p.jump();

    const d = Math.hypot(p.root.position.x-ball.position.x, p.root.position.z-ball.position.z);
    const own = ball.position.x*side(p.team) > 0;
    if (state !== 'rally' || !own || p === last || vel.y > 1) continue;
    const touch = lastTeam === p.team ? touches+1 : 1, h = ball.position.y;
    if (mine) {
      if (want && d < (want === 'dive' ? 2.2 : 1.1) && h < p.y+2.8) {
        if (want === 'spike') { if (h > 1.8) strike(p, aim, p.y > .2 ? .55 : .9, 'spike'); else continue; }
        else { const c = choose(0, want === 'set' ? 2 : 1, .3); strike(p, c.to, c.t, want === 'set' ? 'set' : 'bump'); }
        want = null;
      }
    } else if (p === chaser && d < .9 && h < (touch === 3 ? 3 : 2.4)) {
      if (Math.random() < level.miss) { last = p; continue; }
      const c = choose(p.team, touch, level.error);
      if (touch === 3) p.jump();
      strike(p, c.to, c.t, touch === 3 ? 'spike' : touch === 2 ? 'set' : 'bump');
    }
  }
}
const views = [() => [0,8.5,15, 0,1,0], () => [me.root.position.x-6, 4.5, me.root.position.z, 2,1.5,0], () => [ball.position.x*.6, 5, 11, ball.position.x, 1.5, 0]];
let prevT = 0;
renderer.setAnimationLoop(ms => {
  const dt = Math.min(.033, (ms-prevT)/1000); prevT = ms; clock += dt;
  energy = Math.max(0, energy - dt*.4); arena.cheer(clock, energy);
  if (state === 'menu') { camera.position.set(Math.sin(clock*.15)*16, 7, Math.cos(clock*.15)*16); camera.lookAt(0,1,0); }
  else {
    match.time += dt; if ((wantT -= dt) <= 0) want = null;
    ray.setFromCamera(new THREE.Vector2(pointer.x, pointer.y), camera); ray.ray.intersectPlane(ground, aim);
    aim.x = Math.min(9, Math.max(1, aim.x)); aim.z = Math.min(4.5, Math.max(-4.5, aim.z));
    if (state === 'serve') {
      const s = server(); ball.position.set(s.root.position.x - side(s.team)*.4, 2.3, s.root.position.z);
      if ((wait -= dt) <= 0 && s.team === 1) serve();
    } else if (state === 'rally') rally(dt);
    else if ((wait -= dt) <= 0) { if (match.winner >= 0) { state = 'menu'; menu.hidden = false; } else ready(); }
    updatePlayers(dt); players.forEach(p => p.update(dt));
    ring.position.set(me.root.position.x, .03, me.root.position.z);
    // Camera 0 broadcast (A/D run along the court), 1 player-follow, 2 action.
    const v = views[cam](); camera.position.lerp(new THREE.Vector3(v[0],v[1],v[2]), Math.min(1,dt*4)); camera.lookAt(v[3],v[4],v[5]);
    hud(match, me.slot, me.stamina, message);
  }
  renderer.render(arena.scene, camera);
});
