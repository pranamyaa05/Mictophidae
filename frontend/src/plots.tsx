import {useEffect, useRef} from 'react';
import {fmt, type MapData, type Stats} from './model';

export function Trend({history, field, label, unit, color, scale = 1, markerTime, markerLabel}: {
  history: Stats[]; field:keyof Stats; label:string; unit:string; color:string; scale?:number;
  markerTime?: number; markerLabel?: string;
}) {
  const canvas = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const element = canvas.current!;
    function draw() {
      const dpr = Math.min(window.devicePixelRatio || 1,2);
      const w = element.clientWidth, h = element.clientHeight;
      if (!w || !h) return;
      element.width = w*dpr; element.height = h*dpr;
      const ctx = element.getContext('2d')!;
      ctx.scale(dpr,dpr);
      const startX = 5, endX = w-57, top = 9, bottom = h-22;
      const points = history.map(s => s[field] * scale);
      if (!points.length) return;
      const min = Math.min(...points), max = Math.max(...points);
      const range = Math.max(max-min, Math.abs(max)*.01, .00001);
      const lo = min-range*.15, hi = lo+range*1.3;
      const first = history[0].time, last = history.at(-1)!.time;
      const left = first, right = Math.max(first+4, last);
      const position = (i:number) => startX + (history[i].time-left)/(right-left)*(endX-startX);
      const value = (v:number) => bottom - (v-lo)/(hi-lo)*(bottom-top);
      ctx.font = '10px ui-monospace, monospace';
      ctx.fillStyle = '#96adbf';
      ctx.lineWidth = 1;
      ctx.strokeStyle = '#263949';
      for (let tick=0; tick<3; tick++) {
        const y = top+(bottom-top)*tick/2;
        ctx.beginPath(); ctx.moveTo(startX,y); ctx.lineTo(endX,y); ctx.stroke();
        const number = hi - (hi-lo)*tick/2;
        ctx.fillText(Math.abs(number) < .05 && number !== 0 ? number.toExponential(1) : fmt(number,Math.abs(number)>10?0:2), endX+6,y+3);
      }
      ctx.fillText(fmt(first)+' Myr',startX,h-4);
      ctx.textAlign='right'; ctx.fillText(fmt(right)+' Myr',endX,h-4); ctx.textAlign='left';
      const gradient = ctx.createLinearGradient(0,top,0,bottom);
      gradient.addColorStop(0,color+'4a'); gradient.addColorStop(1,color+'03');
      ctx.beginPath();
      points.forEach((point,index) => index ? ctx.lineTo(position(index),value(point)) : ctx.moveTo(position(index),value(point)));
      ctx.lineTo(position(points.length-1),bottom); ctx.lineTo(startX,bottom); ctx.closePath();
      ctx.fillStyle=gradient; ctx.fill();
      ctx.beginPath();
      points.forEach((point,index) => index ? ctx.lineTo(position(index),value(point)) : ctx.moveTo(position(index),value(point)));
      ctx.strokeStyle=color; ctx.lineWidth=1.7; ctx.stroke();
      ctx.beginPath(); ctx.arc(position(points.length-1),value(points.at(-1)!),3,0,Math.PI*2);
      ctx.fillStyle=color; ctx.fill();
      if (markerTime != null && markerTime >= first && markerTime <= last) {
        const mx = startX + (markerTime-left)/(right-left)*(endX-startX);
        ctx.save();
        ctx.strokeStyle = '#ffd866'; ctx.lineWidth = 1.2; ctx.setLineDash([3,3]);
        ctx.beginPath(); ctx.moveTo(mx,top); ctx.lineTo(mx,bottom); ctx.stroke();
        ctx.setLineDash([]);
        ctx.fillStyle = '#ffd866'; ctx.font = '9px Inter, sans-serif';
        ctx.fillText(markerLabel ?? 'Closest approach', Math.min(mx + 4, endX - 64), top + 9);
        ctx.restore();
      }
    }
    const observer = new ResizeObserver(draw);
    observer.observe(element); draw();
    return () => observer.disconnect();
  },[history, field, color, scale, markerTime, markerLabel]);
  const last = history.at(-1)?.[field];
  return <section className="panel trend">
    <div className="trend-top"><h3><span className="dot" style={{background:color}}/>{label}</h3><span>{unit}</span></div>
    <p className="trend-value">{last == null ? '—' : scale === 100 && last !== 0 && Math.abs(last*100) < .001
      ? (last*100).toExponential(2) : fmt(last*scale,field==='drift'?3:0)}</p>
    <canvas ref={canvas} role="img" aria-label={label+' over simulated time'}/>
  </section>;
}

