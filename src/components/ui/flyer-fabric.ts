// Two coupled chains of fabric down the left and right seams. Each segment
// stores its bend angle and angular velocity. The pinned seam never moves.
export const bands = 9;
const points = (bands + 1) * 2;
const freedomAt = Array.from({length: bands + 1}, (_, j) => 0.7 * (j / bands) ** 1.35);
export class FlyerFabric {
  readonly angle = new Float64Array(points);
  readonly velocity = new Float64Array(points);
  readonly x = new Float64Array(points);
  readonly y = new Float64Array(points);
  constructor(readonly seed: number) {}

  step(dt: number, wind: number, time: number, brush: number, contact: number) {
    let active = false;
    for (let j = 1; j <= bands; j++) {
      const v = j / bands, freedom = freedomAt[j];
      const push = brush > 0.01 ? brush * Math.exp(-12 * (v - contact) ** 2) : 0;
      for (let edge = 0; edge < 2; edge++) {
        const i = j * 2 + edge, a = this.angle[i];
        const across = this.angle[j * 2 + 1 - edge];
        const above = this.angle[i - 2], below = this.angle[Math.min(bands, j + 1) * 2 + edge];
        const gust = Math.sin(time * 8.5 - v * 7.4 + this.seed + edge * 1.6);
        const lift = Math.max(0, wind) * (42 + 30 * gust);
        const press = Math.max(0, -wind) * (-5 + 21 * gust);
        const torque = freedom * (1.08 * (lift + press) + push)
          + 155 * (above + below - 2 * a) + 11 * (across - a)
          - (29 + 32 * (1 - v)) * a - 6.7 * this.velocity[i];
        this.velocity[i] += dt * torque;
      }
    }
    for (let i = 2; i < points; i++) {
      this.angle[i] = Math.max(-0.48, Math.min(0.95, this.angle[i] + dt * this.velocity[i]));
      active ||= Math.abs(this.angle[i]) > 0.001 || Math.abs(this.velocity[i]) > 0.006;
    }
    return active;
  }

  project(w: number, h: number) {
    for (let side = 0; side < 2; side++) {
      let y = 0, z = 0, x = side * w;
      for (let j = 0; j <= bands; j++) {
        const i = 2 * j + side;
        if (j) {
          const a = this.angle[i];
          // Conserve the length down the seam. A rising hem shortens in
          // projection and the wall stops a wrinkle travelling behind it.
          const dz = Math.max(-z, Math.sin(a) * h / bands);
          y += Math.sqrt(Math.max(0, (h / bands) ** 2 - dz ** 2));
          z += dz;
          x += (this.angle[j * 2] - this.angle[j * 2 + 1]) * h / bands * 0.35;
        }
        const perspective = 560 / (560 - Math.min(220, z));
        this.x[i] = (x - w / 2) * perspective + w / 2;
        this.y[i] = y - z * 0.16;
      }
    }
  }
  reset() { this.angle.fill(0); this.velocity.fill(0); }
}
