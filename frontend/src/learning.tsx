import {useState} from 'react';
import {fmt, type Config, type Stats} from './model';

export type ClosestApproach = {time: number; separation: number; passed: boolean};

export function findClosestApproach(history: Stats[]): ClosestApproach | null {
  if (history.length < 3) return null;
  let minIdx = 0;
  for (let i = 1; i < history.length; i++) {
    if (history[i].separation < history[minIdx].separation) minIdx = i;
  }
  const latest = history.at(-1)!;
  const minPt = history[minIdx];
  const passed = minIdx > 0 && minIdx < history.length - 1 && latest.separation > minPt.separation + 40;
  return passed ? {time: minPt.time, separation: minPt.separation, passed: true} : null;
}

export function GuidedLesson({
  history, stats, config, live, onPlay,
}: {
  history: Stats[]; stats?: Stats; config: Config; live: boolean; onPlay: () => void;
}) {
  const [guess, setGuess] = useState<'bounce' | 'stick' | 'pass' | null>(null);
  const closest = config.preset === 'collision' ? findClosestApproach(history) : null;
  const sepMpc = stats ? fmt(stats.separation / 1000, 2) : '—';
  const modelText = config.sigma > 0
    ? `Unlike CDM (gravity only), SIDM (σ/m = ${config.sigma} cm²/g) recorded ${fmt(stats?.scatter)} elastic scattering events exchanging momentum in the dense core`
    : 'CDM has zero self-interactions, so particles pass through each other via gravity alone';

  return <section className="panel guided-lesson" aria-label="Guided collision lesson">
    <div className="guided-row">
      <div className="guided-prompt">
        <strong>When two galaxy clusters collide, do their dark matter halos bounce, stick, or pass through?</strong>
        <div className="guided-choices" role="group" aria-label="Your prediction">
          {([['bounce','Bounce'],['stick','Stick'],['pass','Pass through']] as const).map(([key,label]) =>
            <button key={key} type="button" aria-pressed={guess === key}
              className={'guided-pill ' + (guess === key ? 'active' : '')}
              onClick={() => setGuess(key)}>{label}</button>)}
          <button type="button" className="button primary guided-play" onClick={onPlay}>
            {live ? 'Pause' : stats?.step ? 'Resume' : 'Play'}
          </button>
        </div>
      </div>
      <div className="guided-watch">
        <span>Watch halo distance</span>
        <strong>{config.preset === 'isolated' ? '—' : `${sepMpc} Mpc`}</strong>
        {closest && <small className="closest-badge">First closest approach: {fmt(closest.time)} Myr ({fmt(closest.separation / 1000, 2)} Mpc)</small>}
      </div>
    </div>
    {closest ? <p className="guided-outcome">
      <strong>Result from your run ({config.sigma > 0 ? 'SIDM' : 'CDM'}):</strong>{' '}
      The halos reached first closest approach at {fmt(closest.time)} Myr ({fmt(closest.separation / 1000, 2)} Mpc) and are now separated by {sepMpc} Mpc.{' '}
      {guess === 'pass' ? 'Your prediction matched the overall halo crossing! ' : guess ? `You guessed “${guess}”, but ` : ''}
      {modelText}.
    </p> : guess && <p className="guided-hint muted">
      Prediction saved ({guess === 'pass' ? 'Pass through' : guess === 'bounce' ? 'Bounce' : 'Stick'}). Press Play and watch the distance between halos as they cross first closest approach.
    </p>}
  </section>;
}

export type Experiment = {
  id: string;
  title: string;
  summary: string;
  objective: string;
  phenomena: string;
  question: string;
  answer: string;
  observe: string[];
  instructorNotes: string[];
  presetKey: string;
  params: Partial<Config>;
};

