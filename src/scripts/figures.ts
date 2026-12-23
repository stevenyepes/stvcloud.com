/**
 * The myths, told by their drawings. Each story is a pure function of time that starts
 * and ends on the drawing at rest, so it can be replayed without a visible jump.
 * It plays once when first seen, one card at a time, and again on hover or focus.
 */
interface Story {
  duration: number; // seconds; 5 at most, so nothing moves for long unasked
  draw: (t: number) => void;
}
type Ease = (p: number) => number;

const linear: Ease = (p) => p;
const inOut: Ease = (p) => (p < 0.5 ? 4 * p ** 3 : 1 - (2 - 2 * p) ** 3 / 2);
const out: Ease = (p) => 1 - (1 - p) ** 3;
const flow: Ease = (p) => p ** 2.2;
const spring: Ease = (p) => 1 + 2.7 * (p - 1) ** 3 + 1.7 * (p - 1) ** 2;

/** Progress of a step that runs from `a` to `b` seconds. */
const step = (t: number, a: number, b: number, ease = inOut) => ease(Math.min(1, Math.max(0, (t - a) / (b - a))));
const mix = (a: number, b: number, p: number) => a + (b - a) * p;
/** 0 at both ends of the story, 1 in between. */
const envelope = (t: number, duration: number) => step(t, 0, 0.35) * (1 - step(t, duration - 0.5, duration));

const all = <T extends SVGElement = SVGElement>(svg: SVGElement, sel: string) => [...svg.querySelectorAll<T>(sel)];
const fade = (el: SVGElement, o: number) => (el.style.opacity = String(o));
const scale = (el: SVGElement, s: number) => (el.style.transform = `scale(${s})`);
/** Draws a path with pathLength="1" up to `p`. */
const trace = (el: SVGElement, p: number) => {
  el.style.strokeDasharray = '1 2';
  el.style.strokeDashoffset = String(1 - p);
  el.style.visibility = p > 0.001 ? 'visible' : 'hidden'; // round caps would leave a dot
};
const ripple = (el: SVGElement, p: number, reach: number) => {
  scale(el, mix(1, reach, out(p)));
  fade(el, p > 0 && p < 1 ? (1 - p) * 0.9 : 0);
};

