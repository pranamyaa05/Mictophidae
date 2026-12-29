import {useEffect, useRef, useState, type FormEvent} from 'react';
import {createRoot} from 'react-dom/client';
import {Scene, type CameraPreset, type TrailPoint} from './scene';
import {HeatMap, Trend, type ColorMap} from './plots';
import {Benchmark} from './benchmark';
import {LensingComparison} from './lensing';
import {Research} from './research';
import {ComparisonLab} from './comparison';
import {EducatorDeck, GuidedLesson, UnderstandPhysics, experiments, findClosestApproach, type Experiment} from './learning';
import {AlgorithmExplorer} from './algorithms';
import {defaults, fmt, getFrame, request, type Config, type Frame, type MapData, type ParticleInfo, type Stats} from './model';
import './style.css';

const nav = [
  ['simulation','Simulation'],
  ['comparison','Comparison Lab'],
  ['algorithms','Algorithms'],
  ['projection','Public data'],
  ['calculator','Calculator'],
  ['validation','Validation'],
  ['research','Research'],
] as const;
type Tab = typeof nav[number][0];
const names: Record<string,string> = {head:'Head-on merger', offset:'Off-centre merger', unequal:'Unequal-mass merger', isolated:'Isolated halo'};
const recipes: Record<string,Partial<Config>> = {head:{}, offset:{impact:850}, unequal:{ratio:.33,impact:400}, isolated:{preset:'isolated'}};

function downloadCSV(history: Stats[]) {
  if(!history.length) return;
  const keys=Object.keys(history[0]) as (keyof Stats)[];
  const csv=[keys.join(','),...history.map(s=>keys.map(key=>s[key]).join(','))].join('\n');
  const href=URL.createObjectURL(new Blob([csv],{type:'text/csv'}));
  const a=document.createElement('a'); a.href=href; a.download='dark-matter-telemetry.csv'; a.click();
  setTimeout(()=>URL.revokeObjectURL(href),1000);
}

