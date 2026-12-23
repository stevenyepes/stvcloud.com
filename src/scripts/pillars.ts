/**
 * "Lo que aporto": each row draws its bridge from the practice to the ancient idea
 * when it scrolls into view. Without this script the rows are simply complete.
 */
const pillars = document.querySelector<HTMLElement>('.pillars');

if (pillars && 'IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const seen = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        if (!e.isIntersecting) continue;
        e.target.setAttribute('data-seen', '');
        seen.unobserve(e.target);
      }
    },
    { threshold: 0.35 },
  );
  pillars.setAttribute('data-live', '');
  pillars.querySelectorAll('.pillar').forEach((row) => seen.observe(row));
}
