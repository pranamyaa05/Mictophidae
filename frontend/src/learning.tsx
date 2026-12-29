import {useState} from 'react';
import {defaults, type Config} from './model';

type Experiment = {
  id: string;
  title: string;
  summary: string;
  objective: string;
  question: string;
  answer: string;
  observe: string[];
  presetKey: string;
  params: Partial<Config>;
};

const experiments: Experiment[] = [
  {
    id: 'head-on', title: '1. Head-on halo collision',
    summary: 'Two equal-mass Plummer halos approach directly along a shared axis.',
    objective: 'Observe core passage, tidal stripping, and gravitational slowing.',
    question: 'Do collisionless dark matter halos bounce off each other on first contact?',
    answer: 'No. In CDM, particles pass straight through each other under gravity alone and only slow down because of gravitational attraction.',
    observe: ['Track halo separation falling to a minimum near first passage.', 'Notice particles forming symmetric shells after passage.'],
    presetKey: 'head', params: {preset: 'collision', ratio: 1, impact: 0, speed: 1000, sigma: 0, count: 3200},
  },
  {
    id: 'off-centre', title: '2. Off-centre collision',
    summary: 'A nonzero impact parameter gives the system net orbital angular momentum.',
    objective: 'See how angular momentum produces curved tidal tails instead of symmetric shells.',
    question: 'What happens to the trajectory when the impact parameter increases from 0 to 850 kpc?',
    answer: 'The halos swing past each other in curved arcs, producing asymmetric tidal bridges and staying separated longer.',
    observe: ['Compare the XY view with the head-on run.', 'Watch halo separation stay higher at closest approach.'],
    presetKey: 'offset', params: {preset: 'collision', ratio: 1, impact: 850, speed: 1000, sigma: 0, count: 3200},
  },
  {
    id: 'unequal', title: '3. Unequal-mass merger',
    summary: 'A smaller satellite halo merges into a halo three times as massive.',
    objective: 'Understand how mass ratio drives asymmetric disruption and dynamical friction.',
    question: 'Which halo experiences stronger tidal disruption during passage?',
    answer: 'The less massive secondary halo (Halo B) is stretched and disrupted much more strongly by the primary halo’s deeper potential well.',
    observe: ['Toggle Halo A / Halo B visibility to inspect the stripped satellite.', 'Check FoF group counts after passage.'],
    presetKey: 'unequal', params: {preset: 'collision', ratio: 0.33, impact: 400, speed: 900, sigma: 0, count: 3200},
  },
  {
    id: 'cdm-sidm', title: '4. CDM vs SIDM',
    summary: 'Introduce self-interactions (σ/m = 1.5 cm²/g) to see momentum exchange in dense cores.',
    objective: 'Distinguish collisionless gravity from isotropic elastic dark matter scattering.',
    question: 'Where are SIDM scattering events most frequent?',
    answer: 'Inside the overlapping high-density central cores, where local particle density and relative velocity peak.',
    observe: ['Open the Comparison Lab for synchronized side-by-side CDM vs SIDM.', 'Watch cumulative scattering events jump during core passage.'],
    presetKey: 'head', params: {preset: 'collision', ratio: 1, impact: 0, speed: 1000, sigma: 1.5, count: 3200},
  },
  {
    id: 'cross-section', title: '5. Effect of cross-section',
    summary: 'Stronger self-interaction cross-section (σ/m = 4 cm²/g) amplifies core scattering.',
    objective: 'Test how scattering probability scales with σ/m and monitor optical depth.',
    question: 'What numerical warning becomes important at high σ/m?',
    answer: 'Per-step optical depth can exceed 0.1, meaning multiple scatterings per step become likely unless Δt is reduced.',
    observe: ['Check the telemetry panel for the optical depth indicator.', 'Compare scatter counts with σ/m = 1.5 cm²/g.'],
    presetKey: 'head', params: {preset: 'collision', ratio: 1, impact: 0, speed: 1000, sigma: 4.0, count: 3200},
  },
  {
    id: 'velocity', title: '6. Effect of collision velocity',
    summary: 'Double the initial relative speed to 2,000 km/s.',
    objective: 'Compare high-speed flybys against slower bound mergers.',
    question: 'Does a higher relative speed make the halos more likely to merge quickly?',
    answer: 'No. Higher kinetic energy overcomes mutual gravitational attraction more easily, shortening passage duration and favouring escape.',
    observe: ['Watch separation rebound quickly after core passage.', 'Compare energy drift across the faster encounter.'],
    presetKey: 'head', params: {preset: 'collision', ratio: 1, impact: 0, speed: 2000, sigma: 0, count: 3200},
  },
  {
    id: 'impact', title: '7. Effect of impact parameter',
    summary: 'A wide 1,600 kpc offset produces a glancing gravitational flyby.',
    objective: 'Observe weak tidal distortion versus direct core overlap.',
    question: 'How does a large impact parameter affect SIDM scattering?',
    answer: 'With little core overlap, local density stays low and SIDM scattering drops dramatically compared to a head-on merger.',
    observe: ['Switch between Front and Top camera presets to see the wide arc.', 'Enable particle trails to follow orbital deflection.'],
    presetKey: 'offset', params: {preset: 'collision', ratio: 1, impact: 1600, speed: 1000, sigma: 1.5, count: 3200},
  },
  {
    id: 'resolution', title: '8. Effect of particle count',
    summary: 'Increase resolution to 6,400 particles to inspect shot-noise reduction.',
    objective: 'Relate finite-N sampling noise to simulation cost and tree walk time.',
    question: 'What happens to runtime and octree nodes as particle count doubles?',
    answer: 'Both octree node count and Barnes–Hut force evaluation time grow roughly as N log N, while density maps become noticeably smoother.',
    observe: ['Open Inspect diagnostics to compare tree build and force walk ms.', 'Toggle Octree boundaries (L3) to see finer subdivision.'],
    presetKey: 'head', params: {preset: 'collision', ratio: 1, impact: 0, speed: 1000, sigma: 0, count: 6400},
  },
];

