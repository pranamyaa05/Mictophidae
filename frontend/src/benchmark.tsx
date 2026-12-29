import {useEffect,useRef,useState} from 'react';

export function Benchmark({report}:{report:string}) {
  const container=useRef<HTMLDivElement>(null);
  const [failed,setFailed]=useState(false);
  const [ready,setReady]=useState(false);
  async function download() {
    const {default:plotly}=await import('plotly.js-basic-dist-min');
    if(container.current) await plotly.downloadImage(container.current,
      {format:'png',filename:'gravity-benchmark',scale:3});
  }
  useEffect(()=>{
    const target=container.current!;
    const matches=[...report.matchAll(/(\d+) particles: force error ([\d.]+)% \| tree ([\d.]+) ms \+ force ([\d.]+) ms \| direct ([\d.]+) ms/g)];
    if(!matches.length) return;
    const counts=matches.map(m=>Number(m[1]).toLocaleString());
    let cancelled=false;
    let release=()=>{};
    import('plotly.js-basic-dist-min').then(({default:plotly})=>{
      if(cancelled) return;
      release=()=>plotly.purge(target);
      const traces=[
        {type:'bar',name:'Barnes–Hut build + walk',x:counts,y:matches.map(m=>Number(m[3])+Number(m[4])),marker:{color:'#73cedf'},hovertemplate:'%{y:.2f} ms<extra>%{fullData.name}</extra>'},
        {type:'bar',name:'Direct gravity',x:counts,y:matches.map(m=>Number(m[5])),marker:{color:'#efbc75'},hovertemplate:'%{y:.2f} ms<extra>%{fullData.name}</extra>'},
      ];
      const axis={gridcolor:'#293947',zerolinecolor:'#384c5d',automargin:true};
      return plotly.newPlot(target,traces,{
        paper_bgcolor:'#111b25',plot_bgcolor:'#111b25',font:{color:'#dceaf2',size:11},
        margin:{l:65,r:22,t:26,b:76},barmode:'group',bargap:.28,
        xaxis:{...axis,title:{text:'Particles'},type:'category'},yaxis:{...axis,title:{text:'Force computation (ms)'}},
        legend:{orientation:'h',x:0,y:1.12},hovermode:'closest',
      },{responsive:true,displayModeBar:false}).then(()=>{if(!cancelled)setReady(true);});
    }).catch(()=>{if(!cancelled)setFailed(true);});
    return ()=>{cancelled=true;release();};
  },[report]);
  return <>{failed&&<p role="status">Plot unavailable. The measured timings are listed below.</p>}<div className="benchmark" ref={container} aria-label="Measured gravity runtime comparison"/>
    {ready&&<div><button type="button" className="button" onClick={()=>void download()}>Download chart PNG</button></div>}</>;
}
