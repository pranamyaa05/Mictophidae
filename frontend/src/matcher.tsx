import {useEffect, useState} from 'react';
import {HeatMap} from './plots';
import {fmt, request} from './model';

type Reference = {
  source: string; values: number[]; bins: number; radius: number; time: number;
};
type Candidate = {sigma: number; score: number|null; rmse: number; rmse_rank: number; map: number[]};
type Match = {
  reference: Reference; candidates: Candidate[]; in_domain: boolean; known_sigma?: number;
};
type Geometry = {axis:number; bins:number; radius:number; time:number; unit:string; frame:string; quantity:string};
type Info = {geometry: Geometry};

const modelName = (sigma: number) => sigma === 0 ? 'CDM' : 'SIDM · '+sigma+' cm²/g';

function downloadReference(reference: Reference) {
  const url=URL.createObjectURL(new Blob([JSON.stringify(reference)], {type:'application/json'}));
  const link=document.createElement('a');
  link.href=url;link.download='dark-matter-reference.json';link.click();
  setTimeout(()=>URL.revokeObjectURL(url),1000);
}

async function readReference(file:File, geometry:Geometry) {
  if(file.size>2*1024*1024) throw new Error('Choose a reference file under 2 MB.');
  const body=await file.text();
  if(file.name.toLowerCase().endsWith('.json')) {
    try {JSON.parse(body);}
    catch {throw new Error('The selected file does not contain valid JSON.');}
    return body;
  }
  if(!file.name.toLowerCase().endsWith('.csv')) throw new Error('Choose a JSON or CSV file.');
  const rows=body.trim().split(/\r?\n/).map(line=>line.split(','));
  if(rows.length!==geometry.bins||rows.some(row=>row.length!==geometry.bins)) {
    throw new Error('A CSV must have '+geometry.bins+' rows and '+geometry.bins+' columns, with no header.');
  }
  const values=rows.flat().map(cell=>cell.trim()===''?NaN:Number(cell));
  if(values.some(value=>!Number.isFinite(value)||value<0)) {
    throw new Error('CSV density values must be finite, nonnegative numbers.');
  }
  return JSON.stringify({schema_version:1,source_kind:'simulation',source:file.name.slice(0,240),...geometry,values});
}

