import {useState} from 'react';
import {fmt, type Config, type Stats} from './model';

type Algo = 'octree' | 'hash' | 'uf' | 'heap';

const tabs: [Algo, string][] = [
  ['octree', 'Barnes–Hut Octree'],
  ['hash', 'Spatial Hashing'],
  ['uf', 'Union-Find (FoF)'],
  ['heap', 'Min-Heap Scheduler'],
];

function OctreeDiagram() {
  return <svg className="algo-svg" viewBox="0 0 260 180" aria-label="Educational illustration of quadtree/octree subdivision">
    <rect x="20" y="14" width="152" height="152" fill="none" stroke="#38bdf8" strokeWidth="1.5"/>
    <line x1="96" y1="14" x2="96" y2="166" stroke="#38bdf8" strokeWidth="1" opacity=".7"/>
    <line x1="20" y1="90" x2="172" y2="90" stroke="#38bdf8" strokeWidth="1" opacity=".7"/>
    <line x1="58" y1="14" x2="58" y2="90" stroke="#38bdf8" strokeWidth=".8" opacity=".45"/>
    <line x1="20" y1="52" x2="96" y2="52" stroke="#38bdf8" strokeWidth=".8" opacity=".45"/>
    <circle cx="42" cy="36" r="3" fill="#2ec4ff"/><circle cx="72" cy="30" r="3" fill="#2ec4ff"/>
    <circle cx="38" cy="70" r="3" fill="#2ec4ff"/><circle cx="130" cy="50" r="3" fill="#d170ff"/>
    <circle cx="122" cy="122" r="3" fill="#d170ff"/><circle cx="145" cy="136" r="3" fill="#d170ff"/>
    <circle cx="134" cy="129" r="5" fill="none" stroke="#ffd866" strokeWidth="1.5"/>
    <line x1="42" y1="36" x2="134" y2="129" stroke="#ffd866" strokeWidth="1" strokeDasharray="4 3"/>
    <text x="184" y="42" fill="#e2ecf7" fontSize="10" fontFamily="var(--mono)">s / d &lt; θ</text>
    <text x="184" y="58" fill="#8ea4bb" fontSize="9">Approximate distant</text>
    <text x="184" y="70" fill="#8ea4bb" fontSize="9">cell via its COM</text>
    <circle cx="189" cy="100" r="4" fill="none" stroke="#ffd866" strokeWidth="1.5"/>
    <text x="198" y="103" fill="#8ea4bb" fontSize="9">Center of mass</text>
  </svg>;
}

function HashDiagram() {
  return <svg className="algo-svg" viewBox="0 0 260 180" aria-label="Educational illustration of spatial hash neighbour cells">
    {[0,1,2,3].map(r => [0,1,2,3].map(c => {
      const center = r === 1 && c === 1;
      const neigh = r <= 2 && c <= 2;
      return <rect key={r+'-'+c} x={24 + c*36} y={18 + r*36} width="34" height="34" rx="4"
        fill={center ? 'rgba(56,189,248,.22)' : neigh ? 'rgba(209,112,255,.1)' : 'rgba(148,179,214,.03)'}
        stroke={center ? '#38bdf8' : neigh ? 'rgba(209,112,255,.45)' : 'rgba(148,179,214,.18)'}/>;
    }))}
    <circle cx="77" cy="71" r="4" fill="#2ec4ff"/>
    <circle cx="110" cy="64" r="3" fill="#d170ff"/><circle cx="88" cy="104" r="3" fill="#d170ff"/>
    <circle cx="145" cy="140" r="3" fill="#64748b"/>
    <text x="180" y="54" fill="#e2ecf7" fontSize="10" fontFamily="var(--mono)">3×3×3 stencil</text>
    <text x="180" y="70" fill="#8ea4bb" fontSize="9">Only adjacent cells</text>
    <text x="180" y="82" fill="#8ea4bb" fontSize="9">yield candidate pairs</text>
    <text x="180" y="114" fill="#8ea4bb" fontSize="9">Distant particles</text>
    <text x="180" y="126" fill="#8ea4bb" fontSize="9">are skipped in O(1)</text>
  </svg>;
}

function UfDiagram() {
  return <svg className="algo-svg" viewBox="0 0 260 180" aria-label="Educational illustration of Union-Find tree with path compression">
    <line x1="90" y1="38" x2="54" y2="88" stroke="#38bdf8" strokeWidth="1.5"/>
    <line x1="90" y1="38" x2="126" y2="88" stroke="#38bdf8" strokeWidth="1.5"/>
    <line x1="54" y1="88" x2="36" y2="140" stroke="#d170ff" strokeWidth="1.5"/>
    <line x1="54" y1="88" x2="74" y2="140" stroke="#d170ff" strokeWidth="1.5"/>
    <path d="M36 140 Q 20 82 82 40" fill="none" stroke="#ffd866" strokeWidth="1.2" strokeDasharray="4 3"/>
    {[[90,38,'R'],[54,88,'A'],[126,88,'B'],[36,140,'C'],[74,140,'D']].map(([x,y,l]) =>
      <g key={String(l)}><circle cx={Number(x)} cy={Number(y)} r="12" fill="#0f172a" stroke="#38bdf8" strokeWidth="1.5"/>
        <text x={Number(x)} y={Number(y)+4} textAnchor="middle" fill="#f1f5f9" fontSize="10" fontFamily="var(--mono)">{l}</text></g>)}
    <text x="166" y="64" fill="#ffd866" fontSize="9" fontFamily="var(--mono)">Path compression</text>
    <text x="166" y="80" fill="#8ea4bb" fontSize="9">Links nodes straight</text>
    <text x="166" y="92" fill="#8ea4bb" fontSize="9">to root for ~O(α(N))</text>
    <text x="166" y="122" fill="#8ea4bb" fontSize="9">Union by size keeps</text>
    <text x="166" y="134" fill="#8ea4bb" fontSize="9">FoF trees shallow</text>
  </svg>;
}