export type ColorMap = 'cyan' | 'viridis' | 'magma' | 'inferno';
const colorMaps: Record<ColorMap, number[][]> = {
  cyan: [[9,18,30],[21,56,87],[34,124,145],[127,201,185],[245,233,170]],
  viridis: [[68,1,84],[59,82,139],[33,145,140],[94,201,98],[253,231,37]],
  magma: [[0,0,4],[81,18,124],[183,55,121],[252,137,97],[252,253,191]],
  inferno: [[0,0,4],[87,16,110],[188,55,84],[249,142,9],[252,255,164]],
};
const residualColors = [[79,154,243],[34,61,108],[17,27,37],[116,71,50],[255,209,149]];
export function HeatMap({data, maxValue, residual=false, colorMap='cyan', showSlice=false}: {
  data:Pick<MapData,'values'|'bins'|'radius'|'time'> | null;
  maxValue?:number; residual?:boolean; colorMap?:ColorMap; showSlice?:boolean;
}) {
  const canvas = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    if (!data) return;
    const n=data.bins, ctx=canvas.current!.getContext('2d')!;
    const pixels=ctx.createImageData(n,n);
    const max=maxValue ?? data.values.reduce((a,b)=>Math.max(a,Math.abs(b)),0);
    const palette = residual ? residualColors : colorMaps[colorMap];
    for(let row=0;row<n;row++) for(let col=0;col<n;col++) {
      const idx=4*(row*n+col);
      const value=data.values[(n-1-row)*n+col];
      const level=residual ? 2 + (max ? value/max*2 : 0) : (max ? Math.log1p(value)/Math.log1p(max)*4 : 0);
      const i=Math.min(3,Math.floor(level)), f=level-i;
      for(let k=0;k<3;k++) pixels.data[idx+k]=palette[i][k]*(1-f)+palette[i+1][k]*f;
      pixels.data[idx+3]=255;
    }
    ctx.putImageData(pixels,0,0);
  },[data,maxValue,residual,colorMap]);
  if (!data) return <div className="heat-empty">Generate a projection from the active simulation.</div>;
  const stops = (residual ? residualColors : colorMaps[colorMap]).map(c=>`rgb(${c.join(',')})`).join(',');
  const midRow = Math.floor(data.bins / 2);
  const slice = showSlice ? data.values.slice(midRow * data.bins, (midRow + 1) * data.bins) : [];
  const sliceMax = slice.length ? Math.max(1e-12, ...slice.map(Math.abs)) : 1;
  return <div className="heat-view"><canvas ref={canvas} width={data.bins} height={data.bins} role="img" aria-label="Projected mass density"/>
    <div className="heat-meta"><span>−{fmt(data.radius)} to +{fmt(data.radius)} kpc</span><span>{fmt(data.time)} Myr · {residual ? 'linear ΔΣ' : 'log(1 + Σ)'}</span></div>
    <div className={'heat-scale '+(residual?'residual':'')} style={{background:`linear-gradient(90deg,${stops})`}}/>
    {showSlice && slice.length > 0 && <svg className="slice-chart" viewBox="0 0 320 68" aria-label="Central density cross-section">
      <line x1={6} x2={314} y1={56} y2={56} stroke="rgba(148,179,214,.2)"/>
      <polyline fill="none" stroke="#38bdf8" strokeWidth="1.6"
        points={slice.map((v,i)=>`${6 + i/(slice.length-1)*308},${56 - (residual ? (v/sliceMax*22 + 22) : Math.log1p(Math.max(0,v))/Math.log1p(sliceMax)*46)}`).join(' ')}/>
      <text x={6} y={66} fill="#8ea4bb" fontSize="8" fontFamily="var(--mono)">−{fmt(data.radius)} kpc</text>
      <text x={160} y={66} textAnchor="middle" fill="#8ea4bb" fontSize="8" fontFamily="var(--mono)">Central cross-section</text>
      <text x={314} y={66} textAnchor="end" fill="#8ea4bb" fontSize="8" fontFamily="var(--mono)">+{fmt(data.radius)} kpc</text>
    </svg>}
  </div>;
}
