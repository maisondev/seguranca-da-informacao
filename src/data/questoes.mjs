// Banco de questões do quiz central: tema = objetivo do exame (código, ex.: '1.1'). Mínimo de 5 questões por tema, em ordem de dificuldade.
import { D1 } from './questoes/d1.mjs';

const brutas = { ...D1 };

export const QUESTOES = Object.fromEntries(
 Object.entries(brutas).map(([cod, qs]) => [
  cod,
  qs.map(([nivel, enunciado, alternativas, explicacao, revisar]) => ({ nivel, enunciado, alternativas, explicacao, revisar })),
 ]),
);