function HeapDiagram() {
  return <svg className="algo-svg" viewBox="0 0 260 180" aria-label="Educational illustration of min-heap event scheduler">
    <line x1="92" y1="38" x2="54" y2="90" stroke="#38bdf8" strokeWidth="1.4"/>
    <line x1="92" y1="38" x2="130" y2="90" stroke="#38bdf8" strokeWidth="1.4"/>
    <line x1="54" y1="90" x2="34" y2="142" stroke="#d170ff" strokeWidth="1.2"/>
    <line x1="54" y1="90" x2="74" y2="142" stroke="#d170ff" strokeWidth="1.2"/>
    {[[92,38,'0.25',true],[54,90,'0.50',false],[130,90,'1.00',false],[34,142,'1.00',false],[74,142,'2.00',false]].map(([x,y,l,top],i) =>
      <g key={i}><circle cx={Number(x)} cy={Number(y)} r="15" fill={top ? 'rgba(56,189,248,.2)' : '#0f172a'} stroke={top ? '#ffd866' : '#38bdf8'} strokeWidth="1.4"/>
        <text x={Number(x)} y={Number(y)+3} textAnchor="middle" fill="#f1f5f9" fontSize="8.5" fontFamily="var(--mono)">{l}</text></g>)}
    <text x="168" y="42" fill="#ffd866" fontSize="9" fontFamily="var(--mono)">Min Δt at root</text>
    <text x="168" y="64" fill="#8ea4bb" fontSize="9">Adaptive mode peeks</text>
    <text x="168" y="76" fill="#8ea4bb" fontSize="9">smallest proposed</text>
    <text x="168" y="88" fill="#8ea4bb" fontSize="9">step interval (Myr).</text>
  </svg>;
}

export function AlgorithmExplorer({stats, config}: {stats?: Stats; config: Config}) {
  const [tab, setTab] = useState<Algo>('octree');
  const card = (label: string, value: string) => <div className="algo-stat"><span>{label}</span><strong>{value}</strong></div>;

  return <div className="algo-explorer">
    <div className="segments algo-tabs">
      {tabs.map(([key, label]) => <button key={key} type="button" aria-pressed={tab === key} onClick={() => setTab(key)}>{label}</button>)}
    </div>
    <div className="algo-grid">
      <section className="panel">
        <div className="panel-heading"><h2>Conceptual diagram</h2><span className="viewport-tag">Educational illustration</span></div>
        <div className="workspace-form">
          {tab === 'octree' && <OctreeDiagram/>}
          {tab === 'hash' && <HashDiagram/>}
          {tab === 'uf' && <UfDiagram/>}
          {tab === 'heap' && <HeapDiagram/>}
        </div>
      </section>
      <section className="panel">
        <div className="panel-heading"><h2>Live C17 engine metrics</h2><span className="viewport-tag">Actual run data</span></div>
        <div className="workspace-form">
          {tab === 'octree' && <>
            <p className="muted">Recursively subdivides 3D space into 8 octants. Distant cells meeting s/d &lt; θ ({config.theta}) are approximated as a single point mass at their centre of mass, reducing gravity from O(N²) to ~O(N log N).</p>
            <div className="algo-stats">
              {card('Octree nodes', fmt(stats?.nodes))}
              {card('Max depth', fmt(stats?.depth))}
              {card('Aggregates accepted', fmt(stats?.accepted))}
              {card('Nodes opened', fmt(stats?.opened))}
              {card('Stack pushes / pops', stats ? `${fmt(stats.pushes)} / ${fmt(stats.pops)}` : '—')}
              {card('Tree / Force (ms)', stats ? `${fmt(stats.tree_ms, 2)} / ${fmt(stats.force_ms, 2)}` : '—')}
            </div>
          </>}
          {tab === 'hash' && <>
            <p className="muted">Maps each particle to a discrete 3D cell of width equal to the SIDM smoothing radius ({config.smoothing} kpc). Only the 27 neighbouring cells are scanned to generate candidate scattering pairs.</p>
            <div className="algo-stats">
              {card('Hash cells used', fmt(stats?.cells))}
              {card('Hash collisions', fmt(stats?.collisions))}
              {card('Candidate pairs', fmt(stats?.candidates))}
              {card('Cumulative scatter', fmt(stats?.scatter))}
            </div>
          </>}
          {tab === 'uf' && <>
            <p className="muted">Groups particles linked within the Friends-of-Friends distance ({config.link} kpc) into connected components using Union-Find with path compression and union by size.</p>
            <div className="algo-stats">
              {card('FoF groups', fmt(stats?.groups))}
              {card('Largest group', fmt(stats?.largest))}
              {card('Link length', `${config.link} kpc`)}
              {card('Total particles', fmt(config.count))}
            </div>
          </>}
          {tab === 'heap' && <>
            <p className="muted">Tracks each particle’s proposed acceleration-based step interval. Fixed-step leapfrog is the production default; synchronized adaptive stepping (CDM only) is experimental and rebuilds the heap globally for O(N).</p>
            <div className="algo-stats">
              {card('Mode', config.adaptive ? 'Adaptive (experimental)' : 'Fixed leapfrog')}
              {card('Heap builds', fmt(stats?.heap_builds))}
              {card('Heap peeks', fmt(stats?.heap_peeks))}
              {card('Last Δt', stats ? `${fmt(stats.last_dt, 3)} Myr` : '—')}
            </div>
          </>}
        </div>
      </section>
    </div>
  </div>;
}
