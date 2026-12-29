import {useState} from 'react';
import {fmt} from './model';

export type Epoch = {
  time:number; sigma:number; scatter:number; interval_scatter:number;
  separation:number; central_density:number; projected_mass:number; rmse:number; mae:number;
  standardized_rmse:number|null; stage:string; time_since_passage:number|null;
  map:(number|null)[]; residual:(number|null)[];
};
export type Track = {
  sigma:number; initial_conditions:Record<string,number>; first_passage:number|null;
  snapshots:Epoch[]; validation?:{status:string};
};
type Rank = {score:number;track:number;snapshot:number};
const colors=['#77dceb','#ffbf72','#c1a8ff','#8fdf96','#ff90aa'];
const choices = [
  ['rmse','Map error (κ RMSE)'],['interval_scatter','Simulated scatter events per interval'],
  ['separation','3D halo separation (kpc)'],['central_density','Central density (M☉/kpc³)'],
] as const;

function Chart({tracks,selected,onSelect,metric}:{
  tracks:Track[]; selected:number; onSelect:(t:number)=>void; metric:typeof choices[number][0];
}) {
  const times=tracks[0].snapshots.map(e=>e.time), min=times[0], max=times.at(-1)!;
  const peak=Math.max(1e-12,...tracks.flatMap(track=>track.snapshots.map(e=>e[metric])));
  const x=(time:number)=>63+550*(time-min)/Math.max(1,max-min);
  const y=(value:number)=>150-116*value/peak;
  return <svg className="history-chart" viewBox="0 0 635 184" aria-label={choices.find(c=>c[0]===metric)?.[1]}>
    {[0,.25,.5,.75,1].map(f=><g key={f}><line x1={63} x2={613} y1={y(f*peak)} y2={y(f*peak)}/>
      <text x={56} y={y(f*peak)+3} textAnchor="end">{Number((f*peak).toPrecision(3)).toLocaleString('en-US',{maximumFractionDigits:3})}</text></g>)}
    <line className="history-cursor" x1={x(selected)} x2={x(selected)} y1={29} y2={151}/>
    <text x={63} y={170}>{fmt(min)} Myr</text><text x={613} y={170} textAnchor="end">{fmt(max)} Myr</text>
    {tracks.map((track,index)=><g key={track.sigma}>
      <polyline fill="none" stroke={colors[index]} strokeWidth="2"
        points={track.snapshots.map(e=>x(e.time)+','+y(e[metric])).join(' ')}/>
      {track.snapshots.map(e=><circle key={e.time} cx={x(e.time)} cy={y(e[metric])}
        r={e.time===selected?5:3} fill={colors[index]} onClick={()=>onSelect(e.time)}>
        <title>{fmt(e.time)} Myr · {e[metric]}</title>
      </circle>)}
    </g>)}
  </svg>;
}

export function History({tracks,ranked,selected,onSelect,metric,coreRadius,download}:{
  tracks:Track[]; ranked:Rank[]; selected:number; onSelect:(t:number)=>void;
  metric:string; coreRadius:number; download:()=>void;
}) {
  const [series,setSeries]=useState<typeof choices[number][0]>('rmse');
  const times=tracks[0].snapshots.map(e=>e.time);
  return <section className="panel">
    <div className="panel-heading"><h2>Collision timeline</h2></div>
    <div className="workspace-form">
      <div className="timeline-controls">
        <label className="field"><span>Snapshot viewed</span><select value={selected} onChange={e=>onSelect(Number(e.target.value))}>
          {times.map(time=><option key={time} value={time}>{fmt(time)} Myr</option>)}
        </select></label>
        <label className="field"><span>Plot</span><select value={series} onChange={e=>setSeries(e.target.value as typeof series)}>
          {choices.map(([value,label])=><option key={value} value={value}>{label}</option>)}
        </select></label>
        <button className="button" onClick={download}>Download comparison report</button>
      </div>
      <div className="history-key">{tracks.map((track,index)=><span key={track.sigma} style={{color:colors[index]}}>
        {track.sigma===0?'CDM':'SIDM '+track.sigma+' cm²/g'}
      </span>)}</div>
      <Chart tracks={tracks} selected={selected} onSelect={onSelect} metric={series}/>
      <p className="muted">Central density is averaged within {coreRadius} kpc of the system centre of mass. The first scatter interval starts at simulation time zero. A passage is labelled only once the simulation resolves a minimum in halo separation.</p>
      <div className="matcher-table"><table><caption>Closest snapshots by {metric==='rmse'?'κ RMSE':'uncertainty-scaled RMSE'}</caption>
        <thead><tr><th>Model</th><th>Time (Myr)</th><th>Stage</th><th>Error</th></tr></thead>
        <tbody>{ranked.slice(0,8).map(rank=>{
          const epoch=tracks[rank.track].snapshots[rank.snapshot];
          return <tr key={rank.track+'-'+rank.snapshot}><td>{epoch.sigma===0?'CDM':'SIDM '+epoch.sigma}</td>
            <td><button className="candidate-button" aria-pressed={epoch.time===selected} onClick={()=>onSelect(epoch.time)}>{fmt(epoch.time)}</button></td>
            <td>{epoch.stage}</td><td>{fmt(rank.score,4)}</td></tr>;
        })}</tbody>
      </table></div>
      <details><summary>Initial conditions and numerical checks</summary>
        <ul>{tracks.map(track=><li key={track.sigma}>{track.sigma===0?'CDM':'SIDM '+track.sigma+' cm²/g'} · seed {track.initial_conditions.seed}
          {' · '}{fmt(track.initial_conditions.count)} particles · first passage {track.first_passage===null?'unresolved':fmt(track.first_passage)+' Myr'}
          {track.validation?' · '+track.validation.status:''}</li>)}</ul>
      </details>
    </div>
  </section>;
}
