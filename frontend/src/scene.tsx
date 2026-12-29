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
varying float group;
void main() {
  vec3 p = particle.xyz / 1000.;
  float co = cos(viewState.x), si = sin(viewState.x);
  float cp = cos(viewState.y), sp = sin(viewState.y);
  vec3 world = vec3(co * p.x - si * p.y, si * p.x + co * p.y, p.z);
  float up = cp * world.z - sp * world.y;
  float depth = max(.25, viewState.z + cp * world.y + sp * world.z);
  float scale = viewState.w / depth;
  gl_Position = vec4(world.x * scale * aspectPan.x + pan.x,
                     up * scale + pan.y, 0., 1.);
  gl_PointSize = clamp(size * 11. / depth, 1., 42.);
  group = particle.w;
}`;
const fragment = `
precision mediump float;
uniform float mode;
uniform vec2 visible;
varying float group;
void main() {
  if (mode > 1.5) { gl_FragColor = vec4(.35,.62,.79,.33); return; }
  if ((group < .5 ? visible.x : visible.y) < .5) discard;
  vec3 first = vec3(1., .57, .23);
  vec3 second = vec3(.22, .76, 1.);
  vec3 tint = mix(first, second, step(.5, group));
  vec2 p = gl_PointCoord * 2. - 1.;
  float r = dot(p,p);
  if (r >= 1.) discard;
  if (mode < .5) {
    float a = exp(-4.5 * r) * (1. - r) * .038;
    gl_FragColor = vec4(tint, a);
  } else {
    float alpha = exp(-2.3 * r) * (1. - r) * .62;
    gl_FragColor = vec4(mix(tint, vec3(1.,.95,.84), .50 * (1. - r)), alpha);
  }
}`;

type Camera = {yaw: number; pitch: number; zoom: number; x: number; y: number};
const initialCamera = (): Camera => ({yaw: .12, pitch: .27, zoom: 1, x: 0, y: 0});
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

function renderer(canvas: HTMLCanvasElement) {
  const gl = canvas.getContext('webgl2', {alpha:true,antialias:true,premultipliedAlpha:false});
  if (!gl) return null;
  const renderer = new WebGLRenderer({canvas, context:gl, alpha:true, antialias:true});
  renderer.setClearColor(0x000000,0);
  const scene = new ThreeScene();
  const camera = new ThreeCamera();
  const points = new BufferGeometry(), bounds = new BufferGeometry();
  const viewState = {value:new Vector4()};
  const aspectPan = {value:new Vector2()};
  const pan = {value:new Vector2()};
  const visible = {value:new Vector2()};
  const makeMaterial = (mode:number) => new RawShaderMaterial({
    vertexShader:vertex, fragmentShader:fragment,
    uniforms:{viewState,aspectPan,pan,visible,size:{value:1},mode:{value:mode}},
    transparent:true, depthTest:false, depthWrite:false, blending:CustomBlending, blendEquation:AddEquation,
    blendSrc:SrcAlphaFactor, blendDst:mode===2?OneMinusSrcAlphaFactor:OneFactor,
    blendSrcAlpha:OneFactor, blendDstAlpha:OneMinusSrcAlphaFactor,
  });
  const glow=makeMaterial(0), core=makeMaterial(1), wires=makeMaterial(2);
  const cloud=new Points(points,glow), sparks=new Points(points,core), outlines=new LineSegments(bounds,wires);
  [cloud,sparks,outlines].forEach((object,index)=>{
    object.frustumCulled=false;
    object.renderOrder=index;
    scene.add(object);
  });
  let previous:Frame|null=null;
  function upload(geometry:BufferGeometry,data:Float32Array) {
    // Three uses position for the draw count. The shader reads the same data as vec4 particle.
    const attribute=geometry.getAttribute('particle');
    if(attribute && attribute.count===data.length/4) {
      (attribute.array as Float32Array).set(data);
      attribute.needsUpdate=true;
    } else {
      if (attribute) geometry.dispose();
      const buffer=new BufferAttribute(new Float32Array(data),4);
      geometry.setAttribute('particle',buffer);
      geometry.setAttribute('position',buffer);
    }
    geometry.setDrawRange(0,data.length/4);
  }
  let width=0,height=0;
  return {
    draw(frame:Frame|null,view:Camera,show:[boolean,boolean],showBoxes:boolean,dpr:number) {
      if (width!==canvas.width||height!==canvas.height) {
        width=canvas.width;
        height=canvas.height;
        renderer.setSize(width,height,false);
      }
      if (!frame) return;
      if(frame!==previous) {
        upload(points,frame.particles);
        upload(bounds,boxLines(frame.boxes));
        previous=frame;
      }
      viewState.value.set(view.yaw,view.pitch,9/view.zoom,2.55);
      aspectPan.value.set(height/width,0);
      pan.value.set(view.x,view.y);
      visible.value.set(+show[0],+show[1]);
      glow.uniforms.size.value=32*dpr;
      core.uniforms.size.value=2.9*dpr;
      outlines.visible=showBoxes&&frame.boxes.length>0;
      renderer.render(scene,camera);
    },
    free() {
      points.dispose(); bounds.dispose();
      glow.dispose(); core.dispose(); wires.dispose();
      renderer.dispose();
    },
  };
}

function fallback(canvas: HTMLCanvasElement) {
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;
  const sprites = ['255,155,67', '78,195,255'].map(color => {
    const stamp = document.createElement('canvas');
    stamp.width = stamp.height = 48;
    const context = stamp.getContext('2d')!;
    const glow = context.createRadialGradient(24,24,0,24,24,24);
    glow.addColorStop(0, 'rgba(' + color + ',.95)');
    glow.addColorStop(.12, 'rgba(' + color + ',.53)');
    glow.addColorStop(.20, 'rgba(' + color + ',.10)');
    glow.addColorStop(.5, 'rgba(' + color + ',.025)');
    glow.addColorStop(1, 'rgba(' + color + ',0)');
    context.fillStyle = glow;
    context.fillRect(0,0,48,48);
    return stamp;
  });
  return {
    draw(frame: Frame | null, view: Camera, show: [boolean,boolean], showBoxes: boolean, dpr: number) {
      const {width:w,height:h} = canvas;
      ctx.clearRect(0,0,w,h);
      if (!frame) return;
      const co = Math.cos(view.yaw), si = Math.sin(view.yaw);
      const cp = Math.cos(view.pitch), sp = Math.sin(view.pitch);
      function project(x: number,y: number,z: number) {
        const side = (co * x - si * y) / 1000, away = (si * x + co * y) / 1000;
        z /= 1000;
        const depth = Math.max(.25, 9 / view.zoom + cp * away + sp * z);
        return [(w * (1 + view.x) + side * 2.55 * h / depth) / 2,
          (h * (1 - view.y) - (cp * z - sp * away) * 2.55 * h / depth) / 2, depth];
      }
      ctx.globalCompositeOperation = 'lighter';
      const data = frame.particles;
      for (let i = 0; i < data.length; i += 4) {
        const halo = data[i+3];
        if (!show[halo]) continue;
        const [x,y,depth] = project(data[i],data[i+1],data[i+2]);
        const size = Math.max(8, Math.min(44, 245 * dpr / depth));
        if (x + size >= 0 && y + size >= 0 && x < w + size && y < h + size) {
          ctx.drawImage(sprites[halo], x-size/2, y-size/2,size,size);
        }
      }
      if (showBoxes) {
        ctx.globalCompositeOperation = 'source-over';
        ctx.strokeStyle = 'rgba(120,185,226,.29)';
        ctx.beginPath();
        const lines = boxLines(frame.boxes);
        for (let i = 0; i < lines.length; i += 8) {
          const a = project(lines[i],lines[i+1],lines[i+2]);
          const b = project(lines[i+4],lines[i+5],lines[i+6]);
          ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]);
        }
        ctx.stroke();
      }
    },
    free() {},
  };
}

export function Scene({frame, show, showBoxes, reset}: {
  frame: Frame | null; show: [boolean,boolean]; showBoxes: boolean; reset: number;
}) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const alternate = useRef<HTMLCanvasElement>(null);
  const camera = useRef(initialCamera());
  const state = useRef({frame, show, showBoxes});
  const draw = useRef(() => {});
  const [message, setMessage] = useState('');
  useEffect(() => {
    const main = canvas.current!, spare = alternate.current!;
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
    draw.current = () => {
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      const width = Math.round(display.clientWidth * dpr), height = Math.round(display.clientHeight * dpr);
      if (!width || !height) return;
      if (width !== display.width || height !== display.height) {
        display.width = width; display.height = height;
      }
      const {frame, show, showBoxes} = state.current;
      backend.draw(frame, camera.current, show, showBoxes, dpr);
    };
    const observer = new ResizeObserver(draw.current);
    observer.observe(display);
    draw.current();
    let pointer: {id:number; x:number; y:number} | null = null;
    const down = (e: PointerEvent) => {
      display.setPointerCapture(e.pointerId);
      pointer = {id:e.pointerId,x:e.clientX,y:e.clientY};
    };
    const move = (e: PointerEvent) => {
      if (pointer?.id !== e.pointerId) return;
      const dx = e.clientX - pointer.x, dy = e.clientY - pointer.y;
      if (e.shiftKey || e.buttons === 2) {
        camera.current.x += dx / display.clientWidth * 2;
        camera.current.y -= dy / display.clientHeight * 2;
      } else {
        camera.current.yaw += dx * .007;
        camera.current.pitch = Math.max(-1.55, Math.min(1.55, camera.current.pitch + dy * .007));
      }
      pointer.x = e.clientX; pointer.y = e.clientY;
      draw.current();
    };
    const up = (e: PointerEvent) => { if (pointer?.id === e.pointerId) pointer = null; };
    const wheel = (e: WheelEvent) => {
      e.preventDefault();
      camera.current.zoom = Math.min(3.5, Math.max(.33, camera.current.zoom * Math.exp(-e.deltaY * .001)));
      draw.current();
    };
    const context = (e: MouseEvent) => e.preventDefault();
    const key = (e: KeyboardEvent) => {
      if (!['ArrowLeft','ArrowRight','ArrowUp','ArrowDown','+','-','0'].includes(e.key)) return;
      e.preventDefault();
      const view = camera.current;
      if (e.key === '0') camera.current = initialCamera();
      if (e.key === 'ArrowLeft') view.yaw -= .1;
      if (e.key === 'ArrowRight') view.yaw += .1;
      if (e.key === 'ArrowUp') view.pitch = Math.max(-1.55, view.pitch - .1);
      if (e.key === 'ArrowDown') view.pitch = Math.min(1.55, view.pitch + .1);
      if (e.key === '+' || e.key === '-') view.zoom = Math.min(3.5, Math.max(.33, view.zoom * (e.key === '+' ? 1.12 : .89)));
      draw.current();
    };
    display.addEventListener('pointerdown',down); display.addEventListener('pointermove',move);
    display.addEventListener('pointerup',up); display.addEventListener('pointercancel',up);
    display.addEventListener('wheel',wheel,{passive:false}); display.addEventListener('contextmenu',context);
    display.addEventListener('keydown',key);
    return () => {
      observer.disconnect(); backend.free();
      display.removeEventListener('pointerdown',down); display.removeEventListener('pointermove',move);
      display.removeEventListener('pointerup',up); display.removeEventListener('pointercancel',up);
      display.removeEventListener('wheel',wheel); display.removeEventListener('contextmenu',context);
      display.removeEventListener('keydown',key);
    };
  }, []);
  useEffect(() => {state.current = {frame,show,showBoxes}; draw.current();}, [frame,show,showBoxes]);
  useEffect(() => {camera.current = initialCamera(); draw.current();}, [reset]);
  return <><canvas ref={canvas} className="scene-canvas" aria-label="Interactive 3D particle distribution" tabIndex={0}/>
    <canvas ref={alternate} className="scene-canvas" aria-label="Interactive 3D particle distribution" tabIndex={0} hidden/>
    {message && <span role="status" className="scene-message">{message}</span>}</>;
}
