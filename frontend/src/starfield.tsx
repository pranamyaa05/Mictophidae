import {useEffect, useRef} from 'react';

type Star = {
  x: number; y: number; r: number; base: number;
  tint: string; spike: boolean; glow: number;
};

type Nebula = {x: number; y: number; r: number; alpha: number};

export function Starfield() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current!;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let w = 0, h = 0, dpr = 1;
    let stars: Star[] = [];
    let nebulae: Nebula[] = [];
    const pointer = {x: -9999, y: -9999, active: false};
    let raf = 0;

    function seed() {
      // Deterministic-feeling PRNG so layout resize stays visually consistent
      let s = 1337;
      const rand = () => { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; };

      const count = Math.min(420, Math.max(180, Math.floor((w * h) / 4800)));
      stars = Array.from({length: count}, (_, i) => {
        const bright = i < 16;
        const tint = i % 5 === 0 ? '160,216,255' : i % 7 === 0 ? '255,228,196' : '235,244,255';
        return {
          x: rand() * w,
          y: rand() * h,
          r: bright ? 1.4 + rand() * 1.1 : 0.45 + rand() * 0.95,
          base: bright ? 0.65 + rand() * 0.3 : 0.18 + rand() * 0.55,
          tint,
          spike: bright && i < 9,
          glow: 0,
        };
      });

      nebulae = [
        {x: 0.18 * w, y: 0.20 * h, r: Math.max(w, h) * 0.16, alpha: 0.19},
        {x: 0.86 * w, y: 0.42 * h, r: Math.max(w, h) * 0.14, alpha: 0.18},
        {x: 0.62 * w, y: 0.62 * h, r: Math.max(w, h) * 0.15, alpha: 0.13},
        {x: 0.28 * w, y: 0.72 * h, r: Math.max(w, h) * 0.12, alpha: 0.08},
        {x: 0.54 * w, y: 0.14 * h, r: Math.max(w, h) * 0.11, alpha: 0.11},
      ];
    }

    function resize() {
      dpr = Math.min(2, window.devicePixelRatio || 1);
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      seed();
      draw();
    }

    function drawSpike(x: number, y: number, len: number, alpha: number) {
      ctx!.save();
      ctx!.strokeStyle = `rgba(210,235,255,${alpha})`;
      ctx!.lineWidth = 0.8;
      for (let a = 0; a < 3; a++) {
        const ang = (a * Math.PI) / 3 + 0.22;
        const dx = Math.cos(ang) * len, dy = Math.sin(ang) * len;
        ctx!.beginPath();
        ctx!.moveTo(x - dx, y - dy);
        ctx!.lineTo(x + dx, y + dy);
        ctx!.stroke();
      }
      ctx!.restore();
    }

    function draw() {
      ctx!.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx!.fillStyle = '#03060c';
      ctx!.fillRect(0, 0, w, h);

      for (const n of nebulae) {
        const g = ctx!.createRadialGradient(n.x, n.y, 0, n.x, n.y, n.r);
        g.addColorStop(0, `rgba(74,163,255,${n.alpha})`);
        g.addColorStop(0.42, `rgba(34,104,205,${n.alpha * 0.45})`);
        g.addColorStop(1, 'rgba(3,6,12,0)');
        ctx!.fillStyle = g;
        ctx!.fillRect(n.x - n.r, n.y - n.r, n.r * 2, n.r * 2);
      }

      let animating = false;
      const hoverRadius = 115;

      for (const st of stars) {
        let target = 0;
        if (pointer.active) {
          const dist = Math.hypot(st.x - pointer.x, st.y - pointer.y);
          if (dist < hoverRadius) target = 1 - dist / hoverRadius;
        }
        st.glow += (target - st.glow) * 0.16;
        if (Math.abs(target - st.glow) > 0.005) animating = true;

        const g = st.glow;
        const alpha = Math.min(1, st.base + g * 0.85);
        const radius = st.r + g * 1.9;

        if (g > 0.04 || st.spike) {
          const haloR = radius * (3.5 + g * 6.5);
          const grad = ctx!.createRadialGradient(st.x, st.y, 0, st.x, st.y, haloR);
          grad.addColorStop(0, `rgba(${st.tint},${Math.min(0.85, 0.25 + g * 0.65)})`);
          grad.addColorStop(0.35, `rgba(88,184,255,${0.1 + g * 0.35})`);
          grad.addColorStop(1, 'rgba(3,6,12,0)');
          ctx!.fillStyle = grad;
          ctx!.beginPath();
          ctx!.arc(st.x, st.y, haloR, 0, Math.PI * 2);
          ctx!.fill();
        }

        if (st.spike || g > 0.38) {
          drawSpike(st.x, st.y, 7 + g * 14, 0.18 + g * 0.52);
        }

        ctx!.fillStyle = `rgba(${st.tint},${alpha})`;
        ctx!.beginPath();
        ctx!.arc(st.x, st.y, radius, 0, Math.PI * 2);
        ctx!.fill();
      }

      if (animating) {
        raf = requestAnimationFrame(draw);
      } else {
        raf = 0;
      }
    }

    function schedule() {
      if (!raf) raf = requestAnimationFrame(draw);
    }

    const onMove = (e: PointerEvent) => {
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      pointer.active = true;
      schedule();
    };
    const onLeave = () => {
      pointer.active = false;
      schedule();
    };

    resize();
    window.addEventListener('resize', resize);
    window.addEventListener('pointermove', onMove, {passive: true});
    window.addEventListener('pointerleave', onLeave);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerleave', onLeave);
    };
  }, []);

  return <canvas ref={canvasRef} className="starfield-canvas" aria-hidden="true"/>;
}
