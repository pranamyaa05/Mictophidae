export type Config = {
  count: number; preset: 'collision' | 'isolated'; solver: 'tree' | 'direct'; seed: number;
  primary: number; ratio: number; scale: number; separation: number; speed: number;
  impact: number; dt: number; softening: number; theta: number; sigma: number;
  smoothing: number; link: number; leaf: number; depth: number;
  adaptive: boolean; min_dt: number; eta: number;
};
export const defaults: Config = {
  count: 3200, preset: 'collision', solver: 'tree', seed: 42, primary: 1000, ratio: 1,
  scale: 420, separation: 4000, speed: 1000, impact: 0, dt: 4, softening: 35,
  theta: .5, sigma: 0, smoothing: 120, link: 125, leaf: 8, depth: 20,
  adaptive: false, min_dt: .25, eta: .08,
};
export type Stats = Record<'time' | 'separation' | 'energy' | 'kinetic' | 'potential' | 'momentum' |
  'angular' | 'drift' | 'virial' | 'max_pair_probability' | 'max_particle_optical_depth' |
  'step' | 'scatter' | 'nodes' | 'opened' | 'accepted' | 'pushes' | 'pops' | 'interactions' |
  'cells' | 'collisions' | 'candidates' | 'pairs' | 'groups' | 'largest' | 'depth' |
  'tree_ms' | 'force_ms' | 'last_dt' | 'heap_builds' | 'heap_peeks', number>;
export type Frame = {stats: Stats; particles: Float32Array; boxes: Float32Array};
export type ParticleInfo = {
  id: number; halo_id: number; mass_msun: number;
  position_kpc: number[]; velocity_km_s: number[]; acceleration_kpc_myr2: number[];
  time_myr: number; step: number;
};
export type MapData = {
  values: number[]; bins: number; radius: number; step: number; unit: string;
  axis: number; time: number; settings: Config;
};
export const fmt = (value: number | undefined, digits = 0) => value == null ? '—' : value.toLocaleString('en-US', {
  maximumFractionDigits: digits, minimumFractionDigits: digits,
});
export async function request(url: string, options?: RequestInit) {
  const response = await fetch(url, options);
  if (!response.ok) {
    const body = await response.json().catch(() => null);
    const detail = body?.detail;
    throw new Error(typeof detail === 'string' ? detail : Array.isArray(detail) ?
      detail.map((item: {loc: string[]; msg: string}) => item.loc.at(-1) + ' ' + item.msg).join('. ') :
      'The simulation server returned ' + response.status + '.');
  }
  return response;
}
export async function getFrame(id: string, steps: number, boxes: boolean, octreeDepth = 3): Promise<Frame> {
  const response = await request('/api/runs/' + id + '/frame?steps=' + steps + '&show_boxes=' + boxes + '&octree_depth=' + octreeDepth, {method:'POST'});
  const buffer = await response.arrayBuffer();
  const length = new DataView(buffer).getUint32(0, true);
  const header = JSON.parse(new TextDecoder().decode(new Uint8Array(buffer, 4, length)));
  return {
    stats: header.stats, particles: new Float32Array(buffer, 4 + length, 4 * header.count),
    boxes: new Float32Array(buffer, 4 + length + 16 * header.count, 4 * header.boxes),
  };
}
