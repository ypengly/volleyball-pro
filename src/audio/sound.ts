let ctx: AudioContext, out: GainNode;
export function initAudio(volume: number) {
  if (!ctx) { ctx = new AudioContext(); out = ctx.createGain(); out.connect(ctx.destination); }
  ctx.resume(); out.gain.value = volume;
}
function tone(f: number, to: number, d: number, type: OscillatorType = 'sine') {
  const o = ctx.createOscillator(), g = ctx.createGain(), t = ctx.currentTime;
  o.type = type; o.frequency.setValueAtTime(f,t); o.frequency.exponentialRampToValueAtTime(to,t+d);
  g.gain.setValueAtTime(.3,t); g.gain.exponentialRampToValueAtTime(.001,t+d);
  o.connect(g).connect(out); o.start(); o.stop(t+d);
}
export const hit = (hard = false) => tone(hard ? 260 : 170, 50, hard ? .22 : .1, 'triangle');
export const whistle = () => tone(2300, 2100, .35, 'square');
export function roar() {
  const b = ctx.createBuffer(1, ctx.sampleRate*1.6, ctx.sampleRate), a = b.getChannelData(0);
  for (let i = 0; i < a.length; i++) a[i] = (Math.random()*2-1) * Math.sin(Math.PI*i/a.length) * .25;
  const s = ctx.createBufferSource(), f = ctx.createBiquadFilter(); f.type = 'bandpass'; f.frequency.value = 900;
  s.buffer = b; s.connect(f).connect(out); s.start();
}