const stories: Record<string, (svg: SVGSVGElement) => Story> = {
  // Tickets run in pairs, each level waits for the one below, and the last step waits for a person.
  wheat(svg) {
    const duration = 5;
    const [base] = all(svg, '.base');
    const [fx] = all(svg, '.fx');
    const [stem] = all(svg, '.stem');
    const branch = all(svg, '.branch');
    const ticket = all(svg, '.ticket');
    const done = all(svg, '.done');
    const ripples = all(svg, '.ripple');
    const [gate] = all(svg, '.gate');
    const [approved] = all(svg, '.approved');
    const [check] = all(svg, '.check');
    const stops = [0, 58 / 264, 108 / 264, 158 / 264, 208 / 264, 1];
    const start = (level: number) => 0.3 + level * 0.58;
    return {
      duration,
      draw(t) {
        const env = envelope(t, duration);
        fade(base, 1 - 0.72 * env);
        fade(fx, env);
        let grown = 0;
        for (let i = 0; i < 5; i++) grown += (stops[i + 1] - stops[i]) * step(t, start(i), start(i) + 0.28);
        trace(stem, grown);
        branch.forEach((el, i) => {
          const at = start(i >> 1) + 0.2 + (i % 2) * 0.07;
          trace(el, step(t, at, at + 0.28, out));
          fade(ticket[i], step(t, at + 0.1, at + 0.25));
          scale(done[i], step(t, at + 0.2, at + 0.5, spring));
        });
        fade(gate, step(t, 2.75, 2.95) * (1 - step(t, 3.95, 4.1)));
        ripples.forEach((el, i) => ripple(el, step(t, 2.85 + i * 0.5, 3.55 + i * 0.5, linear), 2.3));
        scale(approved, step(t, 3.85, 4.2, spring));
        trace(check, step(t, 4, 4.25, out));
      },
    };
  },

  // The thread stops when the task changes and picks up exactly where it was.
  labyrinth(svg) {
    const duration = 5;
    const [base] = all(svg, '.base');
    const [fx] = all(svg, '.fx');
    const [yarn] = all<SVGPathElement>(svg, '.yarn');
    const [detour] = all<SVGPathElement>(svg, '.detour');
    const [runner] = all(svg, '.runner');
    const [other] = all(svg, '.other');
    const [bookmark] = all(svg, '.bookmark');
    const [arrival] = all(svg, '.ripple');
    const length = yarn.getTotalLength();
    const detourLength = detour.getTotalLength();
    const pause = 463 / length; // the corner at 235,150
    const place = (el: SVGElement, path: SVGPathElement, at: number, size: number) => {
      const { x, y } = path.getPointAtLength(at);
      el.style.transform = `translate(${x}px, ${y}px) scale(${size})`;
    };
    return {
      duration,
      draw(t) {
        const env = envelope(t, duration);
        fade(base, 1 - 0.68 * env);
        fade(fx, env);
        const p = pause * step(t, 0.3, 1.9) + (1 - pause) * step(t, 3.15, 4.25);
        const away = step(t, 1.85, 2.1) * (1 - step(t, 2.95, 3.2));
        trace(yarn, p);
        place(runner, yarn, p * length, 1 - away + 0.34 * step(t, 4.1, 4.5, spring)); // grows into the centre star
        place(bookmark, yarn, pause * length, away * (1 + 0.12 * Math.sin((t - 2) * 7)));
        const q = step(t, 2.05, 2.95);
        trace(detour, q);
        fade(detour, 0.8 * (1 - step(t, 2.85, 3.15)));
        place(other, detour, q * detourLength, away);
        ripple(arrival, step(t, 4.15, 4.75, linear), 3);
      },
    };
  },

  // First it shows what will go, then the river takes that and nothing else.
  river(svg) {
    const duration = 5;
    const [base] = all(svg, '.base');
    const [fx] = all(svg, '.fx');
    const streaks = all<SVGPathElement>(svg, '.streak');
    const junk = all(svg, '.junk');
    const marks = all(svg, '.mark');
    const keep = all(svg, '.keep');
    const length = streaks[0].getTotalLength();
    const spots = [[0, 0.27], [1, 0.16], [0, 0.63], [1, 0.52], [2, 0.5]]; // [wave, position along it]
    return {
      duration,
      draw(t) {
        const env = envelope(t, duration);
        fade(base, 1 - 0.5 * env);
        fade(fx, env);
        junk.forEach((el, i) => {
          const [wave, from] = spots[i];
          const leave = 2.35 + (1 - from) * 0.45;
          const p = step(t, leave, leave + 1.3, flow);
          const { x, y } = streaks[0].getPointAtLength(mix(from, 1, p) * length);
          const seen = step(t, 0.2 + i * 0.07, 0.55 + i * 0.07, spring);
          el.style.transform = `translate(${x}px, ${y + wave * 35}px) rotate(${p * 200}deg) scale(${seen * (1 - 0.6 * p)})`;
          fade(el, 1 - step(p, 0.55, 0.95, linear));
          trace(marks[i], step(t, 0.8 + i * 0.22, 1.15 + i * 0.22));
        });
        streaks.forEach((el, i) => {
          el.style.strokeDasharray = '0.22 3';
          el.style.strokeDashoffset = String(0.22 - 1.24 * step(t, 2.35 + i * 0.15, 4.1 + i * 0.15));
        });
        keep.forEach((el, i) => scale(el, 1 + 0.45 * Math.sin(Math.PI * step(t, 3.9 + i * 0.08, 4.4 + i * 0.08, linear))));
      },
    };
  },

  // A voice reaches the strings, they ring, and the windows obey. Twice.
  lyre(svg) {
    const duration = 4.8;
    const [fx] = all(svg, '.fx');
    const [voice] = all(svg, '.voice');
    const strings = all(svg, '.string');
    const ends = [[158, 168], [172, 176], [188, 184], [202, 192]];
    const windows = all(svg, '.window');
    const orders = [0.3, 2.2];
    const layouts = [ // x, y, width, height of each window: loose, side by side, stacked
      [[268, 62, 52, 42], [294, 88, 52, 42]],
      [[264, 56, 40, 78], [310, 56, 40, 78]],
      [[264, 56, 86, 36], [264, 98, 86, 36]],
    ];
    return {
      duration,
      draw(t) {
        fade(fx, envelope(t, duration));
        let d = '';
        for (let x = 8; x <= 112; x += 2) {
          let y = 0;
          for (const at of orders) {
            const centre = mix(-30, 150, step(t, at, at + 1, linear));
            y += 24 * Math.exp(-(((x - centre) / 22) ** 2)) * Math.sin(x * 0.42 - t * 16);
          }
          y *= Math.max(0, Math.sin((Math.PI * (x - 8)) / 104)) ** 0.6; // calm at both ends
          d += `${d ? 'L' : 'M'}${x} ${(100 + y).toFixed(2)}`;
        }
        voice.setAttribute('d', d);
        fade(voice, 1 - step(t, 3.2, 3.6));
        strings.forEach((el, i) => {
          let bend = 0;
          let glow = 0;
          for (const at of orders) {
            const since = t - at - 0.7 - i * 0.08;
            if (since <= 0) continue;
            const decay = Math.exp(-2.8 * since) * (1 - step(t, duration - 0.5, duration));
            bend += 15 * decay * Math.sin(since * 2 * Math.PI * 6);
            glow = Math.max(glow, decay * Math.min(1, since * 12));
          }
          const [x0, x1] = ends[i];
          el.setAttribute('d', `M${x0} 46Q${((x0 + x1) / 2 + bend).toFixed(2)} 103 ${x1} 160`);
          el.style.strokeOpacity = String(0.55 + 0.45 * glow);
        });
        windows.forEach((el, i) => {
          const a = step(t, 1.3 + i * 0.07, 1.85 + i * 0.07, spring);
          const b = step(t, 3.2 + i * 0.07, 3.75 + i * 0.07, spring);
          ['x', 'y', 'width', 'height'].forEach((name, k) => {
            const v = layouts[0][i][k] + (layouts[1][i][k] - layouts[0][i][k]) * a + (layouts[2][i][k] - layouts[1][i][k]) * b;
            el.setAttribute(name, v.toFixed(2));
          });
        });
      },
    };
  },
};

