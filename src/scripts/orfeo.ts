/** Orfeo's page: strings that ring when touched, and the demo video. */
const still = matchMedia('(prefers-reduced-motion: reduce)');

document.querySelectorAll<HTMLElement>('.strings li').forEach((row) => {
  const string = row.querySelector('path')!;
  let frame = 0;
  row.addEventListener('pointerenter', (event) => {
    if (still.matches) return;
    cancelAnimationFrame(frame);
    const box = row.getBoundingClientRect();
    const x = Math.min(900, Math.max(100, ((event.clientX - box.left) / box.width) * 1000));
    const start = performance.now();
    const ring = (now: number) => {
      const t = (now - start) / 1000;
      const bend = 34 * Math.exp(-3.2 * t) * Math.cos(t * 2 * Math.PI * 9);
      string.setAttribute('d', `M0 20Q${x} ${(20 + (t < 1.6 ? bend : 0)).toFixed(2)} 1000 20`);
      if (t < 1.6) frame = requestAnimationFrame(ring);
    };
    frame = requestAnimationFrame(ring);
  });
});

/* Cloudflare's static assets ignore Range requests, and Safari won't play a video served
   without them. So the whole file is fetched on the first play and played from memory. */
const frame = document.querySelector<HTMLElement>('.demo-frame');
const video = frame?.querySelector('video');
const button = frame?.querySelector('button');
if (frame && video && button) {
  const { src } = video;
  video.removeAttribute('src');
  video.controls = false;
  button.hidden = false;
  button.addEventListener('click', async () => {
    button.disabled = true;
    try {
      const response = await fetch(src);
      if (!response.ok || !response.body) throw new Error(String(response.status));
      const total = Number(response.headers.get('content-length'));
      const chunks: BlobPart[] = [];
      let got = 0;
      const reader = response.body.getReader();
      for (let part = await reader.read(); !part.done; part = await reader.read()) {
        chunks.push(part.value);
        got += part.value.length;
        button.textContent = `${frame.dataset.loading}${total ? ` ${Math.min(100, Math.round((got / total) * 100))} %` : '…'}`;
      }
      video.src = URL.createObjectURL(new Blob(chunks, { type: 'video/mp4' }));
    } catch {
      video.src = src;
    }
    button.hidden = true;
    video.controls = true;
    video.focus();
    // The click may be too long ago for the browser to allow sound; the controls are there.
    video.play().catch(() => {});
  });
}
