// All scenes in order. Each chapter file exports its scenes (t0, transition, draw), its key lines and its sound events.
import { OPEN, OPEN_KEYS, EVO } from './sc_open.js';
import { CH1, CH1_KEYS, EV1 } from './sc_ch1.js';
import { CH2, CH2_KEYS, EV2 } from './sc_ch2.js';
import { CH3, CH3_KEYS, EV3 } from './sc_ch3.js';
import { CH4, CH4_KEYS, EV4 } from './sc_ch4.js';
import { CH5, CH5_KEYS, EV5 } from './sc_ch5.js';
import { CH6, CH6_KEYS, EV6 } from './sc_ch6.js';
import { LAST } from './time.js';
import { cardT } from './chap.js';
const PARTS = [[OPEN, OPEN_KEYS, EVO], [CH1, CH1_KEYS, EV1], [CH2, CH2_KEYS, EV2], [CH3, CH3_KEYS, EV3], [CH4, CH4_KEYS, EV4], [CH5, CH5_KEYS, EV5], [CH6, CH6_KEYS, EV6]];
const ALL = PARTS.flatMap(p => p[0]);
for (let i = 1; i < ALL.length; i++) if (ALL[i].t0 <= ALL[i - 1].t0) throw new Error(`scene ${i} starts at ${ALL[i].t0} before scene ${i - 1} (${ALL[i - 1].t0})`);
ALL.forEach((s, i) => { s.t1 = i + 1 < ALL.length ? ALL[i + 1].t0 : LAST + 1.6; });
export const SCENES = ALL;
export const KEYS = () => PARTS.flatMap(p => p[1]());
export const CHAPTERS = [0, 1, 2, 3, 4, 5].map(k => [cardT(k), String(k + 1).padStart(2, '0')]).filter(c => isFinite(c[0]));
export const EVENTS = () => PARTS.flatMap(p => p[2]);
