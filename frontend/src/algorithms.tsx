import {useState} from 'react';
import {fmt, type Config, type Stats} from './model';

type Algo = 'octree' | 'hash' | 'uf' | 'heap';

const tabs: [Algo, string][] = [
  ['octree', 'Octree'],
  ['hash', 'Spatial Hash'],
  ['uf', 'Union-Find'],
  ['heap', 'Min-Heap'],
];

const meta: Record<Algo, {
  oneLiner: string;
  complexity: string;
  cFunc: string;
  steps: string[];
}> = {
  octree: {
    oneLiner: 'Groups distant particles into boxes so gravity is summed once per box instead of every pair.',
    complexity: 'O(N log N) typical force walk',
    cFunc: 'core/octree.c → tree_build(), tree_gravity()',
    steps: ['1. Bounding cube wraps all particles.', '2. Dense cube splits into 8 octants.', '3. Distant octant (s/d < θ) acts as one center-of-mass point.'],
  },
  hash: {
    oneLiner: 'Bins particles into cubic cells so SIDM scattering only checks nearby neighbours.',
    complexity: 'O(N) build, O(1) cell lookup',
    cFunc: 'core/spatial_hash.c → grid_build(), grid_pairs()',
    steps: ['1. Particle coordinate maps to integer cell (ix, iy, iz).', '2. Query checks the 3×3×3 neighbour stencil.', '3. Only pairs inside smoothing radius h are tested.'],
  },
  uf: {
    oneLiner: 'Links particles closer than the FoF link length into connected dark matter groups.',
    complexity: 'O(α(N)) amortized per find / union',
    cFunc: 'core/union_find.c → sets_find(), sets_union() via core/analysis.c → measure_groups()',
    steps: ['1. Each particle starts as its own singleton root.', '2. Linked pairs merge via union by size.', '3. Path compression flattens trees straight to the root.'],
  },
  heap: {
    oneLiner: 'Finds the smallest proposed particle timestep to keep adaptive CDM steps synchronized.',
    complexity: 'O(N) heapify, O(1) heap_peek',
    cFunc: 'core/min_heap.c → heapify(), heap_peek() via core/scheduler.c → synchronized_step()',
    steps: ['1. Every particle proposes a dyadic Δt from acceleration.', '2. heapify() builds the min-heap array in O(N).', '3. heap_peek() reads the minimum Δt at index 0. (Only heapify and peek are used.)'],
  },
};

function DemoDiagram({tab, step}: {tab: Algo; step: number}) {
  if (tab === 'octree') return <svg className="algo-svg" viewBox="0 0 260 150" aria-label="Demo octree subdivision">
    <rect x="44" y="10" width="130" height="130" fill="none" stroke="#38bdf8" strokeWidth="1.5"/>
    {step >= 1 && <><line x1="109" y1="10" x2="109" y2="140" stroke="#38bdf8" strokeWidth="1" opacity=".75"/>
      <line x1="44" y1="75" x2="174" y2="75" stroke="#38bdf8" strokeWidth="1" opacity=".75"/></>}
    {step >= 2 && <><line x1="76" y1="10" x2="76" y2="75" stroke="#38bdf8" strokeWidth=".8" opacity=".45"/>
      <line x1="44" y1="42" x2="109" y2="42" stroke="#38bdf8" strokeWidth=".8" opacity=".45"/>
      <circle cx="142" cy="108" r="7" fill="none" stroke="#ffd866" strokeWidth="1.6"/>
      <line x1="60" y1="26" x2="142" y2="108" stroke="#ffd866" strokeWidth="1.2" strokeDasharray="4 3"/></>}
    <circle cx="60" cy="26" r="3" fill="#2ec4ff"/><circle cx="88" cy="28" r="3" fill="#2ec4ff"/>
    <circle cx="132" cy="100" r="3" fill="#d170ff"/><circle cx="152" cy="116" r="3" fill="#d170ff"/>
    <text x="184" y="34" fill="#9fb0c3" fontSize="9.5" fontFamily="var(--mono)">Demo</text>
    {step >= 2 && <text x="184" y="54" fill="#ffd866" fontSize="9" fontFamily="var(--mono)">s/d &lt; θ</text>}
  </svg>;
  if (tab === 'hash') return <svg className="algo-svg" viewBox="0 0 260 150" aria-label="Demo spatial hash grid">
    {[0,1,2].map(r => [0,1,2].map(c => {
      const center = r === 1 && c === 1;
      const hi = step >= 1 ? (center || step >= 1) : center;
      return <rect key={r+'-'+c} x={56 + c*38} y={18 + r*38} width="36" height="36" rx="4"
        fill={center ? 'rgba(56,189,248,.24)' : hi ? 'rgba(209,112,255,.11)' : 'rgba(148,179,214,.04)'}
        stroke={center ? '#38bdf8' : hi ? 'rgba(209,112,255,.45)' : 'rgba(148,179,214,.2)'}/>;
    }))}
    <circle cx="112" cy="74" r="4" fill="#2ec4ff"/>
    <circle cx="144" cy="68" r="3.5" fill="#d170ff"/>
    {step >= 2 && <line x1="112" y1="74" x2="144" y2="68" stroke="#ffd866" strokeWidth="1.5" strokeDasharray="3 2"/>}
    <text x="184" y="34" fill="#9fb0c3" fontSize="9.5" fontFamily="var(--mono)">Demo</text>
  </svg>;
  if (tab === 'uf') return <svg className="algo-svg" viewBox="0 0 260 150" aria-label="Demo union-find tree">
    {step >= 1 && <><line x1="112" y1="30" x2="72" y2="78" stroke="#38bdf8" strokeWidth="1.4"/>
      <line x1="112" y1="30" x2="152" y2="78" stroke="#38bdf8" strokeWidth="1.4"/>
      <line x1="72" y1="78" x2="52" y2="122" stroke="#d170ff" strokeWidth="1.4"/></>}
    {step >= 2 && <path d="M52 122 Q 26 70 100 32" fill="none" stroke="#ffd866" strokeWidth="1.4" strokeDasharray="4 3"/>}
    {[[112,30,'R'],[72,78,'A'],[152,78,'B'],[52,122,'C']].map(([x,y,l]) =>
      <g key={String(l)}><circle cx={Number(x)} cy={Number(y)} r="12" fill="#0f172a" stroke="#38bdf8" strokeWidth="1.4"/>
        <text x={Number(x)} y={Number(y)+4} textAnchor="middle" fill="#f1f5f9" fontSize="10" fontFamily="var(--mono)">{l}</text></g>)}
    <text x="184" y="34" fill="#9fb0c3" fontSize="9.5" fontFamily="var(--mono)">Demo</text>
  </svg>;
  return <svg className="algo-svg" viewBox="0 0 260 150" aria-label="Demo min-heap">
    <line x1="112" y1="30" x2="72" y2="82" stroke="#38bdf8" strokeWidth="1.4"/>
    <line x1="112" y1="30" x2="152" y2="82" stroke="#38bdf8" strokeWidth="1.4"/>
    <line x1="72" y1="82" x2="52" y2="124" stroke="#d170ff" strokeWidth="1.2"/>
    {[[112,30, step >= 1 ? '0.25' : '1.00', step >= 2],[72,82, step >= 1 ? '0.50' : '0.25', false],[152,82,'1.00',false],[52,124,'2.00',false]].map(([x,y,l,hi],i) =>
      <g key={i}><circle cx={Number(x)} cy={Number(y)} r="15"
        fill={hi ? 'rgba(255,216,102,.22)' : '#0f172a'} stroke={hi ? '#ffd866' : '#38bdf8'} strokeWidth="1.4"/>
        <text x={Number(x)} y={Number(y)+3} textAnchor="middle" fill="#f1f5f9" fontSize="8.5" fontFamily="var(--mono)">{l}</text></g>)}
    <text x="184" y="34" fill="#9fb0c3" fontSize="9.5" fontFamily="var(--mono)">Demo</text>
    {step >= 2 && <text x="184" y="54" fill="#ffd866" fontSize="9" fontFamily="var(--mono)">peek → 0.25</text>}
  </svg>;
}

