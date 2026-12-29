import {useEffect, useRef, useState, type FormEvent} from 'react';
import {fmt, request} from './model';
import {History, type Epoch, type Track} from './history';

type Grid = (number|null)[];
type Comparison = {
  name:string; simulation_file:string; bins:number; radius:number; time:number; ra:number; dec:number;
  lens_z:number; source_z:number; smoothing:number; halo_mass:number;
  impact:number; angle:number; coverage:number; critical_density:number;
  observed:Grid; candidates:Epoch[]; tracks:Track[]; ranking_metric:string; core_radius:number;
  ranked:{score:number;track:number;snapshot:number}[];
  record_id?:string; ranking_stability?:{blocks:number; resamples:number; time_quantiles_myr:number[]; model_selection_frequency:{sigma:number;fraction:number}[]}; near_matches?:{min_time:number;max_time:number;sigmas:number[];count:number};
};
const archive='https://archive.stsci.edu/prepds/frontier/lensmodels/';
const sample='https://archive.stsci.edu/pub/hlsp/frontier/abell2744/models/cats/v4.1/hlsp_frontier_model_abell2744_cats_v4.1_kappa.fits';

function LensMap({title,values,bins,radius,low,high,residual=false}:{
  title:string; values:Grid; bins:number; radius:number; low:number; high:number; residual?:boolean;
}) {
  const ref=useRef<HTMLCanvasElement>(null);
  useEffect(()=>{
    const context=ref.current!.getContext('2d')!;
    const image=context.createImageData(bins,bins);
    const palette=residual?[[90,159,243],[24,36,45],[255,184,112]]:[[12,23,37],[47,138,158],[247,236,171]];
    for(let row=0;row<bins;row++) for(let col=0;col<bins;col++) {
      const value=values[(bins-1-row)*bins+col];
      if(value===null) continue;
      const raw=high>low?Math.max(0,Math.min(1,(value-low)/(high-low))):.5;
      const position=(residual?raw:Math.asinh(8*raw)/Math.asinh(8))*2;
      const index=Math.min(1,Math.floor(position)), blend=position-index;
      const pixel=(row*bins+col)*4;
      for(let k=0;k<3;k++) image.data[pixel+k]=palette[index][k]*(1-blend)+palette[index+1][k]*blend;
      image.data[pixel+3]=255;
    }
    context.putImageData(image,0,0);
  },[values,bins,low,high,residual]);
  return <section className="panel lens-map">
    <div className="panel-heading"><h2>{title}</h2></div>
    <div className="heat-view">
      <canvas ref={ref} width={bins} height={bins} role="img" aria-label={title}/>
      <div className={'heat-scale '+(residual?'residual':'')}/>
      <div className="heat-meta"><span>{fmt(low,2)}</span><span>{residual?'Δκ':'κ'}</span><span>{fmt(high,2)}</span></div>
      <p className="muted">±{fmt(radius)} kpc per axis</p>
    </div>
  </section>;
}

function Field({label,name,min,max,value,step='any',required=true}:{
  label:string; name:string; min:number; max:number; value?:number; step?:number|'any'; required?:boolean;
}) {
  return <label className="field"><span>{label}</span>
    <input name={name} type="number" min={min} max={max} step={step} defaultValue={value} required={required}/>
  </label>;
}

