// Category specs for the bilingual expansion pack. Each module exports an array of specs in the
// shape documented in ../questions-extra.js: one fact per item, emitted in English and Telugu.
// Totals: g1 200, g2 200, g3 200, g4 196, g5 204 = 1000 questions (40 per category).
import { SPECS as GROUP_1 } from './group-1.js';
import { SPECS as GROUP_2 } from './group-2.js';
import { SPECS as GROUP_3 } from './group-3.js';
import { SPECS as GROUP_4 } from './group-4.js';
import { SPECS as GROUP_5 } from './group-5.js';

export const SPECS = [...GROUP_1, ...GROUP_2, ...GROUP_3, ...GROUP_4, ...GROUP_5];
