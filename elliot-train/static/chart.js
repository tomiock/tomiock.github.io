// Hover readout for every .chart: nearest point's step and value.
document.querySelectorAll('.chart').forEach((box) => {
  const svg = box.querySelector('svg'), tip = box.querySelector('.tip'), cross = box.querySelector('.cross'), dot = box.querySelector('.hover-dot');
  const pts = JSON.parse(box.dataset.points), label = box.dataset.label;
  svg.addEventListener('pointermove', (e) => {
    const r = svg.getBoundingClientRect(), x = (e.clientX - r.left) * svg.viewBox.baseVal.width / r.width;
    const p = pts.reduce((a, b) => Math.abs(b[0] - x) < Math.abs(a[0] - x) ? b : a);
    cross.setAttribute('x1', p[0]); cross.setAttribute('x2', p[0]); dot.setAttribute('cx', p[0]); dot.setAttribute('cy', p[1]);
    cross.setAttribute('visibility', 'visible'); dot.setAttribute('visibility', 'visible');
    tip.hidden = false; tip.textContent = `step ${p[2].toLocaleString()} · ${label} ${+p[3].toFixed(4)}` + (p[4] ? ` · job ${p[4]}` : '');
    const px = p[0] * r.width / svg.viewBox.baseVal.width;
    tip.style.left = Math.min(Math.max(px - tip.offsetWidth / 2, 0), r.width - tip.offsetWidth) + 'px';
  });
  svg.addEventListener('pointerleave', () => { tip.hidden = true; cross.setAttribute('visibility', 'hidden'); dot.setAttribute('visibility', 'hidden'); });
});
