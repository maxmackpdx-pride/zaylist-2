// Sound + haptics for the wheel demo. Synthesized with Web Audio.
let ac = null, master = null;
export function unlock() {
  if (!ac) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    ac = new AC();
    master = ac.createGain(); master.gain.value = 0.5;
    const comp = ac.createDynamicsCompressor();
    master.connect(comp); comp.connect(ac.destination);
  }
  if (ac.state === "suspended") void ac.resume().catch(() => {});
}
const ready = () => ac && ac.state === "running";

function tone({ f = 440, f2 = null, type = "sine", t = 0, dur = 0.2, vol = 0.2, attack = 0.004 }) {
  const o = ac.createOscillator(), g = ac.createGain();
  const t0 = ac.currentTime + t;
  o.type = type; o.frequency.setValueAtTime(f, t0);
  if (f2) o.frequency.exponentialRampToValueAtTime(f2, t0 + dur);
  g.gain.setValueAtTime(0.0001, t0);
  g.gain.exponentialRampToValueAtTime(vol, t0 + attack);
  g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
  o.connect(g); g.connect(master);
  o.start(t0); o.stop(t0 + dur + 0.05);
}

// Flicker buzz: a mains-hum square wave, amplitude-chopped like a tube failing, with a crackle of noise.
function flickerBuzz({ t = 0, dur = 0.5, vol = 0.12 }) {
  const o = ac.createOscillator(), g = ac.createGain(), bq = ac.createBiquadFilter();
  const t0 = ac.currentTime + t;
  o.type = "square"; o.frequency.setValueAtTime(120, t0);
  bq.type = "lowpass"; bq.frequency.value = 900;
  o.connect(bq); bq.connect(g); g.connect(master);
  g.gain.setValueAtTime(0.0001, t0);
  const steps = 14;
  for (let i = 0; i < steps; i++) {
    const at = t0 + (dur * i) / steps;
    const on = i % 3 !== 2 ? vol * (1 - i / steps) : vol * 0.08;
    g.gain.exponentialRampToValueAtTime(Math.max(0.0001, on), at + 0.01);
  }
  g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
  o.start(t0); o.stop(t0 + dur + 0.05);
}

// The slide sound while scrubbing (kept as you liked it).
export function tick(index, { sound, haptics }) {
  if (sound && ready()) tone({ f: 1500 + index * 45, f2: 700, type: "triangle", dur: 0.035, vol: 0.06 });
  if (haptics) try { navigator.vibrate && navigator.vibrate(6); } catch (e) {}
}

// Arrivals: plain, short, one or two notes each, all in the same family.
const LAND = {
  hub: () => tone({ f: 660, f2: 880, dur: 0.22, vol: 0.09 }),
  placez: () => tone({ f: 990, f2: 1320, dur: 0.18, vol: 0.08 }),
  afterz: () => tone({ f: 520, f2: 390, type: "triangle", dur: 0.22, vol: 0.09 }),
  outzide: () => tone({ f: 330, f2: 260, type: "triangle", dur: 0.18, vol: 0.1 }),
  zaydark: () => flickerBuzz({ dur: 0.55, vol: 0.13 }),
  mizzed: () => tone({ f: 740, f2: 620, dur: 0.2, vol: 0.08 }),
  ridez: () => tone({ f: 180, f2: 120, type: "sawtooth", dur: 0.2, vol: 0.06 }),
  houz: () => tone({ f: 880, f2: 1100, type: "triangle", dur: 0.16, vol: 0.07 }),
  // Needz: keep the heartbeat, the lub-dub
  needz: () => { tone({ f: 70, f2: 50, dur: 0.14, vol: 0.32 }); tone({ f: 62, f2: 45, t: 0.2, dur: 0.16, vol: 0.26 }); },
  gigz: () => tone({ f: 1000, f2: 1300, type: "triangle", dur: 0.14, vol: 0.07 }),
  glitz: () => tone({ f: 1400, f2: 1800, dur: 0.16, vol: 0.06 }),
  scenez: () => tone({ f: 440, f2: 550, dur: 0.2, vol: 0.08 }),
};
const LAND_BUZZ = { zaydark: [30, 40, 30], needz: [22, 120, 18] };

export function land(key, { sound, haptics }) {
  if (sound && ready() && LAND[key]) LAND[key]();
  if (haptics) try { navigator.vibrate && navigator.vibrate(LAND_BUZZ[key] || 12); } catch (e) {}
}
export function stop({ haptics }) { if (haptics) try { navigator.vibrate && navigator.vibrate(10); } catch (e) {} }
