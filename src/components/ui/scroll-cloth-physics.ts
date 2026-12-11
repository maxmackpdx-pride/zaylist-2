import { Cloth, type ClothInput, SEG_X } from "./cloth-physics";

export const TOP_RIGIDITY = 1;
export const BOTTOM_RIGIDITY = 0.3;
export function rigidityAt(v: number) {
  return TOP_RIGIDITY - (TOP_RIGIDITY - BOTTOM_RIGIDITY) * Math.max(0, Math.min(1, v)) ** 1.35;
}
/** The gallery membrane with an attached upper hem and a gently flexible lower hem. */
export class ScrollCloth extends Cloth {
  constructor() {
    super();
    for (let i = 0; i < this.n; i++) {
      const rigidity = rigidityAt(this.v[i]);
      this.e[i] *= 1 - rigidity;
      this.k[i] = 90 + 210 * rigidity;
    }
  }
  step(dt: number, input: ClothInput) {
    super.step(dt, { ...input, axis: "y" });
    for (let i = 0; i < this.n; i++) {
      for (let c = 0; c < 3; c++) {
        const q = i * 3 + c;
        // Restrained enough for small, readable flyers: at most 6% depth / 3% travel.
        const limit = input.w * (c === 2 ? 0.06 : 0.03) * (1 - rigidityAt(this.v[i]));
        const value = Math.max(-limit, Math.min(limit, this.off[q]));
        if (value !== this.off[q]) this.vel[q] *= 0.4;
        this.off[q] = value;
      }
      if (i <= SEG_X) {
        this.off.fill(0, i * 3, i * 3 + 3);
        this.vel.fill(0, i * 3, i * 3 + 3);
      }
    }
  }
}
export const clamp = (v: number, lo: number, hi: number) => Math.max(lo, Math.min(hi, v));
/** Scroll-only impulse; holding a stationary finger never creates a scroll force. */
export class ScrollImpulse {
  target = 0;
  velocity = 0;
  acceleration = 0;
  private position = 0;
  private sampleAt = 0;
  reset(position: number, now: number) {
    this.position = position;
    this.sampleAt = now;
    this.target = this.velocity = this.acceleration = 0;
  }
  sample(position: number, now: number) {
    const dt = clamp((now - this.sampleAt) / 1000, 0.016, 0.05);
    this.target = clamp((position - this.position) / dt, -2400, 2400);
    this.position = position;
    this.sampleAt = now;
  }
  step(dt: number, now: number) {
    if (now - this.sampleAt > 70) this.target *= Math.exp(-dt * 14);
    const previous = this.velocity;
    this.velocity += (this.target - this.velocity) * (1 - Math.exp(-dt * 13));
    this.acceleration = clamp((this.velocity - previous) / Math.max(0.001, dt), -9000, 9000);
  }
}