export function LensingComparison({onRecord}:{onRecord?:(id:string)=>void}) {
  const [plane,setPlane]=useState<'normalized'|'source'>('normalized');
  const [busy,setBusy]=useState(false);
  const [selected,setSelected]=useState(0);
  const [error,setError]=useState('');
  const [result,setResult]=useState<Comparison|null>(null);
  async function submit(event:FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const body=new FormData(event.currentTarget);
    if(body.get('ra')==='') body.delete('ra');
    if(body.get('dec')==='') body.delete('dec');
    for(const name of ['uncertainty','footprint']) {
      const optional=body.get(name);
      if(optional instanceof File && !optional.name && optional.size===0) body.delete(name);
    }
    const chosen=body.get('primary');
    if(chosen instanceof File && chosen.size>128*1024**2) {setError('Choose a FITS file under 128 MiB.');return;}
    const simulation=body.get('simulation');
    if(simulation instanceof File && simulation.size>16*1024**2) {setError('Choose a simulation JSON under 16 MiB.');return;}
    setBusy(true);setError('');setResult(null);
    try {
      const comparison:Comparison=await (await request('/api/public-data/compare-convergence',{method:'POST',body})).json();
      const best=comparison.ranked[0];
      setSelected(best?comparison.tracks[best.track].snapshots[best.snapshot].time:comparison.time);
      setResult(comparison);
      if(comparison.record_id)onRecord?.(comparison.record_id);
    } catch(e) {setError((e as Error).message);}
    finally {setBusy(false);}
  }
  function download() {
    const url=URL.createObjectURL(new Blob([JSON.stringify(result)],{type:'application/json'}));
    const anchor=document.createElement('a');anchor.href=url;anchor.download='lensing-comparison-report.json';anchor.click();
    setTimeout(()=>URL.revokeObjectURL(url),1000);
  }
  const candidates=result?.tracks.map(track=>track.snapshots.find(epoch=>epoch.time===selected)??track.snapshots.at(-1)!)??[];
  const values=result?[...result.observed,...candidates.flatMap(item=>item.map)].filter((v):v is number=>v!==null):[];
  const low=Math.min(0,...values), high=Math.max(0,...values);
  const deltaExtent=result ? Math.max(...candidates.flatMap(item=>item.residual.map(v=>Math.abs(v??0)))) : 0;
  return <div className="matcher-grid">
    <section className="panel">
      <div className="panel-heading"><h2>Comparison inputs</h2></div>
      <form className="workspace-form lens-form" onSubmit={submit}>
        <div className="lens-links">
          <a href={sample} target="_blank" rel="noreferrer">Abell 2744 κ FITS</a>
          <a href={archive} target="_blank" rel="noreferrer">Hubble Frontier Fields archive</a>
        </div>
        <p className="muted">Select the JSON you downloaded from Simulation and a published κ map. The lens settings start with the values for Abell 2744 CATS v4.1.</p>
        <fieldset disabled={busy} className="lens-fields">
          <label className="field file-field"><span>Downloaded simulation (.json)</span><input name="simulation" type="file"
            accept=".json,application/json" aria-describedby="simulation-file-help" required/>
            <small id="simulation-file-help">From Simulation → Download simulation JSON.</small></label>
          <label className="field file-field"><span>Public convergence map (.fits or .fits.gz)</span><input name="primary" type="file"
            accept=".fits,.fits.gz,.fit,.fit.gz,.fts,.fts.gz,application/fits" required/></label>
          <Field label="Lens redshift" name="lens_z" min={.001} max={5} value={.308}/>
          <label className="field"><span>Map calibration</span><select value={plane} onChange={e=>setPlane(e.target.value as typeof plane)}>
            <option value="normalized">Geometry normalized to Dls / Ds = 1</option>
            <option value="source">Specified source redshift</option>
          </select></label>
          {plane==='source'?<Field label="Map source redshift" name="source_z" min={.001} max={20} value={3}/>:
            <input type="hidden" name="source_z" value="0"/>}
          <details><summary>Map alignment and optional FITS files</summary>
            <div className="lens-advanced">
              <Field label="Smoothing σ (kpc)" name="smoothing" min={10} max={300} value={75}/>
              <label className="field file-field"><span>κ uncertainty FITS (optional)</span><input name="uncertainty" type="file" accept=".fits,.fits.gz"/></label>
              <label className="field file-field"><span>Valid-pixel mask FITS (optional)</span><input name="footprint" type="file" accept=".fits,.fits.gz"/></label>
              <p className="muted">Uncertainty pixels must contain σ(κ). Mask pixels use 1 for valid sky and 0 elsewhere.</p>
              <Field label="Merger-axis angle, east toward north (°)" name="angle" min={-180} max={180} value={0}/>
              <Field label="Centre RA, ICRS (°)" name="ra" min={0} max={359.999999} required={false}/>
              <Field label="Centre Dec, ICRS (°)" name="dec" min={-89.999999} max={89.999999} required={false}/>
              <p className="muted">Leave both coordinates blank to use the FITS image centre.</p>
            </div>
          </details>
        </fieldset>
        <button className="button primary" type="submit" disabled={busy}>Compare files</button>
        {busy&&<p role="status">Aligning the public map and scoring your saved snapshots…</p>}
        {error&&<p className="matcher-error" role="alert">{error}</p>}
      </form>
    </section>
    <div className="projection-results">
      {!result?<section className="panel workspace-form matcher-empty">
        <p>Upload both files to see side-by-side maps, match scores, and the collision timeline.</p>
      </section>:<>
        <History tracks={result.tracks} ranked={result.ranked} metric={result.ranking_metric}
          selected={selected} onSelect={setSelected} coreRadius={result.core_radius} download={download}/>
        <section className="panel">
          <div className="panel-heading"><h2>Comparison results</h2></div>
          <div className="workspace-form">
            <p className="lens-filename">Simulation file · {result.simulation_file}</p>
            <p className="lens-filename">Public FITS · {result.name}</p>
            {result.record_id&&<p className="muted">Research record {result.record_id}</p>}
            {result.near_matches&&<p className="muted">{fmt(result.near_matches.count)} snapshots within 5% of the lowest error, from {fmt(result.near_matches.min_time)} to {fmt(result.near_matches.max_time)} Myr, at σ/m {result.near_matches.sigmas.join(', ')} cm²/g. This range describes the searched snapshots. A formal confidence interval needs a calibrated observation model.</p>}
            {result.ranked.length===0&&<p className="matcher-error">The simulation file reports failed numerical checks for every track. You can still inspect their snapshots.</p>}
            {result.ranking_stability&&<p className="muted">Under resampling of {result.ranking_stability.blocks} spatial blocks, the middle 90% of top-ranked times was {result.ranking_stability.time_quantiles_myr.map(time=>fmt(time)).join('–')} Myr. Selection frequencies {result.ranking_stability.model_selection_frequency.map(row=>(row.sigma===0?'CDM':'SIDM '+row.sigma)+' '+fmt(row.fraction*100)+'%').join(' · ')}. These describe ranking stability under the resampling assumptions.</p>}
            <p className="muted">Common sky coverage {fmt(100*result.coverage,1)}% · Snapshot {fmt(selected)} Myr · Smoothing {fmt(result.smoothing)} kpc</p>
            <p className="muted">Lens z {result.lens_z} · {result.source_z?'Source z '+result.source_z:'Dls / Ds = 1'} · Centre {fmt(result.ra,5)}°, {fmt(result.dec,5)}°</p>
            <div className="matcher-table"><table><thead><tr><th>Simulation</th><th>κ RMSE</th><th>Scatter events</th><th>Halo separation (kpc)</th><th>Central density (M☉/kpc³)</th><th>Mass in field (M☉)</th></tr></thead>
              <tbody>{candidates.map(candidate=><tr key={candidate.sigma}>
                <td>{candidate.sigma===0?'CDM':'SIDM · '+candidate.sigma+' cm²/g'}</td><td>{fmt(candidate.rmse,4)}</td>
                <td>{fmt(candidate.scatter)}</td><td>{fmt(candidate.separation,1)}</td><td>{candidate.central_density.toExponential(2)}</td><td>{candidate.projected_mass.toExponential(2)}</td>
              </tr>)}</tbody></table></div>
            <p className="muted">Scatter events count simulated particle-pair interactions. RMSE measures the map difference for the chosen setup. The published reconstruction includes total lensing mass. The simulations include dark matter only. This comparison is exploratory.</p>
          </div>
        </section>
        <div className="matcher-maps">
          <LensMap title="Published κ reconstruction" values={result.observed} bins={result.bins} radius={result.radius} low={low} high={high}/>
          {candidates.map(candidate=><LensMap key={candidate.sigma} title={candidate.sigma===0?'CDM convergence':'SIDM '+candidate.sigma+' convergence'}
            values={candidate.map} bins={result.bins} radius={result.radius} low={low} high={high}/>)}
        </div>
        <div className="projection-pair">
          {candidates.map(candidate=><LensMap key={candidate.sigma} title={candidate.sigma===0?'CDM − published':'SIDM '+candidate.sigma+' − published'}
            values={candidate.residual} bins={result.bins} radius={result.radius} low={-deltaExtent} high={deltaExtent} residual/>)}
        </div>
      </>}
    </div>
  </div>;
}
