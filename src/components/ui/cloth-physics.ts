/** Membrane simulation adapted from the supplied ClothWorksGallery. */
export const SEG_X = 16;
export const SEG_Y = 18;
export function edgeWeight(u: number, v: number) {
  const x = Math.abs(u - 0.5) * 2,
    y = Math.abs(v - 0.5) * 2;
  return Math.min(1, 0.78 * Math.pow(x, 1.4) + 0.32 * y * y);
}
export type ClothInput = {
  w: number;
  h: number;
  vx: number;
  ax: number;
  t: number;
  seed: number;
  hx: number;
  hy: number;
  hf: number;
  hvx: number;
  hvy: number;
  axis?: "x" | "y";
};
export class Cloth {
  n = (SEG_X + 1) * (SEG_Y + 1);
  off = new Float32Array(this.n * 3);
  vel = new Float32Array(this.n * 3);
  k = new Float32Array(this.n);
  e = new Float32Array(this.n);
  u = new Float32Array(this.n);
  v = new Float32Array(this.n);
  lap = new Float32Array(this.n * 3);
  awake = 0;
  constructor() {
    for (let j = 0; j <= SEG_Y; j++)
      for (let i = 0; i <= SEG_X; i++) {
        const p = j * (SEG_X + 1) + i,
          u = i / SEG_X,
          v = j / SEG_Y,
          e = edgeWeight(u, v);
        this.u[p] = u;
        this.v[p] = v;
        this.e[p] = e;
        this.k[p] = 150 * (1 - 0.88 * e);
      }
  }
  step(dt: number, s: ClothInput) {
    const { off, vel, lap, k, e, u, v } = this,
      W = SEG_X + 1;
    const speed = Math.min(Math.abs(s.vx), 4200),
      dir = s.vx < 0 ? -1 : 1;
    for (let j = 0; j <= SEG_Y; j++)
      for (let i = 0; i <= SEG_X; i++) {
        const p = j * W + i;
        for (let c = 0; c < 3; c++) {
          let sum = 0,
            deg = 0;
          if (i > 0) {
            sum += off[(p - 1) * 3 + c];
            deg++;
          }
          if (i < SEG_X) {
            sum += off[(p + 1) * 3 + c];
            deg++;
          }
          if (j > 0) {
            sum += off[(p - W) * 3 + c];
            deg++;
          }
          if (j < SEG_Y) {
            sum += off[(p + W) * 3 + c];
            deg++;
          }
          lap[p * 3 + c] = sum - deg * off[p * 3 + c];
        }
      }
    let energy = 0;
    const hr2 = (s.w * 0.32) ** 2;
    for (let p = 0; p < this.n; p++) {
      const ep = e[p],
        q = p * 3;
      let ax = -k[p] * off[q] + 560 * lap[q] - 4.4 * vel[q];
      let ay = -k[p] * off[q + 1] + 560 * lap[q + 1] - 4.4 * vel[q + 1];
      let az = -k[p] * off[q + 2] + 560 * lap[q + 2] - 4.4 * vel[q + 2];
      const drag = (-1.3 * s.vx - 0.12 * s.ax) * ep;
      if (s.axis === "y") ay += drag;
      else ax += drag;
      const flutter = 0.35 * speed * ep * Math.sin(u[p] * 5.2 + s.t * 7 + s.seed);
      if (s.axis === "y") ax += flutter;
      else ay += flutter;
      az +=
        6.5 *
        speed *
        ep *
        Math.sin(5.4 * u[p] * dir + 2.2 * v[p] - s.t * 9.5 + s.seed) *
        (s.w / 260);
      az += 1.1 * s.vx * (u[p] - 0.5) * 2;
      if (s.hf > 0) {
        const dx = (u[p] - 0.5) * s.w - s.hx,
          dy = (0.5 - v[p]) * s.h - s.hy,
          d2 = (dx * dx + dy * dy) / hr2;
        if (d2 < 6) {
          const g = Math.exp(-d2) * (0.35 + ep);
          ax += s.hvx * 7.5 * g;
          ay += s.hvy * 7.5 * g;
          az += s.hf * g * Math.sin(Math.sqrt(d2) * 5 - s.t * 13);
        }
      }
      vel[q] += ax * dt;
      vel[q + 1] += ay * dt;
      vel[q + 2] += az * dt;
      energy += vel[q] ** 2 + vel[q + 1] ** 2 + vel[q + 2] ** 2;
    }
    const lim = s.w * 0.2;
    for (let q = 0; q < this.n * 3; q++) {
      let o = off[q] + vel[q] * dt;
      if (o > lim) {
        o = lim;
        vel[q] *= 0.5;
      } else if (o < -lim) {
        o = -lim;
        vel[q] *= 0.5;
      }
      off[q] = o;
      energy += o * o * 0.5;
    }
    this.awake = energy / this.n;
  }
  settle() {
    this.off.fill(0);
    this.vel.fill(0);
    this.awake = 0;
  }
}
