import { GenderType } from '@/src/ts/enums/GenderType';

export const s = ['.'] as const;
export const q = ['?'] as const;
export const ex = ['!'] as const;

export const nullPost = {
  [GenderType.N]: [''],
  [GenderType.M]: [''],
  [GenderType.F]: [''],
} as const;
export const sPost = {
  [GenderType.N]: s,
  [GenderType.M]: s,
  [GenderType.F]: s,
} as const;
export const qPost = {
  [GenderType.N]: q,
  [GenderType.M]: q,
  [GenderType.F]: q,
} as const;
export const exPost = {
  [GenderType.N]: ex,
  [GenderType.M]: ex,
  [GenderType.F]: ex,
} as const;

// en
export const enSP = [...s, ', please.'] as const;
export const enQP = [...q, ', please?'] as const;
export const enSPost = {
  [GenderType.N]: enSP,
  [GenderType.M]: enSP,
  [GenderType.F]: enSP,
} as const;
export const enQPost = {
  [GenderType.N]: enQP,
  [GenderType.M]: enQP,
  [GenderType.F]: enQP,
} as const;

// es
export const esSP = [...s, ', por favor.'] as const;
export const esQP = [...q, ', por favor?'] as const;
export const esSPost = {
  [GenderType.N]: esSP,
  [GenderType.M]: esSP,
  [GenderType.F]: esSP,
} as const;
export const esQPost = {
  [GenderType.N]: esQP,
  [GenderType.M]: esQP,
  [GenderType.F]: esQP,
} as const;

// fr
export const frQ = [' ?'] as const;
export const frEx = [' !'] as const;
export const frSeP = [...s, ", si c'est possible."] as const;
export const frSP = [...s, ", s'il vous plaît."] as const;
export const frSPP = [...frSeP, ...frSP] as const;
export const frQP = [...frQ, ", s'il vous plaît ?"] as const;
export const frQhP = [...frQ, ', par hasard ?'] as const;
export const frQthP = [...frQ, ', à tout hasard ?'] as const;
export const frAllQP = [...frQP, ...frQhP, ...frQthP] as const;
/** Polite French Statements */
export const frSPost = {
  [GenderType.N]: frSP,
  [GenderType.M]: frSP,
  [GenderType.F]: frSP,
} as const;
/** Polite + Possible French Statements */
export const frSPPost = {
  [GenderType.N]: frSPP,
  [GenderType.M]: frSPP,
  [GenderType.F]: frSPP,
} as const;
/** Base French Exclamations */
export const frExPost = {
  [GenderType.N]: frEx,
  [GenderType.M]: frEx,
  [GenderType.F]: frEx,
} as const;
/** Base French Questions */
export const frQPost = {
  [GenderType.N]: frQ,
  [GenderType.M]: frQ,
  [GenderType.F]: frQ,
} as const;
/** Polite French Questions */
export const frQPPost = {
  [GenderType.N]: frQP,
  [GenderType.M]: frQP,
  [GenderType.F]: frQP,
} as const;
/** Polite French Questions */
export const frAllQPost = {
  [GenderType.N]: frAllQP,
  [GenderType.M]: frAllQP,
  [GenderType.F]: frAllQP,
} as const;

// de
export const deSP = [...s, ', bitte.'] as const;
export const deQP = [...q, ', bitte?'] as const;
export const deSPost = {
  [GenderType.N]: deSP,
  [GenderType.M]: deSP,
  [GenderType.F]: deSP,
} as const;
export const deQPost = {
  [GenderType.N]: deQP,
  [GenderType.M]: deQP,
  [GenderType.F]: deQP,
} as const;

// ru
export const ruSP = [...s, ', пожалуйста.'] as const;
export const ruQP = [...q, ', пожалуйста?'] as const;
export const ruSPost = {
  [GenderType.N]: ruSP,
  [GenderType.M]: ruSP,
  [GenderType.F]: ruSP,
} as const;
export const ruQPost = {
  [GenderType.N]: ruQP,
  [GenderType.M]: ruQP,
  [GenderType.F]: ruQP,
} as const;

// it
export const itSP = [...s, ', per favore.', ', per piacere.'] as const;
export const itQP = [...q, ', per favore?', ', per piacere?'] as const;
export const itQPc = [...q, ', per caso?'] as const;
export const itQCombo = [...itQP, ', per caso?'] as const;
export const itSPost = {
  [GenderType.N]: itSP,
  [GenderType.M]: itSP,
  [GenderType.F]: itSP,
} as const;
export const itQPost = {
  [GenderType.N]: itQP,
  [GenderType.M]: itQP,
  [GenderType.F]: itQP,
} as const;
export const itPcPost = {
  [GenderType.N]: itQPc,
  [GenderType.M]: itQPc,
  [GenderType.F]: itQPc,
} as const;
export const itQComboPost = {
  [GenderType.N]: itQCombo,
  [GenderType.M]: itQCombo,
  [GenderType.F]: itQCombo,
} as const;
