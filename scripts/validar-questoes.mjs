// Valida o banco de questões (src/data/questoes.mjs). Uso: npm run validar
// Sai com código 1 se houver erro. Avisos não reprovam.
import { QUESTOES } from '../src/data/questoes.mjs';
import { TEMAS, NIVEIS } from '../src/data/temas.mjs';

const erros = [];
const avisos = [];
const ids = new Set();
const erro = (q, m) => erros.push(`${q.id ?? '(sem id)'}: ${m}`);
const aviso = (m) => avisos.push(m);
const texto = (s) => String(s ?? '').trim();
const PROIBIDAS = /todas as anteriores|nenhuma das anteriores|todas as alternativas|nenhuma das alternativas/i;

let mcTotal = 0;
let certaMaisLonga = 0;
const porTema = {};

for (const q of QUESTOES) {
	if (!q.id || ids.has(q.id)) erro(q, 'id ausente ou repetido');
	ids.add(q.id);
	if (!TEMAS[q.tema]) erro(q, `tema desconhecido "${q.tema}"`);
	if (!NIVEIS[q.nivel]) erro(q, `nível inválido "${q.nivel}"`);
	if (!texto(q.enunciado)) erro(q, 'enunciado vazio');
	if (!texto(q.explicacao)) erro(q, 'explicação vazia');
	porTema[q.tema] ??= { 1: 0, 2: 0, 3: 0 };
	if (porTema[q.tema][q.nivel] !== undefined) porTema[q.tema][q.nivel]++;

	if (q.tipo === 'mc') {
		const alts = q.alternativas ?? [];
		if (alts.length !== 4) erro(q, `devem ser 4 alternativas (há ${alts.length})`);
		const certas = alts.filter((a) => a.ok);
		if (certas.length !== 1) erro(q, `deve haver 1 alternativa certa (há ${certas.length})`);
		const textos = alts.map((a) => texto(a.t));
		if (new Set(textos).size !== textos.length) erro(q, 'alternativas repetidas');
		for (const a of alts) {
			if (!texto(a.t)) erro(q, 'alternativa vazia');
			if (PROIBIDAS.test(a.t)) erro(q, `alternativa proibida: "${a.t}"`);
			if (!a.ok && !texto(a.p)) erro(q, `errada sem explicação: "${a.t}"`);
		}
		mcTotal++;
		const maior = Math.max(...alts.map((a) => texto(a.t).length));
		const maisLongas = alts.filter((a) => texto(a.t).length === maior);
		if (maisLongas.length === 1 && maisLongas[0].ok) certaMaisLonga++;
	} else if (q.tipo === 'ce') {
		if (typeof q.gabarito !== 'boolean') erro(q, 'gabarito deve ser true ou false');
	} else {
		erro(q, `tipo desconhecido "${q.tipo}"`);
	}
}

if (mcTotal > 0) {
	const pct = Math.round((certaMaisLonga / mcTotal) * 100);
	if (pct > 45) erro({ id: 'banco' }, `a alternativa certa é a mais longa em ${pct}% das questões (máx. 45%)`);
	else aviso(`certa mais longa em ${pct}% das questões de múltipla escolha`);
}
for (const slug of Object.keys(TEMAS)) {
	const n = porTema[slug];
	const total = n ? n[1] + n[2] + n[3] : 0;
	if (total < 4) aviso(`tema "${slug}" tem só ${total} questões`);
	else if (n[1] === 0 || n[2] === 0 || n[3] === 0) aviso(`tema "${slug}" não cobre os 3 níveis (${n[1]}/${n[2]}/${n[3]})`);
}

console.log(`${QUESTOES.length} questões, ${mcTotal} de múltipla escolha, ${Object.keys(TEMAS).length} temas.`);
for (const a of avisos) console.log('AVISO ', a);
for (const e of erros) console.log('ERRO  ', e);
if (erros.length) {
	console.log(`\n${erros.length} erro(s).`);
	process.exit(1);
}
console.log('Banco de questões válido.');
