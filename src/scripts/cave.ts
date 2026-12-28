/**
 * Plato's cave, told by scrolling: the prisoner looks at the shadows, is freed, turns to
 * the fire and walks out into the light. Everything is a function of one number, the
 * progress `p` from 0 to 1, so it runs backwards too. Without this script, or with
 * reduced motion, the section is a still with its three texts (see Cave.astro).
 */
const root = document.querySelector<HTMLElement>('.cave');
const still = matchMedia('(prefers-reduced-motion: reduce)');

// Too short a window (a phone on its side) cannot hold the text above the scene.
if (root && !still.matches && innerHeight >= 520) {
  const scene = root.querySelector<SVGSVGElement>('.cave-scene')!;
  const rest = scene.getAttribute('viewBox')!;
  const parts = (name: string) => [...scene.querySelectorAll<SVGElement>(`[data-part='${name}']`)];
  const set = (els: SVGElement[], attr: string, value: string) => els.forEach((el) => el.setAttribute(attr, value));
  const [walker, legs, cloak, folds, head, arm] = ['walker', 'leg', 'cloak', 'folds', 'head', 'arm'].map(parts);
  const [chain, shadows, figures, sun, tree] = ['chain', 'shadows', 'figures', 'sun', 'tree'].map(parts);
  const acts = [...root.querySelectorAll<HTMLElement>('.cave-act')];
  const moving = [...walker, ...legs, ...cloak, ...folds, ...head, ...arm, ...chain, ...shadows, ...figures, ...sun, ...tree];
  const initial = moving.map((el) => [el, el.getAttribute('transform'), el.getAttribute('d'), el.getAttribute('opacity')] as const);

  const START = 565; // where the prisoner sits
  const DAY = 1890; // from here on, there is only daylight
  const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
  /** 0 before `a`, 1 after `b`, eased in between. */
  const ease = (a: number, b: number, p: number) => {
    const t = Math.min(1, Math.max(0, (p - a) / (b - a)));
    return t * t * (3 - 2 * t);
  };
  const ground = (x: number) => 760 - 120 * ease(1420, 1838, x);
  /** Blends two poses drawn with the same commands. */
  const pose = (shape: string, a: number[], b: number[], t: number) => {
    let i = 0;
    return shape.replace(/_/g, () => (lerp(a[i], b[i++], t)).toFixed(1));
  };
  const CLOAK = 'M_ _C_ _ _ _ _ _L_ _C_ _ _ _ _ _Z';
  const SIT = [-48, -98, -66, -60, -62, -20, -54, 0, 48, 0, 66, -70, 14, -64, -12, -102];
  const STAND = [-26, -170, -40, -120, -42, -70, -36, -34, 34, -34, 40, -80, 36, -130, 20, -174];
  const ARM = 'M_ _L_ _L_ _';
  const LOW = [2, -150, 14, -116, 36, -100];
  const SHIELD = [4, -156, 42, -148, 34, -206]; // against the glare

  const draw = (p: number) => {
    // The view: at least 620 units wide, so that phones see the wall and the prisoner, and
    // far enough back that the lit wall, 348 units tall, starts below the longest text.
    const ratio = scene.clientWidth / scene.clientHeight;
    const text = (acts[0].offsetTop + acts[0].offsetHeight + 20) / scene.clientHeight;
    const h = Math.max(900, 620 / ratio, 348 / Math.max(0.17, 0.84 - text));
    const w = h * ratio;

    const up = ease(0.2, 0.3, p);
    const facing = lerp(-1, 1, ease(0.32, 0.38, p));
    const end = DAY + w * 0.3;
    const t = Math.min(1, Math.max(0, (p - 0.38) / 0.5));
    const x = lerp(START, end, t);
    const y = ground(x);

    const left = lerp(Math.max(0, x - w * lerp(0.86, 0.45, ease(0.36, 0.5, p))), DAY, ease(0.72, 0.86, p));
    const top = ground(left + w / 2) - h * 0.84;
    scene.setAttribute('viewBox', `${left.toFixed(1)} ${top.toFixed(1)} ${w.toFixed(1)} ${h.toFixed(1)}`);

    const stride = t > 0 && t < 1 ? 1 : 0;
    const step = Math.sin((x - START) / 26);
    const swing = 24 * step * stride * Math.min(1, t * 20, (1 - t) * 20);
    const bob = Math.abs(step) * 4 * stride;
    set(walker, 'transform', `translate(${x.toFixed(1)} ${(y - bob).toFixed(1)}) scale(${facing.toFixed(3)} 1)`);
    legs.forEach((leg, i) => {
      leg.setAttribute('transform', `rotate(${(i % 2 ? -swing : swing).toFixed(1)} 0 -84)`);
    });
    set(cloak, 'd', pose(CLOAK, SIT, STAND, up));
    set(folds, 'opacity', up.toFixed(2));
    set(head, 'transform', `translate(${lerp(-30, 0, up).toFixed(1)} ${lerp(-104, -176, up).toFixed(1)})`);
    set(arm, 'opacity', up > 0.75 ? '1' : '0');
    set(arm, 'd', pose(ARM, LOW, SHIELD, ease(0.79, 0.85, p) - ease(0.93, 0.98, p)));

    // The chain runs from the neck to a stake behind; freed, it drops to the floor.
    const fall = ease(0.17, 0.22, p);
    set(chain, 'd', `M${START + 92} 760L${lerp(START + 34, START - 20, fall).toFixed(1)} ${lerp(660, 757, fall).toFixed(1)}`);

    const drift = p * 420;
    set(shadows, 'transform', `translate(${(-drift).toFixed(1)} 0)`);
    set(figures, 'transform', `translate(${(24 * Math.sin(p * 14)).toFixed(1)} 0)`);
    set(sun, 'transform', `translate(${(DAY + w * (h > w ? 0.5 : 0.76)).toFixed(1)} ${lerp(760, 330, ease(0.8, 0.98, p)).toFixed(1)})`);
    set(tree, 'transform', `translate(${(DAY + w * (h > w ? 0.84 : 0.56)).toFixed(1)} 640)`);

    const act = p < 0.25 ? 0 : p < 0.32 ? -1 : p < 0.61 ? 1 : p < 0.85 ? -1 : 2;
    root.dataset.act = String(act);
    acts.forEach((el, i) => el.toggleAttribute('data-on', i === act));
  };

  let shown = -1;
  let last = 0;
  let frame = 0;
  const target = () => {
    const box = root.getBoundingClientRect();
    return Math.min(1, Math.max(0, -box.top / (box.height - innerHeight)));
  };
  const tick = (now: number) => {
    const dt = Math.min(0.05, Math.max(0, (now - last) / 1000));
    last = now;
    const gap = target() - shown;
    if (Math.abs(gap) > 0.0005) {
      shown += gap * (1 - Math.exp(-dt * 9));
      frame = requestAnimationFrame(tick);
    } else {
      frame = 0;
    }
    draw(shown);
  };
  const wake = () => {
    if (frame) return;
    last = performance.now();
    frame = requestAnimationFrame(tick);
  };

  root.toggleAttribute('data-live', true);
  shown = target();
  draw(shown);
  addEventListener('scroll', wake, { passive: true });
  addEventListener('resize', wake);
  still.addEventListener('change', () => {
    if (!still.matches) return;
    cancelAnimationFrame(frame);
    removeEventListener('scroll', wake);
    removeEventListener('resize', wake);
    root.removeAttribute('data-live');
    root.removeAttribute('data-act');
    scene.setAttribute('viewBox', rest);
    for (const [el, transform, d, opacity] of initial) {
      for (const [name, value] of Object.entries({ transform, d, opacity })) {
        if (value === null) el.removeAttribute(name);
        else el.setAttribute(name, value);
      }
    }
  });
}

export {};
