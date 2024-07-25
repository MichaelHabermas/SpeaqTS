import { GenderType } from '@/ts/enums/GenderType';

export const s = ['.'];
export const q = ['?'];
export const frQ = [' ?'];
// en
export const enSP = [...s, ', please.'];
export const enQP = [...q, ', please?'];
// es
export const esSP = [...s, ', por favor.'];
export const esQP = [...q, ', por favor?'];
// fr
export const frSP = [...s, ", s'il vous plaît."];
export const frQP = [...frQ, ", s'il vous plaît ?"];
// de
export const deSP = [...s, ', bitte.'];
export const deQP = [...q, ', bitte?'];
// ru
export const ruSP = [...s, ', пожалуйста.'];
export const ruQP = [...q, ', пожалуйста?'];
// it
export const itSP = [...s, ', per favore.'];
export const itQP = [...q, ', per favore?'];

export const nullPost = {
  [GenderType.N]: [''],
  [GenderType.M]: [''],
  [GenderType.F]: [''],
};

export const sPost = {
  [GenderType.N]: s,
  [GenderType.M]: s,
  [GenderType.F]: s,
};

export const qPost = {
  [GenderType.N]: q,
  [GenderType.M]: q,
  [GenderType.F]: q,
};

export const enSPost = {
  [GenderType.N]: enSP,
  [GenderType.M]: enSP,
  [GenderType.F]: enSP,
};

export const enQPost = {
  [GenderType.N]: enQP,
  [GenderType.M]: enQP,
  [GenderType.F]: enQP,
};
