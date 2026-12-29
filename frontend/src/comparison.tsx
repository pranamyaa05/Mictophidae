import {useEffect, useRef, useState} from 'react';
import {Scene, type CameraView} from './scene';
import {HeatMap} from './plots';
import {defaults, fmt, getFrame, request, type Config, type Frame, type MapData, type Stats} from './model';

function SeparationCompare({cdm, sidm}: {cdm: Stats[]; sidm: Stats[]}) {
  if (!cdm.length || !sidm.length) return null;
  const w = 640, h = 150, padL = 52, padR = 18, padT = 16, padB = 26;
  const times = cdm.map(s => s.time);
  const minT = times[0], maxT = Math.max(minT + 4, times.at(-1)!);
  const all = [...cdm.map(s => s.separation), ...sidm.map(s => s.separation)];
  const lo = Math.min(...all), hi = Math.max(lo + 10, ...all);
  const x = (t: number) => padL + (t - minT) / (maxT - minT) * (w - padL - padR);
  const y = (v: number) => h - padB - (v - lo) / (hi - lo) * (h - padT - padB);
  const path = (arr: Stats[]) => arr.map(s => `${x(s.time)},${y(s.separation)}`).join(' ');
  return <svg className="compare-chart" viewBox={`0 0 ${w} ${h}`} aria-label="CDM vs SIDM halo separation">
    {[0, .5, 1].map(f => {
      const yy = padT + (h - padT - padB) * f;
      const val = hi - (hi - lo) * f;
      return <g key={f}><line x1={padL} x2={w - padR} y1={yy} y2={yy} stroke="rgba(148,179,214,.14)"/>
        <text x={padL - 6} y={yy + 3} textAnchor="end" fill="#8ea4bb" fontSize="10" fontFamily="var(--mono)">{fmt(val)}</text></g>;
    })}
    <text x={padL} y={h - 6} fill="#8ea4bb" fontSize="10" fontFamily="var(--mono)">{fmt(minT)} Myr</text>
    <text x={w - padR} y={h - 6} textAnchor="end" fill="#8ea4bb" fontSize="10" fontFamily="var(--mono)">{fmt(maxT)} Myr</text>
    <polyline fill="none" stroke="#2ec4ff" strokeWidth="2" points={path(cdm)}/>
    <polyline fill="none" stroke="#d170ff" strokeWidth="2" strokeDasharray="5 3" points={path(sidm)}/>
  </svg>;
}

