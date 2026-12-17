import * as THREE from 'three';
const box = (s: THREE.Scene, w: number, h: number, d: number, c: number, x: number, y: number, z: number) => {
  const m = new THREE.Mesh(new THREE.BoxGeometry(w,h,d), new THREE.MeshStandardMaterial({ color: c }));
  m.position.set(x,y,z); m.receiveShadow = true; s.add(m); return m;
};
export function buildArena(venue: number) {
  const scene = new THREE.Scene();
  const [sky, floor, court] = [[0x081a33,0x1d5f8a,0xd9853b],[0x7fd0ef,0xe6cf98,0xd8b871],[0x243b6b,0x2f7d4f,0x3567b7]][venue];
  scene.background = new THREE.Color(sky);
  scene.add(new THREE.HemisphereLight(0xffffff, 0x334455, 1.3));
  const sun = new THREE.DirectionalLight(0xffffff, 1.8); sun.position.set(5,14,8); sun.castShadow = true;
  Object.assign(sun.shadow.camera, { left:-14, right:14, top:10, bottom:-10 }); scene.add(sun);
  box(scene,40,.1,28,floor,0,-.11,0); box(scene,18,.1,9,court,0,-.05,0);
  for (const z of [-4.5,4.5]) box(scene,18,.02,.06,0xffffff,0,.01,z);
  for (const x of [-9,-3,0,3,9]) box(scene,.06,.02,9,0xffffff,x,.01,0);
  for (let y = 1.45; y < 2.4; y += .15) box(scene,.01,.012,9,0xdddddd,0,y,0);
  for (let z = -4.5; z <= 4.5; z += .3) box(scene,.01,1,.012,0xdddddd,0,1.93,z);
  box(scene,.04,.08,9,0xffffff,0,2.43,0);
  for (const z of [-4.8,4.8]) { box(scene,.12,2.6,.12,0x999999,0,1.3,z); box(scene,.05,.8,.05,0xff3333,0,2.83,z*.94); }
  box(scene,.8,1.5,.8,0x555555,0,.75,-5.7); box(scene,.4,.9,.3,0xffffff,0,1.95,-5.7); // referee stand
  const crowd = new THREE.InstancedMesh(new THREE.CapsuleGeometry(.22,.4), new THREE.MeshStandardMaterial(), 240);
  const o = new THREE.Object3D(), seats: number[][] = [];
  for (let row = 0; row < 5; row++) {
    box(scene,30,.4+row*.5,1,0x26334d,0,(.4+row*.5)/2-.1,-8-row);
    for (let i = 0; i < 48; i++) seats.push([-14+i*.6, .8+row*.5, -8-row]);
  }
  seats.forEach((_,i) => crowd.setColorAt(i, new THREE.Color().setHSL(Math.random(),.6,.55)));
  scene.add(crowd);
  const cheer = (t: number, energy: number) => {
    seats.forEach(([x,y,z],i) => { o.position.set(x, y + Math.abs(Math.sin(t*6+i))*energy*.35, z); o.updateMatrix(); crowd.setMatrixAt(i,o.matrix); });
    crowd.instanceMatrix.needsUpdate = true;
  };
  return { scene, cheer };
}
