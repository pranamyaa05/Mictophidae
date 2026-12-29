import {useEffect, useRef, useState} from 'react';
import type {Frame} from './model';
import {
  AddEquation, BufferAttribute, BufferGeometry, Camera as ThreeCamera, CustomBlending,
  LineSegments, OneFactor, OneMinusSrcAlphaFactor, Points, RawShaderMaterial,
  Scene as ThreeScene, SrcAlphaFactor, Vector2, Vector4, WebGLRenderer,
} from 'three';

const vertex = `
attribute vec4 particle;
uniform vec4 viewState;
uniform vec2 aspectPan;
uniform vec2 pan;
uniform float size;
uniform vec3 focusOffset;
varying float group;
varying float depthFade;
void main() {
  vec3 p = (particle.xyz - focusOffset) / 1000.;
  float co = cos(viewState.x), si = sin(viewState.x);
  float cp = cos(viewState.y), sp = sin(viewState.y);
  vec3 world = vec3(co * p.x - si * p.y, si * p.x + co * p.y, p.z);
  float up = cp * world.z - sp * world.y;
  float depth = max(.25, viewState.z + cp * world.y + sp * world.z);
  float scale = viewState.w / depth;
  gl_Position = vec4(world.x * scale * aspectPan.x + pan.x,
                     up * scale + pan.y, 0., 1.);
  gl_PointSize = clamp(size * 11. / depth, 1., 42.);
  depthFade = clamp(9.5 / depth, .45, 1.35);
  group = particle.w;
}`;

const fragment = `
precision mediump float;
uniform float mode;
uniform vec2 visible;
varying float group;
varying float depthFade;
void main() {
  if (mode > 2.5) {
    gl_FragColor = vec4(.98, .85, .42, .95);
    return;
  }
  if (mode > 1.5) {
    gl_FragColor = vec4(.36, .68, .88, .28);
    return;
  }
  if ((group < .5 ? visible.x : visible.y) < .5) discard;
  vec3 haloA = vec3(.18, .77, 1.0);
  vec3 haloB = vec3(.82, .44, 1.0);
  vec3 tint = mix(haloA, haloB, step(.5, group));
  vec2 p = gl_PointCoord * 2. - 1.;
  float r = dot(p, p);
  if (r >= 1.) discard;
  if (mode < .5) {
    float a = exp(-4.6 * r) * (1. - r) * .042 * depthFade;
    gl_FragColor = vec4(tint, a);
  } else {
    float alpha = exp(-2.4 * r) * (1. - r) * .72 * depthFade;
    gl_FragColor = vec4(mix(tint, vec3(.95, .98, 1.), .52 * (1. - r)), alpha);
  }
}`;

export type CameraView = {yaw: number; pitch: number; zoom: number; x: number; y: number};
export type CameraPreset = 'iso' | 'front' | 'top' | 'side';

export const cameraPresets: Record<CameraPreset, CameraView> = {
  iso: {yaw: .14, pitch: .29, zoom: 1, x: 0, y: 0},
  front: {yaw: 0, pitch: 0, zoom: 1, x: 0, y: 0},
  top: {yaw: 0, pitch: 1.52, zoom: 1, x: 0, y: 0},
  side: {yaw: 1.57, pitch: 0, zoom: 1, x: 0, y: 0},
};

export function fitCamera(frame: Frame | null, base: CameraView = cameraPresets.iso): CameraView {
  if (!frame || frame.particles.length < 4) return {...base};
  let maxR = 0;
  const d = frame.particles;
  for (let i = 0; i < d.length; i += 4) {
    const r = Math.hypot(d[i], d[i + 1], d[i + 2]);
    if (r > maxR) maxR = r;
  }
  const zoom = maxR > 100 ? Math.min(3.2, Math.max(.33, 3600 / maxR)) : 1;
  return {...base, zoom, x: 0, y: 0};
}

const edges = [[0,1],[1,3],[3,2],[2,0],[4,5],[5,7],[7,6],[6,4],[0,4],[1,5],[2,6],[3,7]];

function boxLines(boxes: Float32Array) {
  const lines = new Float32Array(boxes.length / 4 * 24 * 4);
  let cursor = 0;
  for (let n = 0; n < boxes.length; n += 4) {
    const a = boxes[n + 3];
    for (const edge of edges) {
      for (const corner of edge) {
        for (let k = 0; k < 3; k++) lines[cursor++] = boxes[n + k] + ((corner & (1 << k)) ? a : -a);
        lines[cursor++] = 0;
      }
    }
  }
  return lines;
}