function App() {
  const [tab,setTab]=useState<Tab>('simulation');
  const [downloaded,setDownloaded]=useState('');
  const [researchRecord,setResearchRecord]=useState('');
  const [reference,setReference]=useState<MapData|null>(null);
  const [draft,setDraft]=useState<Config>(defaults);
  const [active,setActive]=useState<Config>(defaults);
  const [preset,setPreset]=useState('head');
  const [activePreset,setActivePreset]=useState('head');
  const [id,setId]=useState('');
  const [frame,setFrame]=useState<Frame|null>(null);
  const [history,setHistory]=useState<Stats[]>([]);
  const [live,setLive]=useState(false);
  const [busy,setBusy]=useState(false);
  const [error,setError]=useState('');
  const [speed,setSpeed]=useState(4);
  const [show,setShow]=useState<[boolean,boolean]>([true,true]);
  const [showBoxes,setBoxes]=useState(false);
  const [showHash,setShowHash]=useState(false);
  const [showHeap,setShowHeap]=useState(false);
  const [mode,setMode]=useState<'student'|'educator'>('student');
  const [activeExp,setActiveExp]=useState<Experiment>(experiments[0]);
  const [octreeDepth,setOctreeDepth]=useState(3);
  const [cameraReset,setCameraReset]=useState(0);
  const [cameraCmd,setCameraCmd]=useState<{id:number;preset:CameraPreset|'fit'}|undefined>(undefined);
  const [selectedId,setSelectedId]=useState<number|null>(null);
  const [particleInfo,setParticleInfo]=useState<ParticleInfo|null>(null);
  const [followSelected,setFollowSelected]=useState(false);
  const [showTrails,setShowTrails]=useState(false);
  const [trailLength,setTrailLength]=useState(20);
  const [snapshots,setSnapshots]=useState<Frame[]>([]);
  const [replayIndex,setReplayIndex]=useState<number|null>(null);
  const trailsRef=useRef<Map<number,TrailPoint[]>>(new Map());
  const [trailsVersion,setTrailsVersion]=useState(0);
  const [advanced,setAdvanced]=useState(false);
  const [details,setDetails]=useState(false);
  const [groups,setGroups]=useState<{count:number;mass:number;center:number[]}[]|null>(null);
  const [toolError,setToolError]=useState('');
  const pending=useRef(false);
  const initialized=useRef(false);
  const viewport=useRef<HTMLDivElement>(null);
  const stats=frame?.stats;
  const dirty=JSON.stringify(draft)!==JSON.stringify(active) || preset!==activePreset;

  async function initialize(config:Config,label:string) {
    if(pending.current) return;
    pending.current=true; setBusy(true); setLive(false); setError('');
    let created='';
    try {
      const reply=await request('/api/runs',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(config)});
      created=(await reply.json()).id;
      const initial=await getFrame(created,0,showBoxes);
      setId(created); setActive(config); setActivePreset(label); setFrame(initial);
      setHistory([initial.stats]); setSnapshots([initial]); setReplayIndex(null);
      setSelectedId(null); setParticleInfo(null); setFollowSelected(false);
      trailsRef.current=new Map(); setTrailsVersion(v=>v+1);
      setDownloaded(''); setGroups(null); setShow([true,true]);
      if(id) void fetch('/api/runs/'+id,{method:'DELETE'}).catch(()=>{});
    } catch(e) {
      if(created) void fetch('/api/runs/'+created,{method:'DELETE'}).catch(()=>{});
      setError(String((e as Error).message));
    } finally {pending.current=false; setBusy(false);}
  }
  useEffect(()=>{if(!initialized.current){initialized.current=true;void initialize(defaults,'head');}},[]);

  async function advance(steps:number, boxes=showBoxes, depth=octreeDepth) {
    if(pending.current||!id) return;
    pending.current=true; setBusy(true);
    try {
      const next=await getFrame(id,steps,boxes,depth);
      setFrame(next);
      setReplayIndex(null);
      if(steps) {
        setHistory(current=>[...current.slice(-1499),next.stats]);
        setSnapshots(current=>[...current.slice(-39),next]);
        recordTrails(next,trailLength,selectedId);
        if(selectedId!=null) void fetchParticle(id,selectedId);
      }
    } catch(e) {setError((e as Error).message);setLive(false);}
    finally {pending.current=false;setBusy(false);}
  }
  useEffect(()=>{
    if(!live||!id||busy) return;
    const interval=window.setTimeout(()=>{void advance(speed);},70);
    return ()=>clearTimeout(interval);
  },[live,id,busy,speed,showBoxes,octreeDepth]);

  async function downloadSimulation() {
    if(pending.current||live||!id||!stats?.step) return;
    pending.current=true; setBusy(true); setError('');
    try {
      const response=await request('/api/runs/'+id+'/simulation.json');
      const filename=active.sigma?'simulation-sidm.json':'simulation-cdm.json';
      const href=URL.createObjectURL(await response.blob());
      const link=document.createElement('a');
      link.href=href; link.download=filename; link.click();
      setTimeout(()=>URL.revokeObjectURL(href),1000);
      setDownloaded(filename);
    } catch(e) {setError((e as Error).message);}
    finally {pending.current=false;setBusy(false);}
  }

  function recordTrails(next:Frame, maxLen:number, sid:number|null) {
    const map=trailsRef.current;
    const count=next.particles.length/4;
    const stride=Math.max(1,Math.floor(count/48));
    const ids=new Set<number>();
    for(let i=0;i<count;i+=stride) ids.add(i);
    if(sid!=null && sid<count) ids.add(sid);
    ids.forEach(pid=>{
      const o=pid*4;
      const pt:TrailPoint={x:next.particles[o],y:next.particles[o+1],z:next.particles[o+2],halo:next.particles[o+3]};
      const list=map.get(pid)??[];
      list.push(pt);
      if(list.length>maxLen) list.splice(0,list.length-maxLen);
      map.set(pid,list);
    });
    setTrailsVersion(v=>v+1);
  }
  async function fetchParticle(runId:string, pid:number) {
    try {
      const info=await (await request('/api/runs/'+runId+'/particle/'+pid)).json();
      setParticleInfo(info);
    } catch { setParticleInfo(null); }
  }
  function handleSelectParticle(pid:number|null) {
    setSelectedId(pid);
    if(pid==null) { setParticleInfo(null); setFollowSelected(false); return; }
    if(id) void fetchParticle(id,pid);
    if(frame) recordTrails(frame,trailLength,pid);
  }
  const displayFrame = replayIndex!==null && snapshots[replayIndex] ? snapshots[replayIndex] : frame;
  const activeTrails = showTrails || selectedId!=null ? trailsRef.current : undefined;
  function toggleOctree() {
    const next=!showBoxes; setBoxes(next); if(!live&&!pending.current) void advance(0,next,octreeDepth);
  }
  function changeOctreeDepth(next:number) {
    setOctreeDepth(next); if(showBoxes&&!live&&!pending.current) void advance(0,true,next);
  }
  const setCameraPreset = (preset:CameraPreset|'fit') => setCameraCmd(c=>({id:(c?.id??0)+1,preset}));
  async function loadGroups() {
    try {setToolError('');setGroups(await (await request('/api/runs/'+id+'/groups')).json());}
    catch(e) {setToolError((e as Error).message);}
  }
  const field = (key:keyof Config,label:string,unit:string,step:number,min:number,max:number) => <label className="field">
    <span>{label}</span><div className="input-wrap"><input required type="number" value={typeof draft[key]==='number' ? draft[key] : 0}
    step={step} min={min} max={max} onChange={e=>setDraft({...draft,[key]:e.target.value==='' ? '' : e.target.valueAsNumber})}/>{unit&&<small>{unit}</small>}</div>
  </label>;
  const selectPreset = (next:string) => {
    setPreset(next);
    const matched=experiments.find(e=>e.presetKey===next);
    if(matched) setActiveExp(matched);
    setDraft({...defaults,...recipes[next],count:draft.count,sigma:draft.sigma,seed:draft.seed});
  };
  const selectExperiment = (exp:Experiment) => {
    const cfg={...defaults,...exp.params};
    setActiveExp(exp); setPreset(exp.presetKey); setDraft(cfg);
    void initialize(cfg, exp.presetKey);
  };
  const exportLesson = () => {
    const payload={platform:'Myctophidae',mode,experiment:activeExp,settings:active,stats};
    const href=URL.createObjectURL(new Blob([JSON.stringify(payload,null,2)],{type:'application/json'}));
    const a=document.createElement('a'); a.href=href; a.download=`myctophidae-${activeExp.id}.json`; a.click();
    setTimeout(()=>URL.revokeObjectURL(href),1000);
  };
  const selectTab = (next:Tab) => {setTab(next); if(next!=='simulation') setLive(false);};
  const label=active.sigma ? 'SIDM' : 'CDM';
  return <div className="app-shell">
    <header className="topbar">
      <div className="brand"><strong>myctophidae</strong><small>GALAXY CLUSTER SIMULATOR</small></div>
      <nav aria-label="Workspaces">{nav.map(([key,title])=><button key={key} onClick={()=>selectTab(key)}
        className={tab===key?'active':''} aria-current={tab===key?'page':undefined}>{title}</button>)}</nav>
      <span className="engine-status"><span>C17 ENGINE</span></span>
    </header>

    {tab==='simulation' ? <main className="workspace">
      <div className="page-heading">
        <div>
          <p className="crumb">Myctophidae <span>/</span> {mode==='educator'?'Classroom presentation':'Simulation workbench'}</p>
          <h1>{mode==='educator'?activeExp.title:'Galaxy cluster collision'}</h1>
          <p className="subtitle">{mode==='educator'?activeExp.summary:'Explore real C17 N-body dark matter collisions, inspect particles, and understand the physics.'}</p>
        </div>
        <div className="simulation-export">
          <div className="mode-switch" role="group" aria-label="Workspace mode">
            <button type="button" aria-pressed={mode==='student'} onClick={()=>setMode('student')}>Student</button>
            <button type="button" aria-pressed={mode==='educator'} onClick={()=>setMode('educator')}>Educator</button>
          </div>
          <button className="button primary" onClick={()=>void downloadSimulation()} disabled={!stats?.step||live||busy}>
            Export JSON
          </button>
          {downloaded&&<button className="button" onClick={()=>selectTab('projection')}>Compare</button>}
        </div>
      </div>
      {downloaded&&<p className="export-status muted" role="status">Download started for {downloaded}. Select it on the comparison page.</p>}
      {error&&<div className="error" role="alert"><span>{error}</span>{!id&&<button className="retry" type="button" disabled={busy} onClick={()=>void initialize(active,activePreset)}>Retry connection</button>}<button onClick={()=>setError('')} >Dismiss</button></div>}
      {mode==='student'&&<GuidedLesson history={history} stats={stats} config={active} live={live} onPlay={()=>setLive(!live)}/>}
      <div className={mode==='educator'?'educator-grid':'simulation-grid'}>
        {mode==='student'&&<form className="panel setup" onSubmit={(e:FormEvent)=>{e.preventDefault();if(dirty)void initialize(draft,preset);}}>
          <div className="panel-heading">
            <h2>Run configuration</h2>
            {dirty&&<button className="button primary apply-settings" type="submit" disabled={busy}
              aria-label="Apply settings and reset simulation" title="Apply settings and restart at step zero">Apply</button>}
          </div>
          <div className="setup-body">
            <label className="field field-full"><span>Scenario</span><div className="select-wrap"><select value={preset} onChange={e=>selectPreset(e.target.value)}>
              {Object.entries(names).map(([key,value])=><option key={key} value={key}>{value}</option>)}</select></div></label>
            <fieldset><legend>Dark matter model</legend><div className="segments">
              <button type="button" aria-pressed={!draft.sigma} onClick={()=>setDraft({...draft,sigma:0})}>CDM</button>
              <button type="button" aria-pressed={!!draft.sigma} onClick={()=>setDraft({...draft,sigma:draft.sigma||1,adaptive:false})}>SIDM</button>
            </div></fieldset>
            {!!draft.sigma && field('sigma','Cross-section','cm²/g',.1,.1,5)}
            <div className="parameter-grid">
              {field('count','Particles','',1,128,16000)}
              {field('dt',draft.adaptive?'Maximum Δt':'Time step','Myr',.001,.001,40)}
              {draft.preset==='collision'&&field('speed','Relative velocity','km/s',1,0,50000)}
              {draft.preset==='collision'&&field('impact','Impact parameter','kpc',1,0,1000000)}
            </div>
            <button className="disclosure" type="button" onClick={()=>setAdvanced(!advanced)} aria-expanded={advanced}><span>Advanced settings</span></button>
            {advanced&&<div className="parameter-grid advanced">
              <label className="field field-full"><span>Gravity solver</span><select value={draft.solver} onChange={e=>setDraft({...draft,solver:e.target.value as Config['solver']})}>
                <option value="tree">Barnes–Hut</option><option value="direct">Direct sum</option></select></label>
              <label className="field field-full"><span>Integration schedule</span><select value={draft.adaptive?'adaptive':'fixed'} onChange={e=>setDraft({...draft,adaptive:e.target.value==='adaptive'})}>
                <option value="fixed">Fixed steps</option><option value="adaptive" disabled={!!draft.sigma}>Synchronized adaptive · experimental</option></select></label>
              {draft.adaptive&&field('min_dt','Minimum Δt','Myr',.001,.001,draft.dt)}
              {draft.adaptive&&field('eta','Step tolerance η','',.001,.001,1)}
              {field('primary','Halo mass','10¹² M☉',.001,.001,1e6)}
              {field('scale','Scale radius','kpc',1,1,1e5)}
              {draft.preset==='collision'&&field('ratio','Mass ratio','',.01,.1,1)}
              {draft.preset==='collision'&&field('separation','Separation','kpc',1,0,1e6)}
              {field('softening','Softening','kpc',.001,.001,1e4)}
              {draft.solver==='tree'&&field('theta','Opening angle θ','',.01,0,1.5)}
              {draft.solver==='tree'&&field('leaf','Leaf capacity','',1,1,128)}
              {draft.solver==='tree'&&field('depth','Tree depth limit','',1,1,24)}
              {!!draft.sigma&&field('smoothing','SIDM radius','kpc',.01,.01,1e5)}
              {field('link','FoF link length','kpc',.01,.01,1e5)}
              {field('seed','Random seed','',1,0,2**32-1)}
            </div>}
            <p className="setup-note">Isotropic Plummer initial conditions</p>
          </div>
        </form>}

        <section className="panel view-panel">
          <div className="panel-heading view-heading"><h2>Particle viewport</h2>
            <span className="viewport-tag">3D</span>
            <div className="view-actions">
              <button className="button viewport-control" onClick={toggleOctree} aria-label="Toggle octree boundaries" title="Show Barnes–Hut octree subdivisions" aria-pressed={showBoxes} disabled={active.solver==='direct'||(busy&&!live)}>Octree</button>
              {showBoxes&&active.solver==='tree'&&<select className="octree-depth" aria-label="Octree depth" value={octreeDepth} onChange={e=>changeOctreeDepth(Number(e.target.value))}>
                <option value={1}>L1</option><option value={2}>L2</option><option value={3}>L3</option><option value={4}>L4</option></select>}
              <button className="button viewport-control" onClick={()=>setShowHash(h=>!h)} aria-pressed={showHash} title="Highlight occupied spatial hash cells and selected particle neighbourhood">Spatial hash</button>
              <button className="button viewport-control" onClick={()=>setShowHeap(h=>!h)} aria-pressed={showHeap} title="Show min-heap scheduler state">Min-heap</button>
              <button className="button viewport-control" onClick={()=>setShowTrails(t=>!t)} aria-pressed={showTrails} title="Toggle recorded particle trails">Trails</button>
              {showTrails&&<select className="octree-depth" aria-label="Trail length" value={trailLength} onChange={e=>setTrailLength(Number(e.target.value))}>
                <option value={8}>8</option><option value={20}>20</option><option value={40}>40</option></select>}
              <span className="toolbar-sep"/>
              <button className="button viewport-control" onClick={()=>setCameraPreset('fit')} title="Fit simulation to view">Fit</button>
              <button className="button viewport-control" onClick={()=>setCameraReset(cameraReset+1)} aria-label="Reset camera" title="Reset camera">Reset</button>
              <button className="button viewport-control" onClick={()=>{if(document.fullscreenElement)void document.exitFullscreen();else void viewport.current?.requestFullscreen()?.catch(()=>{});}} aria-label="Toggle fullscreen" title="Fullscreen">Full</button>
            </div>
          </div>
          <div ref={viewport} className="scene-wrap">
            <Scene frame={displayFrame} show={show} showBoxes={showBoxes} showHash={showHash} hashCellSize={active.smoothing}
              reset={cameraReset} cameraCommand={cameraCmd}
              selectedId={selectedId} onSelect={handleSelectParticle} followSelected={followSelected}
              trails={trailsVersion>=0?activeTrails:undefined}/>
            {showHeap&&<div className="heap-overlay" role="status">
              <div className="heap-overlay-head"><strong>Min-heap scheduler</strong>
                <span className={'heap-badge '+(active.adaptive?'active':'idle')}>{active.adaptive?'Adaptive active':'Idle (fixed Δt)'}</span></div>
              <dl>
                <div><dt>Last Δt</dt><dd>{stats?fmt(stats.last_dt,3)+' Myr':'—'}</dd></div>
                <div><dt>Heap builds</dt><dd>{fmt(stats?.heap_builds)}</dd></div>
                <div><dt>Heap peeks</dt><dd>{fmt(stats?.heap_peeks)}</dd></div>
              </dl>
              {!active.adaptive&&<p>Enable experimental synchronized adaptive stepping in Advanced settings to schedule steps with the heap.</p>}
            </div>}
            <div className="viewport-top"><span className="status-chip">{replayIndex!==null?'RECORDED':live?'RUNNING':frame?'PAUSED':error?'OFFLINE':'INITIALIZING'}</span><span>{active.solver==='tree'?'Barnes–Hut':'Direct gravity'} <span className="muted">/</span> {label}</span></div>
            <div className="view-legend">
              <button aria-pressed={show[0]} onClick={()=>setShow([!show[0],show[1]])} className="halo-a">Halo A</button>
              {active.preset!=='isolated'&&<button aria-pressed={show[1]} onClick={()=>setShow([show[0],!show[1]])} className="halo-b">Halo B</button>}
            </div>
            <div className="view-guide">Drag to orbit · Scroll to zoom · Click particle to inspect</div>
          </div>
          {snapshots.length>1&&<div className="history-bar">
            <span className="history-label">{replayIndex!==null?'Recorded snapshot':'Live'}</span>
            <input type="range" min={0} max={snapshots.length-1} value={replayIndex??snapshots.length-1}
              aria-label="Recorded snapshot timeline"
              onChange={e=>{setLive(false);const i=Number(e.target.value);setReplayIndex(i===snapshots.length-1?null:i);}}/>
            <span className="history-time">{fmt(displayFrame?.stats.time)} Myr</span>
            {replayIndex!==null&&<button className="button viewport-control" onClick={()=>setReplayIndex(null)}>Latest</button>}
          </div>}
          <div className="transport">
            <button className="button playback" disabled={!id} onClick={()=>setLive(!live)}>{live?'Pause':stats?.step?'Resume':'Play'}</button>
            <button className="button transport-control" title="Advance one step" aria-label="Advance one step" disabled={!id||live||busy} onClick={()=>void advance(1)}>Single step</button>
            <button className="button transport-control" title="Reset run" aria-label="Reset run" disabled={!id||busy} onClick={()=>void initialize(active,activePreset)}>Reset run</button>
            <span className="transport-divider"/>
            <label className="rate"><span className="sr-only">Playback speed</span><select value={speed} onChange={e=>setSpeed(Number(e.target.value))}>
              <option value="1">¼×</option><option value="2">½×</option><option value="4">1×</option><option value="8">2×</option><option value="12">3×</option></select></label>
            <div className="clock"><span>T</span> {fmt(stats?.time)} <small>Myr</small><b/> <span>STEP</span> {fmt(stats?.step)}</div>
          </div>
        </section>

        {mode==='student'&&<aside className="diagnostic-stack">
          <section className="panel telemetry">
            <div className="panel-heading"><h2>Run telemetry</h2></div>
            <div className="telemetry-main"><span>HALO SEPARATION</span><strong>{active.preset==='isolated'?'—':fmt(stats?.separation === undefined ? undefined : stats.separation/1000,2)} <small>Mpc</small></strong></div>
            <dl><div><dt>Total particles</dt><dd>{frame?fmt(active.count):'—'}</dd></div>
              <div><dt>Energy drift</dt><dd className="value-accent">{stats?fmt(stats.drift*100,3)+'%':'—'}</dd></div>
              <div><dt>FoF groups</dt><dd>{fmt(stats?.groups)}</dd></div>
              <div><dt>Scattering events</dt><dd>{fmt(stats?.scatter)}</dd></div></dl>
            {stats&&stats.max_particle_optical_depth>.1&&<p className="caution" title="A smaller time step reduces accumulated scattering probability.">High SIDM optical depth ({fmt(stats.max_particle_optical_depth,2)}). Reduce Δt.</p>}
          </section>
          {particleInfo&&<section className="panel particle-inspector">
            <div className="panel-heading"><h2>Particle #{particleInfo.id}</h2>
              <button className="button viewport-control" style={{marginLeft:'auto'}} onClick={()=>handleSelectParticle(null)}>Clear</button></div>
            <dl>
              <div><dt>Origin halo</dt><dd>{particleInfo.halo_id===0?'Halo A':'Halo B'}</dd></div>
              <div><dt>Mass</dt><dd>{particleInfo.mass_msun.toExponential(2)} M☉</dd></div>
              <div><dt>Position (kpc)</dt><dd>{particleInfo.position_kpc.map(v=>fmt(v,1)).join(', ')}</dd></div>
              <div><dt>Velocity (km/s)</dt><dd>{particleInfo.velocity_km_s.map(v=>fmt(v,0)).join(', ')}</dd></div>
              <div><dt>Accel (kpc/Myr²)</dt><dd>{particleInfo.acceleration_kpc_myr2.map(v=>v.toExponential(1)).join(', ')}</dd></div>
              <div><dt>Timestamp</dt><dd>{fmt(particleInfo.time_myr)} Myr</dd></div>
            </dl>
            <div className="inspector-actions">
              <button className="button viewport-control" aria-pressed={followSelected} onClick={()=>setFollowSelected(f=>!f)}>
                {followSelected?'Following':'Follow particle'}
              </button>
            </div>
          </section>}
          <section className="panel structures">
            <div className="panel-heading"><h2>C data structures</h2></div>
            <dl><div><dt>Octree nodes</dt><dd>{fmt(stats?.nodes)}</dd></div>
              <div><dt>Hash cells</dt><dd>{fmt(stats?.cells)}</dd></div>
              <div><dt>Largest FoF group</dt><dd>{fmt(stats?.largest)}</dd></div>
              <div><dt>Min-heap</dt><dd title={active.adaptive?"Heap schedules each synchronization step":"Fixed-step integration active"}>{active.adaptive?"Active":"Idle"}</dd></div></dl>
            <button className="disclosure inspect" onClick={()=>{setDetails(!details);if(!details&&id)void loadGroups();}} aria-expanded={details}><span>{details?'Hide diagnostics':'Inspect diagnostics'}</span></button>
          </section>
        </aside>}
      </div>
      {mode==='educator'
        ? <EducatorDeck experiment={activeExp} onSelectExperiment={selectExperiment} onExport={exportLesson}/>
        : <UnderstandPhysics experiment={activeExp} stats={stats} onSelectExperiment={selectExperiment}/>}
      {mode==='student'&&<AlgorithmExplorer stats={stats} config={active} title="DATA STRUCTURES USED"/>}
      {details&&mode==='student'&&<section className="panel deep-diagnostics"><div className="panel-heading"><h2>Engine diagnostics</h2></div>
        <div className="deep-grid">{([['Depth','depth'],['Aggregates accepted','accepted'],['Nodes opened','opened'],['Stack pushes','pushes'],['Stack pops','pops'],['Force evaluations','interactions'],['Hash collisions','collisions'],['Candidates examined','candidates'],['Tree build (ms)','tree_ms'],['Force walk (ms)','force_ms'],['Last Δt (Myr)','last_dt'],['Heap builds','heap_builds'],['Heap peeks','heap_peeks']] as [string,keyof Stats][]).map(([text,key])=>
        <div key={key}><span>{text}</span><strong>{fmt(stats?.[key],key.endsWith('_ms')||key==='last_dt'?2:0)}</strong></div>)}</div>
        <div className="groups"><button className="button" disabled={!id} onClick={()=>void loadGroups()}>Refresh FoF groups</button>
        {toolError&&<p role="alert">{toolError}</p>}
        {groups&&<div className="group-table"><table><caption>Largest geometric components at last refresh</caption><thead><tr><th>Particles</th><th>Mass (M☉)</th><th>Centre (kpc)</th></tr></thead>
          <tbody>{groups.slice(0,8).map((g,i)=><tr key={i}><td>{fmt(g.count)}</td><td>{g.mass.toExponential(3)}</td><td>{g.center.map(x=>fmt(x,1)).join(' / ')}</td></tr>)}</tbody></table></div>}</div>
      </section>}
      <div className="chart-heading"><div><h2>Evolution</h2></div><span>{names[activePreset]} <b>·</b> Seed {active.seed}</span></div>
      <div className="chart-grid">
        <Trend history={history} field="separation" label="Halo separation" unit="kpc" color="#2ec4ff"
          markerTime={active.preset==='collision'?findClosestApproach(history)?.time:undefined} markerLabel="Closest approach"/>
        <Trend history={history} field="drift" label="Energy conservation" unit="% drift" color="#c084fc" scale={100}/>
        <Trend history={history} field="scatter" label="Scattering events" unit="cumulative" color="#38bdf8"/>
      </div>
      <details><summary>Inspect simulation snapshots</summary>
        <Projection id={id} reference={reference} setReference={setReference}/>
      </details>
      <footer><span>Plummer halos · {active.adaptive?'Experimental synchronized steps':'Fixed-step leapfrog'} · Physical units</span>{id&&<div className="footer-downloads">
        <button className="button" onClick={()=>downloadCSV(history)} disabled={!history.length}>Export telemetry CSV</button>
        <a href={'/api/runs/'+id+'/snapshot.h5'}>Download HDF5 snapshot</a>
      </div>}</footer>
    </main> : <main className="workspace secondary">
      {tab==='comparison'&&<>
        <Heading section="COMPARISON LAB" title="CDM vs SIDM" text="Two independent C17 simulation engines with identical initial conditions and synchronized playback."/>
        <ComparisonLab/>
      </>}
      {tab==='algorithms'&&<>
        <Heading section="ALGORITHM EXPLORER" title="Data structures in the C17 engine" text="Inspect Barnes–Hut, spatial hashing, Union-Find, and min-heap scheduling with live counters from your active simulation."/>
        <AlgorithmExplorer stats={stats} config={active}/>
      </>}
      {tab==='projection'&&<>
        <Heading section="COMPARISON" title="Compare simulation with public data" text="Match your saved C simulation snapshots against a published lensing map."/>
        <LensingComparison onRecord={setResearchRecord}/>
      </>}
      {tab==='calculator'&&<Calculator/>}
      {tab==='validation'&&<Validation/>}
      {tab==='research'&&<><Heading section="RESEARCH" title="Research evidence" text="Trace model comparisons back to measured results and original research."/><Research recordId={researchRecord}/></>}
    </main>}
  </div>;
}