export function ComparisonLab() {
  const [sigma, setSigma] = useState(1.5);
  const [count, setCount] = useState(2000);
  const [speed, setSpeed] = useState(1000);
  const [impact, setImpact] = useState(0);
  const [cdmId, setCdmId] = useState('');
  const [sidmId, setSidmId] = useState('');
  const [cdmFrame, setCdmFrame] = useState<Frame | null>(null);
  const [sidmFrame, setSidmFrame] = useState<Frame | null>(null);
  const [cdmHist, setCdmHist] = useState<Stats[]>([]);
  const [sidmHist, setSidmHist] = useState<Stats[]>([]);
  const [cdmMap, setCdmMap] = useState<MapData | null>(null);
  const [sidmMap, setSidmMap] = useState<MapData | null>(null);
  const [live, setLive] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [syncCam, setSyncCam] = useState(true);
  const [extCdm, setExtCdm] = useState<{view: CameraView; version: number} | null>(null);
  const [extSidm, setExtSidm] = useState<{view: CameraView; version: number} | null>(null);
  const [resetTick, setResetTick] = useState(0);
  const pending = useRef(false);
  const camVer = useRef(0);
  const idsRef = useRef<[string, string]>(['', '']);

  const closePair = (a: string, b: string) => {
    if (a) void fetch('/api/runs/' + a, {method: 'DELETE'}).catch(() => {});
    if (b) void fetch('/api/runs/' + b, {method: 'DELETE'}).catch(() => {});
  };

  async function initPair() {
    if (pending.current) return;
    pending.current = true; setBusy(true); setLive(false); setError('');
    const base: Config = {...defaults, count, speed, impact, preset: 'collision'};
    let a = '', b = '';
    try {
      const [ra, rb] = await Promise.all([
        request('/api/runs', {method: 'POST', headers: {'Content-Type': 'application/json'}, body: JSON.stringify({...base, sigma: 0})}),
        request('/api/runs', {method: 'POST', headers: {'Content-Type': 'application/json'}, body: JSON.stringify({...base, sigma})}),
      ]);
      a = (await ra.json()).id; b = (await rb.json()).id;
      const [fa, fb] = await Promise.all([getFrame(a, 0, false), getFrame(b, 0, false)]);
      closePair(idsRef.current[0], idsRef.current[1]);
      idsRef.current = [a, b];
      setCdmId(a); setSidmId(b);
      setCdmFrame(fa); setSidmFrame(fb);
      setCdmHist([fa.stats]); setSidmHist([fb.stats]);
      setCdmMap(null); setSidmMap(null);
    } catch (e) {
      closePair(a, b);
      setError((e as Error).message);
    } finally { pending.current = false; setBusy(false); }
  }

  useEffect(() => {
    void initPair();
    return () => closePair(idsRef.current[0], idsRef.current[1]);
  }, []);

  async function stepPair(steps: number) {
    if (pending.current || !cdmId || !sidmId) return;
    pending.current = true; setBusy(true);
    try {
      const [fa, fb] = await Promise.all([getFrame(cdmId, steps, false), getFrame(sidmId, steps, false)]);
      setCdmFrame(fa); setSidmFrame(fb);
      if (steps) {
        setCdmHist(h => [...h.slice(-599), fa.stats]);
        setSidmHist(h => [...h.slice(-599), fb.stats]);
      }
    } catch (e) { setError((e as Error).message); setLive(false); }
    finally { pending.current = false; setBusy(false); }
  }

  useEffect(() => {
    if (!live || busy || !cdmId || !sidmId) return;
    const t = window.setTimeout(() => void stepPair(4), 90);
    return () => clearTimeout(t);
  }, [live, busy, cdmId, sidmId]);

  async function compareMaps() {
    if (!cdmId || !sidmId) return;
    try {
      const [ma, mb] = await Promise.all([
        request(`/api/runs/${cdmId}/density?axis=2&bins=96&radius=4500`).then(r => r.json()),
        request(`/api/runs/${sidmId}/density?axis=2&bins=96&radius=4500`).then(r => r.json()),
      ]);
      setCdmMap(ma); setSidmMap(mb);
    } catch (e) { setError((e as Error).message); }
  }

  const cs = cdmFrame?.stats, ss = sidmFrame?.stats;
  const maxMap = cdmMap && sidmMap ? Math.max(...cdmMap.values, ...sidmMap.values) : undefined;
  const sepDiff = cs && ss ? ss.separation - cs.separation : undefined;

  return <div className="compare-lab">
    <section className="panel compare-controls">
      <div className="compare-bar">
        <label className="field"><span>SIDM σ/m (cm²/g)</span><input type="number" min={.1} max={5} step={.1} value={sigma} onChange={e => setSigma(Number(e.target.value))}/></label>
        <label className="field"><span>Particles</span><input type="number" min={256} max={8000} step={256} value={count} onChange={e => setCount(Number(e.target.value))}/></label>
        <label className="field"><span>Velocity (km/s)</span><input type="number" min={0} max={5000} step={100} value={speed} onChange={e => setSpeed(Number(e.target.value))}/></label>
        <label className="field"><span>Impact (kpc)</span><input type="number" min={0} max={5000} step={50} value={impact} onChange={e => setImpact(Number(e.target.value))}/></label>
        <button className="button primary" disabled={busy} onClick={() => void initPair()}>Apply & reset</button>
      </div>
      <div className="transport">
        <button className="button playback" disabled={!cdmId || !sidmId} onClick={() => setLive(!live)}>{live ? 'Pause' : cs?.step ? 'Resume' : 'Play'}</button>
        <button className="button transport-control" disabled={live || busy || !cdmId} onClick={() => void stepPair(1)}>Single step</button>
        <button className="button transport-control" onClick={() => setSyncCam(s => !s)} aria-pressed={syncCam}>{syncCam ? 'Shared camera' : 'Independent camera'}</button>
        <button className="button transport-control" onClick={() => setResetTick(t => t + 1)}>Reset views</button>
        <button className="button transport-control" disabled={!cdmId || busy} onClick={() => void compareMaps()}>Compare density</button>
        <div className="clock"><span>T</span> {fmt(cs?.time)} <small>Myr</small><b/> <span>STEP</span> {fmt(cs?.step)}</div>
      </div>
    </section>
    {error && <div className="error" role="alert"><span>{error}</span><button onClick={() => setError('')}>×</button></div>}
    <div className="compare-grid">
      <section className="panel view-panel">
        <div className="panel-heading"><h2>CDM</h2><span className="viewport-tag">σ/m = 0</span><span className="compare-metric">{cs ? fmt(cs.separation / 1000, 2) + ' Mpc' : '—'}</span></div>
        <div className="scene-wrap compare-scene">
          <Scene frame={cdmFrame} show={[true, true]} showBoxes={false} reset={resetTick}
            externalCamera={syncCam ? extCdm : null}
            onCameraChange={syncCam ? view => { camVer.current += 1; setExtSidm({view, version: camVer.current}); } : undefined}/>
          <div className="viewport-top"><span className="status-chip">INDEPENDENT RUN</span></div>
        </div>
        <dl className="compare-stats">
          <div><dt>Energy drift</dt><dd>{cs ? fmt(cs.drift * 100, 3) + '%' : '—'}</dd></div>
          <div><dt>Scatter events</dt><dd>{fmt(cs?.scatter)}</dd></div>
          <div><dt>FoF groups</dt><dd>{fmt(cs?.groups)}</dd></div>
        </dl>
      </section>
      <section className="panel view-panel">
        <div className="panel-heading"><h2>SIDM</h2><span className="viewport-tag">σ/m = {sigma} cm²/g</span><span className="compare-metric">{ss ? fmt(ss.separation / 1000, 2) + ' Mpc' : '—'}</span></div>
        <div className="scene-wrap compare-scene">
          <Scene frame={sidmFrame} show={[true, true]} showBoxes={false} reset={resetTick}
            externalCamera={syncCam ? extSidm : null}
            onCameraChange={syncCam ? view => { camVer.current += 1; setExtCdm({view, version: camVer.current}); } : undefined}/>
          <div className="viewport-top"><span className="status-chip">INDEPENDENT RUN</span></div>
        </div>
        <dl className="compare-stats">
          <div><dt>Energy drift</dt><dd>{ss ? fmt(ss.drift * 100, 3) + '%' : '—'}</dd></div>
          <div><dt>Scatter events</dt><dd>{fmt(ss?.scatter)}</dd></div>
          <div><dt>Optical depth</dt><dd>{ss ? fmt(ss.max_particle_optical_depth, 3) : '—'}</dd></div>
        </dl>
      </section>
    </div>
    <section className="panel">
      <div className="panel-heading"><h2>Halo separation comparison</h2>
        <span className="muted" style={{marginLeft: 'auto', font: '11px var(--mono)'}}>
          Δ(SIDM − CDM): {sepDiff == null ? '—' : fmt(sepDiff, 1) + ' kpc'}
        </span>
      </div>
      <div className="workspace-form">
        <div className="history-key"><span style={{color: '#2ec4ff'}}>— CDM (σ/m = 0)</span><span style={{color: '#d170ff'}}>--- SIDM (σ/m = {sigma} cm²/g)</span></div>
        <SeparationCompare cdm={cdmHist} sidm={sidmHist}/>
      </div>
    </section>
    {cdmMap && sidmMap && <div className="projection-pair">
      <section className="panel"><div className="panel-heading"><h2>CDM XY density (M☉/kpc²)</h2></div><HeatMap data={cdmMap} maxValue={maxMap}/></section>
      <section className="panel"><div className="panel-heading"><h2>SIDM XY density (M☉/kpc²)</h2></div><HeatMap data={sidmMap} maxValue={maxMap}/></section>
    </div>}
  </div>;
}