function projectPoint(
  x: number, y: number, z: number,
  view: CameraView, w: number, h: number,
  focus: [number, number, number],
): [number, number, number] {
  const co = Math.cos(view.yaw), si = Math.sin(view.yaw);
  const cp = Math.cos(view.pitch), sp = Math.sin(view.pitch);
  const px = (x - focus[0]) / 1000, py = (y - focus[1]) / 1000, pz = (z - focus[2]) / 1000;
  const side = co * px - si * py, away = si * px + co * py;
  const depth = Math.max(.25, 9 / view.zoom + cp * away + sp * pz);
  return [
    (w * (1 + view.x) + side * 2.55 * h / depth) / 2,
    (h * (1 - view.y) - (cp * pz - sp * away) * 2.55 * h / depth) / 2,
    depth,
  ];
}

function renderer(canvas: HTMLCanvasElement) {
  const gl = canvas.getContext('webgl2', {alpha: true, antialias: true, premultipliedAlpha: false});
  if (!gl) return null;
  const webgl = new WebGLRenderer({canvas, context: gl, alpha: true, antialias: true});
  webgl.setClearColor(0x000000, 0);
  const scene = new ThreeScene();
  const camera = new ThreeCamera();
  const points = new BufferGeometry(), bounds = new BufferGeometry();
  const viewState = {value: new Vector4()};
  const aspectPan = {value: new Vector2()};
  const pan = {value: new Vector2()};
  const visible = {value: new Vector2()};
  const focusOffset = {value: [0, 0, 0]};
  const makeMaterial = (mode: number) => new RawShaderMaterial({
    vertexShader: vertex, fragmentShader: fragment,
    uniforms: {viewState, aspectPan, pan, visible, focusOffset, size: {value: 1}, mode: {value: mode}},
    transparent: true, depthTest: false, depthWrite: false, blending: CustomBlending, blendEquation: AddEquation,
    blendSrc: SrcAlphaFactor, blendDst: mode === 2 ? OneMinusSrcAlphaFactor : OneFactor,
    blendSrcAlpha: OneFactor, blendDstAlpha: OneMinusSrcAlphaFactor,
  });
  const glow = makeMaterial(0), core = makeMaterial(1), wires = makeMaterial(2);
  const cloud = new Points(points, glow), sparks = new Points(points, core), outlines = new LineSegments(bounds, wires);
  [cloud, sparks, outlines].forEach((object, index) => {
    object.frustumCulled = false;
    object.renderOrder = index;
    scene.add(object);
  });
  let previous: Frame | null = null;
  function upload(geometry: BufferGeometry, data: Float32Array) {
    const attribute = geometry.getAttribute('particle');
    if (attribute && attribute.count === data.length / 4) {
      (attribute.array as Float32Array).set(data);
      attribute.needsUpdate = true;
    } else {
      if (attribute) geometry.dispose();
      const buffer = new BufferAttribute(new Float32Array(data), 4);
      geometry.setAttribute('particle', buffer);
      geometry.setAttribute('position', buffer);
    }
    geometry.setDrawRange(0, data.length / 4);
  }
  let width = 0, height = 0;
  return {
    draw(frame: Frame | null, view: CameraView, show: [boolean, boolean], showBoxes: boolean, dpr: number, focus: [number, number, number]) {
      if (width !== canvas.width || height !== canvas.height) {
        width = canvas.width;
        height = canvas.height;
        webgl.setSize(width, height, false);
      }
      if (!frame) return;
      if (frame !== previous) {
        upload(points, frame.particles);
        upload(bounds, boxLines(frame.boxes));
        previous = frame;
      }
      focusOffset.value = focus;
      viewState.value.set(view.yaw, view.pitch, 9 / view.zoom, 2.55);
      aspectPan.value.set(height / width, 0);
      pan.value.set(view.x, view.y);
      visible.value.set(+show[0], +show[1]);
      glow.uniforms.size.value = 30 * dpr;
      core.uniforms.size.value = 2.75 * dpr;
      outlines.visible = showBoxes && frame.boxes.length > 0;
      webgl.render(scene, camera);
    },
    free() {
      points.dispose(); bounds.dispose();
      glow.dispose(); core.dispose(); wires.dispose();
      webgl.dispose();
    },
  };
}