type Verification = {
  record_id:string; cross_section_cm2_g:number; rmse:number; rmse_unit:string;
  validation:{status:string;failed:string[];pending:string[]};
};
export function Matcher({runId,onRecord}:{runId:string;onRecord?:(id:string)=>void}) {
  const [info,setInfo]=useState<Info|null>(null);
  const [result,setResult]=useState<Match|null>(null);
  const [file,setFile]=useState<File|null>(null);
  const [aligned,setAligned]=useState(false);
  const [selected,setSelected]=useState<number|null>(null);
  const [sigma,setSigma]=useState('1');
  const [seed,setSeed]=useState('3101');
  const [busy,setBusy]=useState(false);
  const [error,setError]=useState('');
  const [verifyMethod,setVerifyMethod]=useState<'existing'|'tabpfn'>('existing');
  const [verification,setVerification]=useState<Verification|null>(null);
  const [verifying,setVerifying]=useState(false);
  const [verifyError,setVerifyError]=useState('');
  useEffect(()=>{
    const controller=new AbortController();
    void request('/api/matcher',{signal:controller.signal}).then(r=>r.json()).then(setInfo)
      .catch(e=>{if(!controller.signal.aborted)setError(e.message);});
    return ()=>controller.abort();
  },[]);

  async function run(action:()=>Promise<Response>) {
    setBusy(true);setError('');setResult(null);setSelected(null);setVerification(null);setVerifyError('');
    try {setResult(await (await action()).json());}
    catch(e) {setError((e as Error).message);}
    finally {setBusy(false);}
  }
  async function verify() {
    if(!result) return;
    setVerifying(true);setVerification(null);setVerifyError('');
    try {
      const response=await request('/api/research/verify',{method:'POST',
        headers:{'Content-Type':'application/json'},body:JSON.stringify({reference:result.reference,method:verifyMethod})});
      const checked:Verification=await response.json();
      setVerification(checked);onRecord?.(checked.record_id);
    } catch(e) {setVerifyError((e as Error).message);}
    finally {setVerifying(false);}
  }
  function submitReference(body:string) {
    return request('/api/matcher/compare',{method:'POST',headers:{'Content-Type':'application/json'},body});
  }
  const isCsv=file?.name.toLowerCase().endsWith('.csv');

  const candidate=result?.candidates.find(entry=>entry.sigma===selected)??result?.candidates[0];
  const map=result&&candidate?{...result.reference,values:candidate.map}:null;
  const residual=map&&result?{...map,values:map.values.map((value,index)=>value-result.reference.values[index])}:null;
  const mapScale=map&&result?Math.max(...map.values,...result.reference.values):undefined;
  return <div className="matcher-grid">
    <aside className="matcher-sidebar">
      <section className="panel">
        <div className="panel-heading"><h2>Upload your data</h2></div>
        <div className="workspace-form">
          <form className="matcher-upload-form" onSubmit={e=>{
            e.preventDefault();
            if(file&&info&&(!isCsv||aligned)) {
              void run(async()=>submitReference(await readReference(file,info.geometry)));
            }
          }}>
            <label className="field file-field"><span>Reference file</span>
              <input type="file" accept=".json,.csv,application/json,text/csv" required disabled={busy||verifying}
                onChange={e=>{setFile(e.currentTarget.files?.[0]??null);setAligned(false);setError('');}}/>
            </label>
            <p className="muted">Choose a simulation mass map from your device. Files are processed by the local app.</p>
            {info&&<details className="matcher-file-format">
              <summary>Accepted file formats</summary>
              <p className="muted">Use a reference JSON with geometry metadata or a headerless {info.geometry.bins} × {info.geometry.bins} CSV. The map must contain dark matter surface density in M☉/kpc² at {fmt(info.geometry.time)} Myr, projected along z over ±{fmt(info.geometry.radius)} kpc. In CSV, columns increase with x and rows with y. Centre the grid on the system and align the initial merger axis with x.</p>
            </details>}
            {isCsv&&<label className="matcher-confirm"><input type="checkbox" checked={aligned} disabled={busy||verifying}
              onChange={e=>setAligned(e.target.checked)} required/> This CSV matches the reference geometry and units.</label>}
            <button className="button primary" type="submit" disabled={busy||verifying||!info||!file||(isCsv&&!aligned)}>
              Compare uploaded data
            </button>
          </form>
          {busy&&<p role="status">Comparing surface-density maps…</p>}
          {error&&<p className="matcher-error" role="alert">{error}</p>}
          <details className="matcher-sim-options">
            <summary>Use a local simulation</summary>
          <form className="matcher-run-form" onSubmit={e=>{
            e.preventDefault();
            const query=new URLSearchParams({sigma,seed});
            void run(()=>request('/api/matcher/generate?'+query,{method:'POST'}));
          }}>
            <div className="field"><label htmlFor="reference-cross-section">Cross-section (cm²/g)</label>
              <input id="reference-cross-section" type="number" min={0} max={5} step="any" required value={sigma} disabled={busy||verifying}
                aria-describedby="generated-cross-section-note" onChange={e=>setSigma(e.target.value)}/>
              <small id="generated-cross-section-note" className="muted">Enter 0–5. Zero uses CDM.</small>
            </div>
            <label className="field"><span>Seed</span>
              <input type="number" min={3000} max={2**32-1} step={1} required value={seed} disabled={busy||verifying}
                onChange={e=>setSeed(e.target.value)}/>
            </label>
            <button className="button" type="submit" disabled={busy||verifying||!info}>
              Simulate and compare
            </button>
          </form>
          <button className="button" disabled={busy||verifying||!info||!runId} onClick={()=>void run(async()=>{
            const response=await request('/api/matcher/runs/'+runId+'/reference');
            return submitReference(await response.text());
          })}>Use current run</button>
          </details>
        </div>
      </section>
    </aside>
    <div className="projection-results">
      <section className="panel">
        <div className="panel-heading"><h2>Candidate ranking</h2></div>
        {result?<div className="workspace-form matcher-ranking">
          <div className="matcher-source"><p>{result.reference.source}</p>
            <button className="button" onClick={()=>downloadReference(result.reference)}>Download reference JSON</button>
          </div>
          {result.known_sigma!==undefined&&<p>Reference cross-section <strong>{result.known_sigma} cm²/g</strong>{result.known_sigma===0?' (CDM)':''}</p>}
          {result.in_domain&&<details className="matcher-sim-options">
            <summary>Verify a model proposal in C</summary>
            <div className="matcher-run-form">
              <label className="field"><span>Proposal model</span><select value={verifyMethod} disabled={verifying}
                onChange={e=>setVerifyMethod(e.target.value as typeof verifyMethod)}>
                <option value="existing">Existing matcher</option><option value="tabpfn">Evaluated TabPFN v2</option>
              </select></label>
              <button className="button" disabled={verifying||busy} onClick={()=>void verify()}>{verifying?'Running C checks…':'Run verification'}</button>
              {verifyError&&<p role="alert" className="matcher-error">{verifyError}</p>}
              {verification&&<div>
                <p>Proposed σ/m {verification.cross_section_cm2_g} cm²/g · C validation {verification.validation.status}</p>
                <p>Map RMSE {verification.rmse.toExponential(3)} {verification.rmse_unit}</p>
                {verification.validation.failed.length>0&&<p className="matcher-error">Failed checks: {verification.validation.failed.join(', ')}</p>}
                <p className="muted">Research record {verification.record_id}</p>
              </div>}
            </div>
          </details>}
          {!result.in_domain&&<p className="matcher-error" role="status">This map falls outside the training feature range. The ranking uses RMSE.</p>}
          <div className="matcher-table"><table><thead><tr><th>Candidate</th><th>AI score</th><th>RMSE (M☉/kpc²)</th><th>RMSE rank</th></tr></thead>
            <tbody>{result.candidates.map(row=><tr key={row.sigma} className={candidate?.sigma===row.sigma?'selected':''}>
              <td><button className="candidate-button" aria-pressed={candidate?.sigma===row.sigma} onClick={()=>setSelected(row.sigma)}>{modelName(row.sigma)}</button></td>
              <td>{row.score===null?'—':<div className="score"><span className="score-track" aria-hidden="true"><i style={{width:(100*row.score)+'%'}}/></span>{fmt(100*row.score,1)}%</div>}</td>
              <td>{row.rmse.toExponential(3)}</td><td>{row.rmse_rank}</td>
            </tr>)}</tbody></table></div>
        </div>:<div className="workspace-form matcher-empty">
          
          <p>Upload a reference map to see the model rankings and compare the mass distributions.</p>
        </div>}
      </section>
      {result&&candidate&&<div className="matcher-maps">
        <section className="panel"><div className="panel-heading"><h2>Reference</h2></div><HeatMap data={result.reference} maxValue={mapScale}/></section>
        <section className="panel"><div className="panel-heading"><h2>{modelName(candidate.sigma)} mean map</h2></div><HeatMap data={map} maxValue={mapScale}/></section>
        <section className="panel"><div className="panel-heading"><h2>Candidate − reference</h2></div><HeatMap data={residual} residual/></section>
      </div>}
      {result&&<p className="matcher-note muted">The candidate maps are averages over training runs. AI scores rank the benchmark settings at 0, 1, and 5 cm²/g. Comparison with telescope observations requires a model of how the instrument measures mass.</p>}
    </div>
  </div>;
}
