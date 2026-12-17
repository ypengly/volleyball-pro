export type Action = 'spike'|'set'|'bump'|'dive'|'serve'|'jump'|'camera';
export const keys = new Set<string>();
export const pointer = { x: 0, y: 0 };
// Edit this table to remap keys.
const bind: Record<string,Action> = { KeyE:'bump', KeyQ:'dive', KeyF:'serve', Space:'jump', KeyC:'camera', Mouse0:'spike', Mouse2:'set' };
export function listen(onAction: (a: Action) => void) {
  const press = (c: string) => bind[c] && onAction(bind[c]);
  addEventListener('keydown', e => { keys.add(e.code); if (e.code === 'Space') e.preventDefault(); if (!e.repeat) press(e.code); });
  addEventListener('keyup', e => keys.delete(e.code));
  addEventListener('blur', () => keys.clear());
  addEventListener('mousedown', e => { if ((e.target as HTMLElement).tagName === 'CANVAS') press('Mouse'+e.button); });
  addEventListener('contextmenu', e => e.preventDefault());
  addEventListener('mousemove', e => { pointer.x = e.clientX/innerWidth*2-1; pointer.y = 1-e.clientY/innerHeight*2; });
}
