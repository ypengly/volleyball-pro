import { Match } from '../gameplay/rules';
const $ = (id: string) => document.getElementById(id)!;
export function hud(m: Match, slot: number, stamina: number, msg: string) {
  const t = `${Math.floor(m.time/60)}:${String(Math.floor(m.time%60)).padStart(2,'0')}`;
  const ball = (i: number) => m.serving === i ? ' 🏐' : '';
  $('score').innerHTML = `🔵 Phnom Waves${ball(0)} &nbsp; ${m.score[0]} : ${m.score[1]} &nbsp; ${ball(1)} Red Falcons 🔴<br><small>Set ${m.sets[0]+m.sets[1]+1}, sets ${m.sets[0]}-${m.sets[1]}, ${t}. Position ${slot+1}, stamina ${Math.round(stamina*100)}%</small>`;
  $('msg').textContent = msg;
}