function fallback(canvas: HTMLCanvasElement) {
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;
  const sprites = ['46,196,255', '209,112,255'].map(color => {
    const stamp = document.createElement('canvas');
    stamp.width = stamp.height = 48;
    const context = stamp.getContext('2d')!;
    const glow = context.createRadialGradient(24, 24, 0, 24, 24, 24);
    glow.addColorStop(0, 'rgba(' + color + ',.92)');
    glow.addColorStop(.14, 'rgba(' + color + ',.48)');
    glow.addColorStop(.24, 'rgba(' + color + ',.09)');
    glow.addColorStop(.52, 'rgba(' + color + ',.02)');
    glow.addColorStop(1, 'rgba(' + color + ',0)');
    context.fillStyle = glow;
    context.fillRect(0, 0, 48, 48);
    return stamp;
  });
  return {
    draw(frame: Frame | null, view: CameraView, show: [boolean, boolean], showBoxes: boolean, dpr: number, focus: [number, number, number]) {
      const {width: w, height: h} = canvas;
      ctx.clearRect(0, 0, w, h);
      if (!frame) return;
      ctx.globalCompositeOperation = 'lighter';
      const data = frame.particles;
      for (let i = 0; i < data.length; i += 4) {
        const halo = data[i + 3];
        if (!show[halo]) continue;
        const [x, y, depth] = projectPoint(data[i], data[i + 1], data[i + 2], view, w, h, focus);
        const size = Math.max(8, Math.min(44, 235 * dpr / depth));
        if (x + size >= 0 && y + size >= 0 && x < w + size && y < h + size) {
          ctx.drawImage(sprites[halo], x - size / 2, y - size / 2, size, size);
        }
      }
      if (showBoxes) {
        ctx.globalCompositeOperation = 'source-over';
        ctx.strokeStyle = 'rgba(92,174,224,.28)';
        ctx.beginPath();
        const lines = boxLines(frame.boxes);
        for (let i = 0; i < lines.length; i += 8) {
          const a = projectPoint(lines[i], lines[i + 1], lines[i + 2], view, w, h, focus);
          const b = projectPoint(lines[i + 4], lines[i + 5], lines[i + 6], view, w, h, focus);
          ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]);
        }
        ctx.stroke();
      }
    },
    free() {},
  };
}

export type TrailPoint = {x: number; y: number; z: number; halo: number};