export function LearningLab({onLaunch}: {onLaunch: (config: Config, presetKey: string) => void}) {
  const [selected, setSelected] = useState(experiments[0].id);
  const [revealed, setRevealed] = useState<Record<string, boolean>>({});
  const [educator, setEducator] = useState(false);
  const exp = experiments.find(e => e.id === selected) ?? experiments[0];

  function exportLesson() {
    const payload = {platform: 'Myctophidae', mode: educator ? 'educator' : 'student', experiment: exp};
    const href = URL.createObjectURL(new Blob([JSON.stringify(payload, null, 2)], {type: 'application/json'}));
    const a = document.createElement('a'); a.href = href; a.download = `myctophidae-lesson-${exp.id}.json`; a.click();
    setTimeout(() => URL.revokeObjectURL(href), 1000);
  }

  return <div className={'learning-lab ' + (educator ? 'educator-mode' : '')}>
    <div className="learning-toolbar">
      <div className="segments" style={{maxWidth: 260}}>
        <button type="button" aria-pressed={!educator} onClick={() => setEducator(false)}>Student guide</button>
        <button type="button" aria-pressed={educator} onClick={() => setEducator(true)}>Educator mode</button>
      </div>
      <button className="button" onClick={exportLesson}>Export lesson JSON</button>
    </div>
    <div className="learning-grid">
      <section className="panel learning-list">
        <div className="panel-heading"><h2>{educator ? 'Classroom demos' : 'Guided experiments'}</h2></div>
        <div className="lesson-items">
          {experiments.map(item => <button key={item.id} type="button" className={'lesson-item ' + (item.id === selected ? 'active' : '')}
            onClick={() => setSelected(item.id)}>
            <strong>{item.title}</strong>
            <span>{item.params.sigma ? `SIDM σ/m=${item.params.sigma}` : 'CDM'} · {item.params.count} particles</span>
          </button>)}
        </div>
      </section>
      <section className="panel learning-detail">
        <div className="panel-heading">
          <h2>{exp.title}</h2>
          <button className="button primary" style={{marginLeft: 'auto'}}
            onClick={() => onLaunch({...defaults, ...exp.params}, exp.presetKey)}>Launch in Simulation</button>
        </div>
        <div className="workspace-form">
          <p className="lesson-summary">{exp.summary}</p>
          <div className="lesson-block"><h3>Learning objective</h3><p className="muted">{exp.objective}</p></div>
          <div className="lesson-block">
            <h3>Parameters</h3>
            <div className="param-pills">
              <span>{exp.params.sigma ? `SIDM σ/m = ${exp.params.sigma} cm²/g` : 'CDM (σ/m = 0)'}</span>
              <span>v = {exp.params.speed} km/s</span>
              <span>b = {exp.params.impact} kpc</span>
              <span>ratio = {exp.params.ratio}</span>
              <span>N = {exp.params.count}</span>
            </div>
          </div>
          <div className="lesson-block">
            <h3>Prediction question</h3>
            <p>{exp.question}</p>
            <button type="button" className="button" style={{marginTop: 8}}
              onClick={() => setRevealed(r => ({...r, [exp.id]: !r[exp.id]}))}>
              {revealed[exp.id] ? 'Hide explanation' : 'Reveal explanation'}
            </button>
            {revealed[exp.id] && <p className="lesson-answer">{exp.answer}</p>}
          </div>
          <div className="lesson-block">
            <h3>What to observe</h3>
            <ul className="lesson-observations">{exp.observe.map((line, i) => <li key={i}>{line}</li>)}</ul>
          </div>
        </div>
      </section>
    </div>
  </div>;
}