export const experiments: Experiment[] = [
  {
    id: 'head-on', title: 'Head-on collision',
    summary: 'Two equal-mass Plummer halos fall straight toward each other along one axis.',
    objective: 'Observe core passage, gravitational slowing, and symmetric post-passage shells.',
    phenomena: 'Collisionless gravity · tidal stripping · phase mixing',
    question: 'Do collisionless dark matter halos bounce off each other on first contact?',
    answer: 'No. In CDM, particles stream straight through each other under gravity alone and only decelerate because of the combined gravitational potential.',
    observe: ['Halo separation drops to a minimum near first passage.', 'Particles form symmetric outer shells after crossing.'],
    instructorNotes: ['Start paused to show the initial 4 Mpc separation.', 'Run past first passage and point out that particles interpenetrate without bouncing.'],
    presetKey: 'head', params: {preset: 'collision', ratio: 1, impact: 0, speed: 1000, sigma: 0, count: 3200},
  },
  {
    id: 'off-centre', title: 'Off-centre collision',
    summary: 'Adding an 850 kpc impact parameter introduces net orbital angular momentum.',
    objective: 'See how angular momentum creates curved tidal tails and longer orbital decay.',
    phenomena: 'Angular momentum · tidal bridges · orbital deflection',
    question: 'What changes when the impact parameter grows from 0 to 850 kpc?',
    answer: 'The halos swing past each other in curved arcs, producing asymmetric tidal tails and staying separated longer at closest approach.',
    observe: ['Compare the curved bridge with the head-on merger.', 'Enable Trails to trace orbital deflection.'],
    instructorNotes: ['Highlight the offset before pressing Play.', 'Pause near closest approach to show the tidal bridge connecting Halo A and Halo B.'],
    presetKey: 'offset', params: {preset: 'collision', ratio: 1, impact: 850, speed: 1000, sigma: 0, count: 3200},
  },
  {
    id: 'unequal', title: 'Unequal-mass merger',
    summary: 'A smaller satellite halo merges into a primary halo three times as massive.',
    objective: 'Understand asymmetric tidal disruption and dynamical friction.',
    phenomena: 'Mass ratio · tidal stripping · potential well depth',
    question: 'Which halo is disrupted more strongly during passage?',
    answer: 'The lower-mass secondary halo (Halo B) is stretched and stripped much more strongly by the deeper potential well of Halo A.',
    observe: ['Toggle Halo A / B visibility to isolate the stripped satellite.', 'Compare FoF group counts after passage.'],
    instructorNotes: ['Hide Halo A briefly after core passage so students see Halo B stretched into a stream.'],
    presetKey: 'unequal', params: {preset: 'collision', ratio: 0.33, impact: 400, speed: 900, sigma: 0, count: 3200},
  },
  {
    id: 'cdm-sidm', title: 'CDM vs SIDM',
    summary: 'Enable elastic self-interactions (σ/m = 1.5 cm²/g) so particles exchange momentum in dense cores.',
    objective: 'Contrast collisionless gravity with local dark matter scattering.',
    phenomena: 'Self-interacting dark matter · elastic scattering · core heating',
    question: 'Where do most SIDM scattering events take place?',
    answer: 'In the overlapping high-density cores during passage, where both particle density and relative velocity peak.',
    observe: ['Watch cumulative scattering jump around closest approach.', 'Open Comparison Lab for synchronized side-by-side CDM vs SIDM.'],
    instructorNotes: ['Run CDM first, note zero scattering, then switch directly to this preset and compare the scattering counter.'],
    presetKey: 'head', params: {preset: 'collision', ratio: 1, impact: 0, speed: 1000, sigma: 1.5, count: 3200},
  },
  {
    id: 'cross-section', title: 'Cross-section (σ/m)',
    summary: 'Raise σ/m to 4 cm²/g to test strong scattering and inspect optical depth.',
    objective: 'See how scattering probability grows with σ/m and when Δt must shrink.',
    phenomena: 'Scattering rate · optical depth · timestep accuracy',
    question: 'What numerical warning matters most at high σ/m?',
    answer: 'Per-step optical depth can exceed 0.1, meaning multiple scatterings per step become likely unless Δt is lowered.',
    observe: ['Check the optical depth warning in telemetry.', 'Toggle Spatial Hash to see the local smoothing cell stencil.'],
    instructorNotes: ['Use this preset to discuss numerical convergence and why timestep choice matters in Monte Carlo SIDM.'],
    presetKey: 'head', params: {preset: 'collision', ratio: 1, impact: 0, speed: 1000, sigma: 4.0, count: 3200},
  },
  {
    id: 'velocity', title: 'Relative velocity',
    summary: 'Double the initial approach speed to 2,000 km/s.',
    objective: 'Distinguish fast unbound flybys from slower gravitational mergers.',
    phenomena: 'Kinetic vs potential energy · escape velocity',
    question: 'Does a higher collision speed make the halos merge faster?',
    answer: 'No. Greater kinetic energy resists gravitational binding, so the halos pass quickly and separate farther afterward.',
    observe: ['Track how rapidly separation rebounds after minimum.', 'Compare passage duration with the 1,000 km/s run.'],
    instructorNotes: ['Ask students to predict whether higher speed helps or prevents a merger before pressing Play.'],
    presetKey: 'head', params: {preset: 'collision', ratio: 1, impact: 0, speed: 2000, sigma: 0, count: 3200},
  },
  {
    id: 'impact', title: 'Impact parameter',
    summary: 'A wide 1,600 kpc offset produces a glancing encounter with weak core overlap.',
    objective: 'See why large impact parameters suppress both disruption and SIDM scattering.',
    phenomena: 'Glancing flyby · low core density overlap',
    question: 'How does a large impact parameter affect SIDM scattering?',
    answer: 'With little core overlap, local density stays low and scattering events fall sharply compared to a head-on pass.',
    observe: ['Compare cumulative scatter counts against the head-on SIDM run.'],
    instructorNotes: ['Use a single pass to connect geometry (impact parameter) directly to physical interaction probability.'],
    presetKey: 'offset', params: {preset: 'collision', ratio: 1, impact: 1600, speed: 1000, sigma: 1.5, count: 3200},
  },
];

