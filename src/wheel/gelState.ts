import type { MutableRefObject } from "react";
export interface GelState {
  disp: number; vel: number; target: number; moving: boolean; dragging: boolean;
  pulseAt: number; landedKey: string;
  landAts: Record<string, number>; sels: Record<string, number>;
  zdOff: number; azOff: number; hubGrey: number; hubOff: number; hubRain: number; zdW: number;
  flicker: number; glitchX: number; glitchY: number; press: number;
  wheelAcc: number; sheetVel: number;
  centreRx: number; centreRy: number; centreRad: number; centreAlpha: number;
}
export const newGelState = (): GelState => ({ disp: 0, vel: 0, target: 0, moving: false, dragging: false, pulseAt: 0, landedKey: "", landAts: {}, sels: {}, zdOff: 0, azOff: 0, hubGrey: 0, hubOff: 0, hubRain: 0, zdW: 0, flicker: 1, glitchX: 0, glitchY: 0, press: 0, wheelAcc: 0, sheetVel: 0, centreRx: 0, centreRy: 0, centreRad: 15.5, centreAlpha: 1 });
export type GelStateRef = MutableRefObject<GelState>;
