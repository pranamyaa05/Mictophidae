import {useEffect,useState,type FormEvent} from 'react';
import {fmt,request} from './model';

type Evidence = {
  id:string; title:string; authors:string; url:string; date:string; version:string;
  quantities:string[]; units:string; assumptions:string; range:string; uncertainty:string;
  validation:string; summary:string;
};
type Benchmark = {
  simulation_runs_screened:number; simulation_runs_used:number; train_seeds:number; test_seeds:number;
  scope:string; results:Record<string,{correct:number; examples:number; brier?:number;
    inference_ms:number; fit_ms?:number; group_bootstrap_95:[number,number]}>;
};
type Answer = {
  method:string; answer?:string|null; evidence:Evidence[]; unsupported:string|null;
  verified_facts:Record<string,unknown>|null; simulation_model?:string|null;
};
type SurrogateModel = {available:boolean; summary:string|null; report:Record<string,unknown>|null};

function Source({item}:{item:Evidence}) {
  return <article className="source-entry">
    <h3><a href={item.url} target="_blank" rel="noreferrer">{item.title}</a></h3>
    <p className="muted">{item.authors} · {item.date} · {item.version}</p>
    <p>{item.summary}</p>
    <details>
      <summary>Source details</summary>
      <dl>
        <div><dt>Quantities and units</dt><dd>{item.quantities.join(', ')} · {item.units}</dd></div>
        <div><dt>Assumptions</dt><dd>{item.assumptions}</dd></div>
        <div><dt>Scope</dt><dd>{item.range}</dd></div>
        <div><dt>Uncertainty</dt><dd>{item.uncertainty}</dd></div>
        <div><dt>Validation status</dt><dd>{item.validation}</dd></div>
      </dl>
    </details>
  </article>;
}

export function Research({recordId}:{recordId:string}) {
  const [catalogue,setCatalogue]=useState<Evidence[]>([]);
  const [report,setReport]=useState<Benchmark|null>(null);
  const [surrogate,setSurrogate]=useState<SurrogateModel|null>(null);
  const [question,setQuestion]=useState('');
  const [record,setRecord]=useState(recordId);
  const [answer,setAnswer]=useState<Answer|null>(null);
  const [error,setError]=useState('');
  const [busy,setBusy]=useState(false);
  useEffect(()=>{
    const controller=new AbortController();
    void request('/api/research/evidence',{signal:controller.signal}).then(r=>r.json()).then(setCatalogue)
      .catch(e=>{if(!controller.signal.aborted)setError(e.message);});
    void request('/api/research/benchmark',{signal:controller.signal}).then(r=>r.json()).then(setReport)
      .catch(e=>{if(!controller.signal.aborted)setError(e.message);});
    void request('/api/research/model',{signal:controller.signal}).then(r=>r.json()).then(setSurrogate)
      .catch(()=>{});
    return ()=>controller.abort();
  },[]);
  async function ask(event:FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setBusy(true);setError('');setAnswer(null);
    try {
      const response=await request('/api/research/ask',{method:'POST',headers:{'Content-Type':'application/json'},
        body:JSON.stringify({text:question,record_id:record.trim()||null})});
      setAnswer(await response.json());
    } catch(e) {setError((e as Error).message);}
    finally {setBusy(false);}
  }
  return <div className="projection-results">
    <div className="secondary-grid research-layout">
      <section className="panel">
        <div className="panel-heading"><h2>Research assistant</h2></div>
        <form className="workspace-form" onSubmit={ask}>
          <label className="field"><span>Question</span><textarea value={question} onChange={e=>setQuestion(e.target.value)}
            required minLength={3} maxLength={1500} placeholder="What does this map tell me about the merger?"/></label>
          <label className="field"><span>Research record ID (optional)</span><input value={record} onChange={e=>setRecord(e.target.value)} maxLength={64}/></label>
          <button className="button primary" disabled={busy}>{busy?'Finding evidence…':'Find evidence'}</button>
          {error&&<p role="alert" className="matcher-error">{error}</p>}
        </form>
        {answer&&<div className="workspace-form">
          <p className="muted">Method: {answer.method}</p>
          {answer.answer&&<div className="lesson-answer" style={{whiteSpace:'pre-wrap'}}>{answer.answer}</div>}
          {answer.simulation_model&&<details><summary>Surrogate model summary (learn.py)</summary>
            <pre className="validation-report">{answer.simulation_model}</pre></details>}
          {answer.unsupported&&<p>{answer.unsupported}</p>}
          {answer.verified_facts&&<details open><summary>Recorded calculation results</summary>
            <pre className="validation-report">{JSON.stringify(answer.verified_facts,null,2)}</pre></details>}
          {answer.evidence.map(item=><Source key={item.id} item={item}/>)}
        </div>}
      </section>
      <section className="panel">
        <div className="panel-heading"><h2>Numerical AI benchmark</h2></div>
        {report&&<div className="workspace-form">
          <p>{report.simulation_runs_used} of {report.simulation_runs_screened} runs passed numerical screening. Training and testing used separate seed groups.</p>
          <div className="matcher-table"><table>
            <thead><tr><th>Method</th><th>Correct</th><th>Accuracy range*</th><th>Batch inference (ms)</th></tr></thead>
            <tbody>{Object.entries(report.results).map(([name,row])=><tr key={name}>
              <td>{name}</td><td>{row.correct}/{row.examples}</td>
              <td>{fmt(100*row.group_bootstrap_95[0])}–{fmt(100*row.group_bootstrap_95[1])}%</td><td>{fmt(row.inference_ms,2)}</td>
            </tr>)}</tbody>
          </table></div>
          <p className="muted">*95% bootstrap intervals resampling {report.test_seeds} held-out seed groups. {report.scope}. Batch timing comes from one CPU run.</p>
        </div>}
        <div className="workspace-form" style={{borderTop:'1px solid var(--edge)'}}>
          <h3>Simulation surrogate model (learn.py)</h3>
          {surrogate?.available
            ? <pre className="validation-report">{surrogate.summary}</pre>
            : <p className="muted">No trained surrogate report found yet. Run <code>python -m backend.learn --runs 100</code> locally to train ExtraTreesRegressor and populate this summary.</p>}
        </div>
      </section>
    </div>
    <section className="panel">
      <div className="panel-heading"><h2>Scientific evidence</h2></div>
      <div className="workspace-form evidence-list">{catalogue.map(item=><Source key={item.id} item={item}/>)}</div>
    </section>
  </div>;
}
