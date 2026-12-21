// Confere, no HTML gerado em dist/, se todo link interno e toda âncora existem.
// Uso: npm run build && npm run internos
import { readdir, readFile } from 'node:fs/promises';
import { join } from 'node:path';

const DIST = process.argv[2] ?? 'dist';
const BASE = process.env.BASE_PATH ?? '/seguranca-da-informacao';

async function listar(dir) {
	const saida = [];
	for (const item of await readdir(dir, { withFileTypes: true })) {
		const caminho = join(dir, item.name);
		if (item.isDirectory()) saida.push(...(await listar(caminho)));
		else if (caminho.endsWith('.html')) saida.push(caminho);
	}
	return saida;
}

const paginas = new Map();
for (const arquivo of await listar(DIST)) {
	const rel = arquivo.slice(DIST.length).replace(/\\/g, '/').replace(/index\.html$/, '');
	const html = await readFile(arquivo, 'utf8');
	const ids = new Set([...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]));
	paginas.set(BASE + rel, { html, ids });
}

let problemas = 0;
let total = 0;
for (const [url, { html }] of paginas) {
	for (const m of html.matchAll(/<a [^>]*href="([^"]+)"/g)) {
		const href = m[1];
		if (/^(https?:|mailto:|#)/.test(href)) continue;
		total++;
		const alvo = new URL(href, 'http://x' + url);
		let caminho = alvo.pathname;
		if (!caminho.endsWith('/') && !/\.[a-z0-9]+$/.test(caminho)) caminho += '/';
		const destino = paginas.get(caminho);
		if (!destino) {
			if (!/\.(css|js|svg|xml|ico|png|webp)$/.test(caminho)) {
				problemas++;
				console.log('QUEBRADO', url, '->', href);
			}
			continue;
		}
		if (alvo.hash && !destino.ids.has(decodeURIComponent(alvo.hash.slice(1)))) {
			problemas++;
			console.log('ÂNCORA', url, '->', href);
		}
	}
}
console.log(`${total} links internos, ${problemas} problemas`);
process.exit(problemas ? 1 : 0);