export function AlgorithmExplorer({stats, config, title = 'Data structures used'}: {
  stats?: Stats; config: Config; title?: string;
}) {
  const [tab, setTab] = useState<Algo>('octree');
  const [step, setStep] = useState(0);
  const info = meta[tab];
  const card = (label: string, value: string) => <div className="algo-stat"><span>{label}</span><strong>{value}</strong></div>;

  return <section className="panel algo-explorer">
    <div className="panel-heading">
      <h2>{title}</h2>
      <div className="educator-pills" role="tablist" aria-label="Data structures">
        {tabs.map(([key, label]) => <button key={key} type="button" role="tab" aria-selected={tab === key}
          className={'educator-pill ' + (tab === key ? 'active' : '')}
          onClick={() => { setTab(key); setStep(0); }}>{label}</button>)}
      </div>
    </div>
    <div className="algo-grid" style={{padding: '14px 16px'}}>
      <div className="algo-demo-box">
        <div className="algo-demo-head">
          <span className="viewport-tag">Demo (interactive)</span>
          <button type="button" className="button viewport-control" onClick={() => setStep(s => (s + 1) % 3)}>
            Step {step + 1}/3 →
          </button>
        </div>
        <DemoDiagram tab={tab} step={step}/>
        <p className="algo-step-text">{info.steps[step]}</p>
      </div>
      <div className="algo-info">
        <p className="algo-oneliner">{info.oneLiner}</p>
        <dl className="algo-meta">
          <div><dt>Complexity</dt><dd>{info.complexity}</dd></div>
          <div><dt>C function</dt><dd>{info.cFunc}</dd></div>
        </dl>
        <div className="algo-stats">
          {tab === 'octree' && <>
            {card('Nodes', fmt(stats?.nodes))}
            {card('Depth', fmt(stats?.depth))}
            {card('Accepted / Opened', stats ? `${fmt(stats.accepted)} / ${fmt(stats.opened)}` : '—')}
            {card('Tree / Force ms', stats ? `${fmt(stats.tree_ms, 2)} / ${fmt(stats.force_ms, 2)}` : '—')}
          </>}
          {tab === 'hash' && <>
            {card('Hash cells', fmt(stats?.cells))}
            {card('Collisions', fmt(stats?.collisions))}
            {card('Candidate pairs', fmt(stats?.candidates))}
            {card('Scatter events', fmt(stats?.scatter))}
          </>}
          {tab === 'uf' && <>
            {card('FoF groups', fmt(stats?.groups))}
            {card('Largest group', fmt(stats?.largest))}
            {card('Link length', `${config.link} kpc`)}
            {card('Particles', fmt(config.count))}
          </>}
          {tab === 'heap' && <>
            {card('Status', config.adaptive ? 'Active (heapify + peek)' : 'Idle (fixed Δt)')}
            {card('heap_builds', fmt(stats?.heap_builds))}
            {card('heap_peeks', fmt(stats?.heap_peeks))}
            {card('Last Δt', stats ? `${fmt(stats.last_dt, 3)} Myr` : '—')}
          </>}
        </div>
      </div>
    </div>
  </section>;
}
