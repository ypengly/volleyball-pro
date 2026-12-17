import * as THREE from 'three';
import { side } from '../gameplay/rules';
export const LEVELS = [
  { speed: 3.6, error: 1.8, miss: .18 }, { speed: 4.4, error: 1.1, miss: .09 },
  { speed: 5.2, error: .6, miss: .04 }, { speed: 6, error: .3, miss: .01 }];
const rand = (a: number) => (Math.random()-.5)*2*a;
/** Target and flight time for a team's 1st, 2nd or 3rd touch. */
export function choose(team: number, touch: number, error: number) {
  const s = side(team);
  if (touch === 1) return { to: new THREE.Vector3(s*2 + rand(error*.5), 2.2, rand(error)), t: 1.3 };
  if (touch === 2) return { to: new THREE.Vector3(s*1.2, 2.9, (Math.random() < .5 ? -3 : 3) + rand(error*.4)), t: 1.1 };
  return { to: new THREE.Vector3(-s*(2+Math.random()*6) + rand(error), 0, rand(3.8) + rand(error)), t: .65 };
}