const still = matchMedia('(prefers-reduced-motion: reduce)');

const players = [...document.querySelectorAll<SVGSVGElement>('[data-figure]')].map((svg) => {
  const story = stories[svg.dataset.figure!](svg);
  let frame = 0;
  const player = {
    svg,
    visible: false,
    seen: false,
    playing: false,
    play(onEnd?: () => void) {
      if (player.playing || still.matches) return;
      player.playing = player.seen = true;
      let t = 0;
      let last = performance.now();
      const tick = (now: number) => {
        // A long gap means a hidden tab: resume instead of jumping ahead.
        t += Math.min(0.05, Math.max(0, (now - last) / 1000));
        last = now;
        if (t < story.duration) {
          story.draw(t);
          frame = requestAnimationFrame(tick);
        } else {
          player.rest();
          onEnd?.();
        }
      };
      frame = requestAnimationFrame(tick);
    },
    rest() {
      cancelAnimationFrame(frame);
      story.draw(story.duration);
      player.playing = false;
    },
  };
  return player;
});

// First viewing: one story at a time, in reading order, so they don't compete.
let touring = false;
const tour = () => {
  if (touring || still.matches) return;
  const next = players.find((p) => p.visible && !p.seen);
  if (!next) return;
  touring = true;
  next.play(() => {
    touring = false;
    tour();
  });
};

const observer = new IntersectionObserver(
  (entries) => {
    for (const e of entries) players.find((p) => p.svg === e.target)!.visible = e.isIntersecting;
    tour();
  },
  { threshold: 0.6 },
);
for (const p of players) {
  observer.observe(p.svg);
  const card = p.svg.closest('.god') ?? p.svg;
  card.addEventListener('pointerenter', () => p.play());
  card.addEventListener('focusin', () => p.play());
}
still.addEventListener('change', () => {
  touring = false;
  if (still.matches) players.forEach((p) => p.playing && p.rest());
  else tour();
});

export {};
