<script>
  import { onMount } from 'svelte';

  // A living "ROS graph": drifting nodes joined by edges, with gold messages travelling along them.
  // The pointer acts as one more node that joins the graph. Stays still when reduced motion is on.
  let canvas;

  onMount(() => {
    const ctx = canvas.getContext('2d');
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let w = 0, h = 0, dpr = 1, raf = 0;
    const GOLD = '255,181,74';
    let nodes = [];
    let packets = [];
    const mouse = { x: -999, y: -999, on: false };

    function resize() {
      const r = canvas.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = r.width; h = r.height;
      canvas.width = w * dpr; canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const n = Math.round(Math.min(70, Math.max(26, (w * h) / 16000)));
      nodes = Array.from({ length: n }, () => ({
        x: Math.random() * w, y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.28, vy: (Math.random() - 0.5) * 0.28,
        r: 1.8 + Math.random() * 2.6, big: Math.random() < 0.12
      }));
      packets = [];
    }

    const LINK = () => Math.min(170, Math.max(110, w / 7));

    function frame() {
      ctx.clearRect(0, 0, w, h);
      const L = LINK();
      for (const n of nodes) {
        if (!reduce) {
          n.x += n.vx; n.y += n.vy;
          if (n.x < -10 || n.x > w + 10) n.vx *= -1;
          if (n.y < -10 || n.y > h + 10) n.vy *= -1;
        }
      }
      const pts = mouse.on ? [...nodes, { x: mouse.x, y: mouse.y, r: 4, big: true, m: true }] : nodes;
      const edges = [];
      for (let i = 0; i < pts.length; i++) {
        for (let j = i + 1; j < pts.length; j++) {
          const dx = pts[i].x - pts[j].x, dy = pts[i].y - pts[j].y;
          const d = Math.hypot(dx, dy);
          if (d < L) {
            const a = (1 - d / L) * (pts[i].m || pts[j].m ? 0.9 : 0.38);
            ctx.strokeStyle = `rgba(${GOLD},${a})`;
            ctx.lineWidth = pts[i].m || pts[j].m ? 1.6 : 1;
            ctx.beginPath(); ctx.moveTo(pts[i].x, pts[i].y); ctx.lineTo(pts[j].x, pts[j].y); ctx.stroke();
            edges.push([pts[i], pts[j]]);
          }
        }
      }
      if (!reduce && edges.length && Math.random() < 0.09 && packets.length < 14) {
        const e = edges[Math.floor(Math.random() * edges.length)];
        packets.push({ a: e[0], b: e[1], t: 0, s: 0.008 + Math.random() * 0.012 });
      }
      packets = packets.filter((p) => p.t < 1);
      for (const p of packets) {
        p.t += p.s;
        const x = p.a.x + (p.b.x - p.a.x) * p.t, y = p.a.y + (p.b.y - p.a.y) * p.t;
        ctx.fillStyle = `rgba(255,222,150,${1 - Math.abs(p.t - 0.5) * 0.6})`;
        ctx.shadowColor = `rgba(${GOLD},0.9)`; ctx.shadowBlur = 10;
        ctx.beginPath(); ctx.arc(x, y, 2.6, 0, 6.283); ctx.fill();
        ctx.shadowBlur = 0;
      }
      for (const n of pts) {
        ctx.fillStyle = n.m ? `rgba(255,255,255,0.95)` : `rgba(${GOLD},${n.big ? 0.95 : 0.7})`;
        ctx.beginPath(); ctx.arc(n.x, n.y, n.big ? n.r + 1.5 : n.r, 0, 6.283); ctx.fill();
        if (n.big && !n.m) { ctx.strokeStyle = `rgba(${GOLD},0.35)`; ctx.lineWidth = 1; ctx.beginPath(); ctx.arc(n.x, n.y, n.r + 6, 0, 6.283); ctx.stroke(); }
      }
      if (!reduce) raf = requestAnimationFrame(frame);
    }

    const ro = new ResizeObserver(() => { resize(); if (reduce) frame(); });
    ro.observe(canvas);
    resize();
    frame();
    const host = canvas.parentElement;
    const move = (e) => { const r = canvas.getBoundingClientRect(); mouse.x = e.clientX - r.left; mouse.y = e.clientY - r.top; mouse.on = true; };
    const leave = () => { mouse.on = false; };
    host.addEventListener('pointermove', move);
    host.addEventListener('pointerleave', leave);
    return () => { cancelAnimationFrame(raf); ro.disconnect(); host.removeEventListener('pointermove', move); host.removeEventListener('pointerleave', leave); };
  });
</script>

<canvas bind:this={canvas} aria-hidden="true"></canvas>

<style>
  canvas { position: absolute; inset: 0; width: 100%; height: 100%; display: block; }
</style>