function Heading({section,title,text}:{section:string;title:string;text:string}) {
  return <div className="page-heading"><div><p className="crumb">WORKBENCH <span>/</span> {section}</p><h1>{title}</h1><p className="subtitle">{text}</p></div></div>;
}
function Projection({id,reference,setReference}:{id:string;reference:MapData|null;setReference:(frame:MapData|null)=>void}) {
  const [axis,setAxis]=useState(reference?.axis??2);
  const [radius,setRadius]=useState(reference?.radius??4500);
  const [colorMap,setColorMap]=useState<ColorMap>('cyan');
  const [showSlice,setShowSlice]=useState(true);
  const [data,setData]=useState<MapData|null>(null);
  const [busy,setBusy]=useState(false);
  const [error,setError]=useState('');
  async function update(e:FormEvent) {
    e.preventDefault();setBusy(true);setError('');
    try {setData(await (await request('/api/runs/'+id+'/density?axis='+axis+'&radius='+radius)).json());}
    catch(e) {setError((e as Error).message);}
    finally {setBusy(false);}
  }
  const aligned = reference && data && reference !== data && reference.axis===data.axis &&
    reference.radius===data.radius && reference.bins===data.bins && reference.unit===data.unit &&
    Math.abs(reference.time-data.time)<1e-8;
  const residual = aligned ? {...data, values:data.values.map((v,i)=>v-reference.values[i])} : null;
  const max = aligned ? Math.max(...reference.values,...data.values) : undefined;
  const residualMax = residual ? residual.values.reduce((a,b)=>Math.max(a,Math.abs(b)),0) : undefined;
  const mae = residual && residual.values.reduce((a,b)=>a+Math.abs(b),0)/residual.values.length;
  const rmse = residual && Math.sqrt(residual.values.reduce((a,b)=>a+b*b,0)/residual.values.length);
  const describe = (frame:MapData) => (frame.settings.sigma ? 'SIDM σ/m = '+frame.settings.sigma+' cm²/g' : 'CDM')
    +' · seed '+frame.settings.seed;
  return <><Heading section="MASS PROJECTION" title="Projected mass density" text="Inspect a snapshot or compare two simulations at the same physical time."/>
    <div className="secondary-grid">
      <section className="panel"><div className="panel-heading"><h2>Projection settings</h2></div>
      <form className="workspace-form" onSubmit={update}><label className="field"><span>Integrate along</span><select value={axis} onChange={e=>setAxis(Number(e.target.value))}><option value="2">z axis (x–y plane)</option><option value="1">y axis (z–x plane)</option><option value="0">x axis (y–z plane)</option></select></label>
      <label className="field"><span>Half-width (kpc)</span><input type="number" min="1" max="1000000" required value={radius} onChange={e=>setRadius(Number(e.target.value))}/></label>
      <label className="field"><span>Color map</span><select value={colorMap} onChange={e=>setColorMap(e.target.value as ColorMap)}>
        <option value="cyan">Cyan</option><option value="viridis">Viridis</option><option value="magma">Magma</option><option value="inferno">Inferno</option></select></label>
      <label className="matcher-confirm"><input type="checkbox" checked={showSlice} onChange={e=>setShowSlice(e.target.checked)}/>Show 1D central cross-section</label>
      <button className="button primary" disabled={!id||busy}>Generate map</button>
      <button type="button" className="button" disabled={!data} onClick={()=>setReference(data)}>Pin as reference</button>
      {reference&&<><p className="muted">Pinned at {fmt(reference.time)} Myr · {describe(reference)}</p><button type="button" className="button" onClick={()=>setReference(null)}>Clear reference</button></>}
      {error&&<p role="alert">{error}</p>}</form></section>
      <div className="projection-results">
      {reference&&data&&reference!==data&&!aligned&&<p className="error">Match the pinned map’s time, axis and extent before computing residuals.</p>}
      <div className={reference?'projection-pair':''}>
        {reference&&<section className="panel"><div className="panel-heading"><h2>Pinned reference</h2></div>
          <HeatMap data={reference} maxValue={max} colorMap={colorMap} showSlice={showSlice}/><p className="projection-caption">{describe(reference)}</p></section>}
        <section className="panel"><div className="panel-heading"><h2>Surface mass density (M☉/kpc²)</h2></div>
          <HeatMap data={data} maxValue={max} colorMap={colorMap} showSlice={showSlice}/>{data&&<p className="projection-caption">{describe(data)}</p>}</section>
      </div>
      {residual&&<section className="panel"><div className="panel-heading"><h2>Residual (current − reference)</h2></div>
        <div className="residual-layout"><HeatMap data={residual} maxValue={residualMax} residual/>
        <div className="workspace-form"><div className="result-grid"><div><span>MAE</span><strong>{mae?.toExponential(3)}</strong><small>M☉/kpc²</small></div>
        <div><span>RMSE</span><strong>{rmse?.toExponential(3)}</strong><small>M☉/kpc²</small></div></div>
        <p className="muted">Pixel-wise surface-density differences. The two source maps share a color scale.</p></div></div></section>}
      </div>
    </div></>;
}
const profiles=['NFW','Plummer','Hernquist','Burkert','Einasto'];
const formulas=['ρₛ / [x(1 + x)²]','ρₛ(1 + x²)⁻⁵ᐟ²','ρₛ / [x(1 + x)³]','ρₛ / [(1 + x)(1 + x²)]','ρₛ exp[(2/α)(1 − xᵅ)]'];
function Calculator() {
  const [profile,setProfile]=useState(1);
  const [values,setValues]=useState([420,420,3.2e6,.18]);
  const [result,setResult]=useState<{density:number;mass:number;profile:number;input:number[]}|null>(null);
  const [busy,setBusy]=useState(false);
  const [error,setError]=useState('');
  async function calculate(e:FormEvent) {
    e.preventDefault(); setError('');setBusy(true);
    const [radius,scale,rho,alpha]=values;
    try {
      const data=await (await request('/api/profile?'+new URLSearchParams({profile:String(profile),radius:String(radius),scale:String(scale),rho:String(rho),alpha:String(alpha)}))).json();
      setResult({...data,profile,input:[...values]});
    }catch(e){setError((e as Error).message);}
    finally {setBusy(false);}
  }
  return <><Heading section="CALCULATOR" title="Halo profile calculator" text="Evaluate spherical density and enclosed mass using the C engine."/>
    <div className="secondary-grid">
      <section className="panel"><div className="panel-heading"><h2>Profile inputs</h2></div>
        <form className="workspace-form" onSubmit={calculate}>
          <label className="field"><span>Density profile</span><select value={profile} onChange={e=>setProfile(Number(e.target.value))}>
            {profiles.map((label,i)=><option key={label} value={i}>{label}</option>)}</select></label>
          {['Radius (kpc)','Scale radius (kpc)','Scale density (M☉/kpc³)','Einasto α'].slice(0,profile===4?4:3).map((label,i)=>
            <label key={label} className="field"><span>{label}</span><input type="number" min={i===2?0:i===3?.05:.000001} max={i===3?1:i===2?1e20:1e6} step="any" required value={values[i]} onChange={e=>setValues(values.map((n,index)=>index===i?Number(e.target.value):n))}/></label>)}
          <button className="button primary" disabled={busy}>Calculate</button>{error&&<p role="alert">{error}</p>}
        </form>
      </section>
      <section className="panel"><div className="panel-heading"><h2>Profile results</h2></div><div className="workspace-form math">
        <p>ρ(r) = {formulas[result?.profile??profile]}</p><p>M(&lt;r) = 4π ∫₀ʳ ρ(s) s² ds</p>
        <p className="muted">x = r/rₛ. Spherical, idealized profile with no numerical truncation. Input uncertainties are unspecified.</p>
        {result&&<><div className="result-grid"><div><span>Local density</span><strong>{result.density.toExponential(4)}</strong><small>M☉/kpc³</small></div>
          <div><span>Enclosed mass</span><strong>{result.mass.toExponential(4)}</strong><small>M☉</small></div></div><p className="muted">{profiles[result.profile]} at r = {result.input[0]} kpc, rₛ = {result.input[1]} kpc, ρₛ = {result.input[2]} M☉/kpc³{result.profile===4?', α = '+result.input[3]:''}.</p></>}
      </div></section>
    </div></>;
}
function Validation() {
  const [report,setReport]=useState('');
  const [error,setError]=useState('');
  useEffect(()=>{void request('/api/validation').then(r=>r.json()).then(data=>setReport(data.report)).catch(e=>setError(e.message));},[]);
  return <><Heading section="VALIDATION" title="Numerical validation" text="Measured results from the most recent local C test build."/><section className="panel">
    <div className="panel-heading"><h2>C17 test suite</h2></div>
    <div className="workspace-form">{report&&<Benchmark report={report}/>}<pre className="validation-report">{error||report||'Loading local results…'}</pre>
    <p className="muted">Force error is RMS acceleration error relative to direct gravity. Timing is specific to this build and machine. The isolated stability check covers one seed and 600 Myr.</p></div>
  </section></>;
}

createRoot(document.getElementById('root')!).render(<App/>);