export function Scene({
  frame, show, showBoxes, showHash = false, hashCellSize = 120, reset, cameraCommand, selectedId, onSelect,
  followSelected = false, trails, onCameraChange, externalCamera,
}: {
  frame: Frame | null;
  show: [boolean, boolean];
  showBoxes: boolean;
  showHash?: boolean;
  hashCellSize?: number;
  reset: number;
  cameraCommand?: {id: number; preset: CameraPreset | 'fit'};
  selectedId?: number | null;
  onSelect?: (id: number | null) => void;
  followSelected?: boolean;
  trails?: Map<number, TrailPoint[]>;
  onCameraChange?: (view: CameraView) => void;
  externalCamera?: {view: CameraView; version: number} | null;
}) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const alternate = useRef<HTMLCanvasElement>(null);
  const overlay = useRef<HTMLCanvasElement>(null);
  const camera = useRef<CameraView>({...cameraPresets.iso});
  const target = useRef<CameraView>({...cameraPresets.iso});
  const raf = useRef(0);
  const state = useRef({frame, show, showBoxes, showHash, hashCellSize, selectedId, followSelected, trails});
  const callbacks = useRef({onSelect, onCameraChange});
  const draw = useRef(() => {});
  const [message, setMessage] = useState('');

  useEffect(() => { callbacks.current = {onSelect, onCameraChange}; }, [onSelect, onCameraChange]);

  useEffect(() => {
    const main = canvas.current!, spare = alternate.current!, over = overlay.current!;
    let display = main;
    let engine;
    try { engine = renderer(main); } catch { engine = null; }
    if (!engine) {
      display = spare;
      main.hidden = true;
      spare.hidden = false;
      engine = fallback(spare);
    }
    const backend = engine;
    if (!backend) { setMessage('This browser could not initialize the particle view.'); return; }

    function getFocus(): [number, number, number] {
      const {frame: f, selectedId: sid, followSelected: follow} = state.current;
      if (follow && sid != null && f && sid * 4 + 2 < f.particles.length) {
        return [f.particles[sid * 4], f.particles[sid * 4 + 1], f.particles[sid * 4 + 2]];
      }
      return [0, 0, 0];
    }

    function drawOverlay(w: number, h: number, dpr: number, focus: [number, number, number]) {
      const ctx = over.getContext('2d');
      if (!ctx) return;
      if (over.width !== w || over.height !== h) { over.width = w; over.height = h; }
      ctx.clearRect(0, 0, w, h);
      const {frame: f, selectedId: sid, trails: tr, show: vis, showHash: hashOn, hashCellSize: cellW} = state.current;
      if (!f) return;
      if (hashOn && cellW > 0) {
        const occupied = new Map<string, [number, number, number, number]>();
        const pdata = f.particles;
        for (let i = 0; i < pdata.length; i += 4) {
          if (!vis[pdata[i + 3]]) continue;
          const ix = Math.floor(pdata[i] / cellW);
          const iy = Math.floor(pdata[i + 1] / cellW);
          const iz = Math.floor(pdata[i + 2] / cellW);
          const k = ix + ',' + iy + ',' + iz;
          const prev = occupied.get(k);
          if (prev) prev[3] += 1;
          else occupied.set(k, [ix, iy, iz, 1]);
        }
        const cellsToDraw = [...occupied.values()].sort((a, b) => b[3] - a[3]).slice(0, 220);
        ctx.lineWidth = Math.max(0.8, 0.9 * dpr);
        ctx.strokeStyle = 'rgba(56,189,248,0.18)';
        ctx.beginPath();
        for (const [ix, iy, iz] of cellsToDraw) {
          const x0 = ix * cellW, y0 = iy * cellW, z0 = iz * cellW;
          const corners = [
            projectPoint(x0, y0, z0, camera.current, w, h, focus),
            projectPoint(x0 + cellW, y0, z0, camera.current, w, h, focus),
            projectPoint(x0 + cellW, y0 + cellW, z0, camera.current, w, h, focus),
            projectPoint(x0, y0 + cellW, z0, camera.current, w, h, focus),
          ];
          ctx.moveTo(corners[0][0], corners[0][1]);
          for (let c = 1; c < 4; c++) ctx.lineTo(corners[c][0], corners[c][1]);
          ctx.lineTo(corners[0][0], corners[0][1]);
        }
        ctx.stroke();
        if (sid != null && sid * 4 + 2 < pdata.length) {
          const hx = Math.floor(pdata[sid * 4] / cellW);
          const hy = Math.floor(pdata[sid * 4 + 1] / cellW);
          const hz = Math.floor(pdata[sid * 4 + 2] / cellW);
          ctx.strokeStyle = 'rgba(209,112,255,0.48)';
          ctx.lineWidth = 1.2 * dpr;
          ctx.beginPath();
          for (let dx = -1; dx <= 1; dx++) for (let dy = -1; dy <= 1; dy++) {
            const x0 = (hx + dx) * cellW, y0 = (hy + dy) * cellW, z0 = hz * cellW;
            const corners = [
              projectPoint(x0, y0, z0, camera.current, w, h, focus),
              projectPoint(x0 + cellW, y0, z0, camera.current, w, h, focus),
              projectPoint(x0 + cellW, y0 + cellW, z0, camera.current, w, h, focus),
              projectPoint(x0, y0 + cellW, z0, camera.current, w, h, focus),
            ];
            ctx.moveTo(corners[0][0], corners[0][1]);
            for (let c = 1; c < 4; c++) ctx.lineTo(corners[c][0], corners[c][1]);
            ctx.lineTo(corners[0][0], corners[0][1]);
          }
          ctx.stroke();
        }
      }
      if (tr && tr.size > 0) {
        ctx.lineWidth = Math.max(1, 1.3 * dpr);
        tr.forEach((pts, pid) => {
          if (pts.length < 2) return;
          const halo = pts[0].halo;
          if (!vis[halo]) return;
          const isSelected = pid === sid;
          ctx.strokeStyle = isSelected
            ? 'rgba(255,216,102,0.92)'
            : halo === 0 ? 'rgba(46,196,255,0.34)' : 'rgba(209,112,255,0.34)';
          ctx.lineWidth = isSelected ? 2.2 * dpr : 1.15 * dpr;
          ctx.beginPath();
          for (let i = 0; i < pts.length; i++) {
            const [px, py] = projectPoint(pts[i].x, pts[i].y, pts[i].z, camera.current, w, h, focus);
            if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
          }
          ctx.stroke();
        });
      }
      if (sid != null && sid * 4 + 3 < f.particles.length) {
        const i = sid * 4;
        if (vis[f.particles[i + 3]]) {
          const [px, py] = projectPoint(f.particles[i], f.particles[i + 1], f.particles[i + 2], camera.current, w, h, focus);
          const r = 9 * dpr;
          ctx.strokeStyle = 'rgba(255,216,102,0.95)';
          ctx.lineWidth = 1.8 * dpr;
          ctx.beginPath(); ctx.arc(px, py, r, 0, Math.PI * 2); ctx.stroke();
          ctx.beginPath(); ctx.arc(px, py, 2.5 * dpr, 0, Math.PI * 2);
          ctx.fillStyle = '#fff5d6'; ctx.fill();
        }
      }
    }

    draw.current = () => {
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      const width = Math.round(display.clientWidth * dpr), height = Math.round(display.clientHeight * dpr);
      if (!width || !height) return;
      if (width !== display.width || height !== display.height) {
        display.width = width; display.height = height;
      }
      const {frame: f, show: vis, showBoxes: boxes} = state.current;
      const focus = getFocus();
      backend.draw(f, camera.current, vis, boxes, dpr, focus);
      drawOverlay(width, height, dpr, focus);
    };

    function animateCamera() {
      cancelAnimationFrame(raf.current);
      const step = () => {
        const c = camera.current, t = target.current;
        const lerp = 0.18;
        let moving = false;
        (['yaw', 'pitch', 'zoom', 'x', 'y'] as (keyof CameraView)[]).forEach(k => {
          const diff = t[k] - c[k];
          if (Math.abs(diff) > 0.001) { c[k] += diff * lerp; moving = true; }
          else c[k] = t[k];
        });
        draw.current();
        if (moving) raf.current = requestAnimationFrame(step);
      };
      raf.current = requestAnimationFrame(step);
    }

    const observer = new ResizeObserver(draw.current);
    observer.observe(display);
    draw.current();

    let pointer: {id: number; x: number; y: number; downX: number; downY: number; moved: boolean} | null = null;
    const down = (e: PointerEvent) => {
      display.setPointerCapture(e.pointerId);
      pointer = {id: e.pointerId, x: e.clientX, y: e.clientY, downX: e.clientX, downY: e.clientY, moved: false};
    };
    const move = (e: PointerEvent) => {
      if (pointer?.id !== e.pointerId) return;
      const dx = e.clientX - pointer.x, dy = e.clientY - pointer.y;
      if (Math.hypot(e.clientX - pointer.downX, e.clientY - pointer.downY) > 4) pointer.moved = true;
      if (e.shiftKey || e.buttons === 2) {
        camera.current.x += dx / display.clientWidth * 2;
        camera.current.y -= dy / display.clientHeight * 2;
      } else {
        camera.current.yaw += dx * .007;
        camera.current.pitch = Math.max(-1.55, Math.min(1.55, camera.current.pitch + dy * .007));
      }
      target.current = {...camera.current};
      pointer.x = e.clientX; pointer.y = e.clientY;
      callbacks.current.onCameraChange?.({...camera.current});
      draw.current();
    };
    const up = (e: PointerEvent) => {
      if (pointer?.id !== e.pointerId) return;
      const wasClick = !pointer.moved && e.button === 0;
      pointer = null;
      if (wasClick && callbacks.current.onSelect && state.current.frame) {
        const rect = display.getBoundingClientRect();
        const dpr = Math.min(2, window.devicePixelRatio || 1);
        const mx = (e.clientX - rect.left) * dpr, my = (e.clientY - rect.top) * dpr;
        const w = display.width, h = display.height;
        const data = state.current.frame.particles;
        const vis = state.current.show;
        const focus = getFocus();
        let bestId: number | null = null, bestDist = 16 * dpr;
        for (let i = 0; i < data.length; i += 4) {
          if (!vis[data[i + 3]]) continue;
          const [px, py] = projectPoint(data[i], data[i + 1], data[i + 2], camera.current, w, h, focus);
          const dist = Math.hypot(px - mx, py - my);
          if (dist < bestDist) { bestDist = dist; bestId = i / 4; }
        }
        callbacks.current.onSelect(bestId);
      }
    };
    const wheel = (e: WheelEvent) => {
      e.preventDefault();
      camera.current.zoom = Math.min(3.5, Math.max(.33, camera.current.zoom * Math.exp(-e.deltaY * .001)));
      target.current = {...camera.current};
      callbacks.current.onCameraChange?.({...camera.current});
      draw.current();
    };
    const context = (e: MouseEvent) => e.preventDefault();
    const key = (e: KeyboardEvent) => {
      if (!['ArrowLeft','ArrowRight','ArrowUp','ArrowDown','+','-','0'].includes(e.key)) return;
      e.preventDefault();
      const view = target.current;
      if (e.key === '0') target.current = {...cameraPresets.iso};
      if (e.key === 'ArrowLeft') view.yaw -= .14;
      if (e.key === 'ArrowRight') view.yaw += .14;
      if (e.key === 'ArrowUp') view.pitch = Math.max(-1.55, view.pitch - .14);
      if (e.key === 'ArrowDown') view.pitch = Math.min(1.55, view.pitch + .14);
      if (e.key === '+' || e.key === '-') view.zoom = Math.min(3.5, Math.max(.33, view.zoom * (e.key === '+' ? 1.15 : .87)));
      callbacks.current.onCameraChange?.({...target.current});
      animateCamera();
    };
    display.addEventListener('pointerdown', down); display.addEventListener('pointermove', move);
    display.addEventListener('pointerup', up); display.addEventListener('pointercancel', up);
    display.addEventListener('wheel', wheel, {passive: false}); display.addEventListener('contextmenu', context);
    display.addEventListener('keydown', key);
    (display as HTMLCanvasElement & {_animate?: () => void})._animate = animateCamera;
    return () => {
      cancelAnimationFrame(raf.current);
      observer.disconnect(); backend.free();
      display.removeEventListener('pointerdown', down); display.removeEventListener('pointermove', move);
      display.removeEventListener('pointerup', up); display.removeEventListener('pointercancel', up);
      display.removeEventListener('wheel', wheel); display.removeEventListener('contextmenu', context);
      display.removeEventListener('keydown', key);
    };
  }, []);

  useEffect(() => {
    state.current = {frame, show, showBoxes, showHash, hashCellSize, selectedId, followSelected, trails};
    draw.current();
  }, [frame, show, showBoxes, showHash, hashCellSize, selectedId, followSelected, trails]);

  useEffect(() => {
    target.current = {...cameraPresets.iso};
    (canvas.current as HTMLCanvasElement & {_animate?: () => void})?._animate?.();
    (alternate.current as HTMLCanvasElement & {_animate?: () => void})?._animate?.();
  }, [reset]);

  useEffect(() => {
    if (!cameraCommand) return;
    target.current = cameraCommand.preset === 'fit'
      ? fitCamera(state.current.frame, camera.current)
      : {...cameraPresets[cameraCommand.preset]};
    callbacks.current.onCameraChange?.({...target.current});
    (canvas.current as HTMLCanvasElement & {_animate?: () => void})?._animate?.();
    (alternate.current as HTMLCanvasElement & {_animate?: () => void})?._animate?.();
  }, [cameraCommand?.id]);

  useEffect(() => {
    if (!externalCamera) return;
    camera.current = {...externalCamera.view};
    target.current = {...externalCamera.view};
    draw.current();
  }, [externalCamera?.version]);

  return <>
    <canvas ref={canvas} className="scene-canvas" aria-label="Interactive 3D particle distribution" tabIndex={0}/>
    <canvas ref={alternate} className="scene-canvas" aria-label="Interactive 3D particle distribution" tabIndex={0} hidden/>
    <canvas ref={overlay} className="scene-overlay" aria-hidden="true"/>
    {message && <span role="status" className="scene-message">{message}</span>}
  </>;
}
