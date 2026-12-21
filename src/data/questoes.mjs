// Banco de questões do quiz central: tema = objetivo do exame (código, ex.: '1.1'). Mínimo de 5 questões por tema, em ordem de dificuldade.
import { D1 } from './questoes/d1.mjs';
import { D2 } from './questoes/d2.mjs';
import { D3 } from './questoes/d3.mjs';
import { D4 } from './questoes/d4.mjs';
import { D5 } from './questoes/d5.mjs';
import { EXTRAS_Q } from './questoes/extras.mjs';

const brutas = { ...D1, ...D2, ...D3, ...D4, ...D5, ...EXTRAS_Q };

export const QUESTOES = Object.fromEntries(
 Object.entries(brutas).map(([cod, qs]) => [
  cod,
  qs.map(([nivel, enunciado, alternativas, explicacao, revisar]) => ({ nivel, enunciado, alternativas, explicacao, revisar })),
 ]),
);
