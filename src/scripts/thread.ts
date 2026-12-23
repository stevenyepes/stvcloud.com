/**
 * Ariadne's thread: the timeline is drawn as you scroll, lighting each step it reaches,
 * and stays drawn. Progress is counted in steps, so it survives resizes and opened details.
 * Without this script the thread is simply complete.
 */
const list = document.querySelector<HTMLElement>('.thread');
const still = matchMedia('(prefers-reduced-motion: reduce)');

if (list && !still.matches) {
  const items = [...list.children] as HTMLElement[];
  const end = items.length - 1;
  const column = matchMedia('(max-width: 960px)');
  const DOT = 8; // from the edge of a step to the centre of its dot
  let shown = 0;
  let last = 0;
  let frame = 0;

  /** How far the thread should reach for the current scroll position, in steps. */
  const target = () => {
    const vh = innerHeight;
    if (!column.matches) {
      // One row: runs while the line climbs from the lower edge to the middle of the screen.
      return end * Math.min(1, Math.max(0, (vh * 0.85 - list.getBoundingClientRect().top) / (vh * 0.4)));
    }
    const reading = vh * 0.65;
    const tops = items.map((li) => li.getBoundingClientRect().top + DOT);
    if (reading <= tops[0]) return 0;
    const i = tops.findIndex((top) => top > reading);
    return i < 0 ? end : i - 1 + (reading - tops[i - 1]) / (tops[i] - tops[i - 1]);
  };

  const paint = () => {
    items.forEach((li, i) => {
      li.style.setProperty('--fill', String(Math.min(1, Math.max(0, shown - i))));
      li.toggleAttribute('data-lit', shown > 0 && shown >= i - 0.01);
    });
    const i = Math.min(end - 1, Math.floor(shown));
    const [a, b] = [items[i], items[i + 1]];
    list.style.setProperty('--head-x', `${a.offsetLeft + (b.offsetLeft - a.offsetLeft) * (shown - i) + DOT}px`);
    list.style.setProperty('--head-y', `${a.offsetTop + (b.offsetTop - a.offsetTop) * (shown - i) + DOT + (column.matches ? 4 : 0)}px`);
    list.toggleAttribute('data-moving', shown > 0 && shown < end - 0.02);
  };

  const tick = (now: number) => {
    const dt = Math.min(0.05, Math.max(0, (now - last) / 1000));
    last = now;
    const gap = target() - shown;
    if (gap > 0.002) {
      // Ease towards the scroll position; the cap keeps a jump down the page readable.
      shown += Math.min(gap * (1 - Math.exp(-dt * 7)), dt * 3.2);
      frame = requestAnimationFrame(tick);
    } else {
      if (gap > 0) shown += gap;
      frame = 0;
      if (shown >= end) finish();
    }
    paint();
  };
  const wake = () => {
    if (frame) return;
    last = performance.now();
    frame = requestAnimationFrame(tick);
  };
  const finish = () => {
    removeEventListener('scroll', wake);
    removeEventListener('resize', wake);
  };

  list.toggleAttribute('data-live', true);
  paint();
  addEventListener('scroll', wake, { passive: true });
  addEventListener('resize', wake);
  wake();
  still.addEventListener('change', () => {
    if (!still.matches) return;
    cancelAnimationFrame(frame);
    finish();
    shown = end;
    paint();
  });
}

export {};