export function UnderstandPhysics({
  experiment, stats, config, onSelectExperiment,
}: {
  experiment: Experiment;
  stats?: Stats;
  config: Config;
  onSelectExperiment: (exp: Experiment) => void;
}) {
  const [revealed, setRevealed] = useState(false);
  const isSidm = config.sigma > 0;
  const display = isSidm && !experiment.params.sigma
    ? experiments.find(e => e.id === (config.sigma >= 3 ? 'cross-section' : 'cdm-sidm')) ?? experiment
    : experiment;

  return <section className="panel understand-panel">
    <div className="panel-heading">
      <h2>Understand the physics</h2>
      <span className="understand-tag">{display.phenomena}</span>
      <select className="understand-select" aria-label="Choose guided experiment"
        value={display.id}
        onChange={e => {
          const found = experiments.find(x => x.id === e.target.value);
          if (found) { setRevealed(false); onSelectExperiment(found); }
        }}>
        {experiments.map(exp => <option key={exp.id} value={exp.id}>{exp.title}</option>)}
      </select>
    </div>
    <div className="understand-grid">
      <div className="understand-col">
        <h3>What is happening</h3>
        <p>{display.summary}</p>
        <p className="muted" style={{marginTop: 6}}>{display.objective}</p>
      </div>
      <div className="understand-col">
        <h3>What to observe</h3>
        <ul>{display.observe.map((item, i) => <li key={i}>{item}</li>)}</ul>
        {stats && <p className="understand-live">
          Live: {isSidm ? `SIDM (σ/m=${config.sigma})` : 'CDM'} · {stats.step} steps · {stats.scatter} scatter events · {stats.groups} FoF groups
        </p>}
      </div>
      <div className="understand-col">
        <h3>Predict before you run</h3>
        <p>{display.question}</p>
        <button type="button" className="button" style={{marginTop: 8}} onClick={() => setRevealed(r => !r)}>
          {revealed ? 'Hide explanation' : 'Reveal explanation'}
        </button>
        {revealed && <p className="lesson-answer">{display.answer}</p>}
      </div>
    </div>
  </section>;
}

export function EducatorDeck({
  experiment, onSelectExperiment, onExport,
}: {
  experiment: Experiment;
  onSelectExperiment: (exp: Experiment) => void;
  onExport: () => void;
}) {
  const [showAnswer, setShowAnswer] = useState(false);

  return <section className="panel educator-deck">
    <div className="panel-heading">
      <h2>Classroom presenter guide</h2>
      <div className="educator-pills">
        {experiments.map(exp => <button key={exp.id} type="button"
          className={'educator-pill ' + (exp.id === experiment.id ? 'active' : '')}
          onClick={() => { setShowAnswer(false); onSelectExperiment(exp); }}>
          {exp.title}
        </button>)}
      </div>
      <button type="button" className="button" style={{marginLeft: 'auto'}} onClick={onExport}>Export summary</button>
    </div>
    <div className="understand-grid">
      <div className="understand-col">
        <h3>Teaching objective</h3>
        <p>{experiment.objective}</p>
        <p className="muted" style={{marginTop: 6}}>{experiment.phenomena}</p>
      </div>
      <div className="understand-col">
        <h3>Instructor notes</h3>
        <ul>{experiment.instructorNotes.map((note, i) => <li key={i}>{note}</li>)}</ul>
      </div>
      <div className="understand-col">
        <h3>Class discussion prompt</h3>
        <p>{experiment.question}</p>
        <button type="button" className="button" style={{marginTop: 8}} onClick={() => setShowAnswer(v => !v)}>
          {showAnswer ? 'Hide answer' : 'Reveal answer to class'}
        </button>
        {showAnswer && <p className="lesson-answer">{experiment.answer}</p>}
      </div>
    </div>
  </section>;
}
