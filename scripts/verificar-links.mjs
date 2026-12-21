// Verifica se todas as URLs externas usadas no conteúdo respondem com sucesso.
// Uso: npm run links
import { readdir, readFile } from 'node:fs/promises';
import { join } from 'node:path';

const RAIZ = new URL('../src/content/docs', import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1');
const URL_REGEX = /https?:\/\/[^\s)"'<>\]}]+/g;
// Sites que bloqueiam clientes automatizados mas abrem no navegador.
const IGNORAR = [/ieeexplore\.ieee\.org/];

async function listarArquivos(dir) {
	const itens = await readdir(dir, { withFileTypes: true });
	const arquivos = await Promise.all(
		itens.map((i) => (i.isDirectory() ? listarArquivos(join(dir, i.name)) : [join(dir, i.name)])),
	);
	return arquivos.flat().filter((f) => /\.(md|mdx)$/.test(f));
}

const urls = new Map();
for (const arquivo of await listarArquivos(RAIZ)) {
	const texto = await readFile(arquivo, 'utf8');
	for (const u of texto.match(URL_REGEX) ?? []) {
		const limpa = u.replace(/[.,;]+$/, '');
		if (!urls.has(limpa)) urls.set(limpa, arquivo.replace(RAIZ, ''));
	}
}

let falhas = 0;
for (const [url, origem] of urls) {
	if (IGNORAR.some((r) => r.test(url))) {
		console.log(`SKIP  ${url}`);
		continue;
	}
	try {
		const res = await fetch(url, {
			redirect: 'follow',
			signal: AbortSignal.timeout(20000),
			headers: { 'user-agent': 'Mozilla/5.0 (verificador-de-links)' },
		});
		if (res.ok) console.log(`OK    ${res.status} ${url}`);
		else {
			falhas++;
			console.log(`FALHA ${res.status} ${url}  (${origem})`);
		}
	} catch (e) {
		falhas++;
		console.log(`FALHA ${e.name} ${url}  (${origem})`);
	}
}

console.log(`\n${urls.size} URLs verificadas, ${falhas} com falha.`);
process.exit(falhas ? 1 : 0);
