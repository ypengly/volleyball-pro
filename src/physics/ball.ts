import * as THREE from 'three';
export const G = 9.8, NET = 2.43, R = 0.11;
/** Velocity that carries the ball from a to b in t seconds. */
export const arc = (a: THREE.Vector3, b: THREE.Vector3, t: number) =>
  new THREE.Vector3((b.x-a.x)/t, (b.y-a.y+0.5*G*t*t)/t, (b.z-a.z)/t);
/** Like arc, but lengthens flight until the ball clears the net. */
export function overNet(a: THREE.Vector3, b: THREE.Vector3, t: number) {
  for (; t < 3; t += 0.05) {
    const v = arc(a,b,t), n = -a.x / v.x;
    if (a.y + v.y*n - 0.5*G*n*n > NET + 0.2) break;
  }
  return arc(a,b,t);
}
/** Where the ball will be when it drops to height h. */
export function predict(p: THREE.Vector3, v: THREE.Vector3, h = 1) {
  const t = (v.y + Math.sqrt(Math.max(0, v.y*v.y + 2*G*(p.y-h)))) / G;
  return new THREE.Vector3(p.x+v.x*t, h, p.z+v.z*t);
}
