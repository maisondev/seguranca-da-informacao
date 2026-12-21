// Destaque do termo buscado.
// 1) Ao clicar num resultado da busca (Pagefind), acrescenta ?destaque=<termo> ao link.
// 2) Na página aberta, marca as ocorrências do termo (sem diferenciar maiúsculas nem acentos) e rola até a primeira.
(function () {
	var PARAM = 'destaque';

	// Texto sem acento e em minúsculas, mantendo o mesmo comprimento do original.
	function dobrar(texto) {
		var saida = '';
		for (var i = 0; i < texto.length; i++) {
			var base = texto[i].normalize('NFD')[0];
			saida += base.toLowerCase();
		}
		return saida;
	}

	document.addEventListener(
		'click',
		function (e) {
			var link = e.target.closest && e.target.closest('#starlight__search a[href]');
			if (!link) return;
			var campo = document.querySelector('#starlight__search .pagefind-ui__search-input');
			var termo = campo && campo.value.trim();
			if (!termo) return;
			try {
				var url = new URL(link.getAttribute('href'), location.href);
				url.searchParams.set(PARAM, termo);
				link.setAttribute('href', url.pathname + url.search + url.hash);
			} catch (_) {}
		},
		true,
	);

	function destacar() {
		var termo = new URLSearchParams(location.search).get(PARAM);
		if (!termo) return;
		var palavras = Array.from(new Set(dobrar(termo).split(/\s+/).filter(function (p) { return p.length >= 2; })));
		if (!palavras.length) return;
		var raiz = document.querySelector('.sl-markdown-content');
		if (!raiz) return;

		var nos = [];
		var andador = document.createTreeWalker(raiz, NodeFilter.SHOW_TEXT, {
			acceptNode: function (no) {
				var pai = no.parentElement;
				if (!pai || pai.closest('script, style, svg, iframe, mark.destaque-busca')) return NodeFilter.FILTER_REJECT;
				return no.nodeValue.trim() ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT;
			},
		});
		while (andador.nextNode()) nos.push(andador.currentNode);

		var primeira = null;
		nos.forEach(function (no) {
			var original = no.nodeValue;
			var dobrado = dobrar(original);
			var faixas = [];
			palavras.forEach(function (p) {
				var i = dobrado.indexOf(p);
				while (i !== -1) {
					faixas.push([i, i + p.length]);
					i = dobrado.indexOf(p, i + p.length);
				}
			});
			if (!faixas.length) return;
			faixas.sort(function (a, b) { return a[0] - b[0]; });
			var unidas = [faixas[0]];
			faixas.slice(1).forEach(function (f) {
				var ult = unidas[unidas.length - 1];
				if (f[0] <= ult[1]) ult[1] = Math.max(ult[1], f[1]);
				else unidas.push(f);
			});
			var frag = document.createDocumentFragment();
			var cursor = 0;
			unidas.forEach(function (f) {
				if (f[0] > cursor) frag.appendChild(document.createTextNode(original.slice(cursor, f[0])));
				var marca = document.createElement('mark');
				marca.className = 'destaque-busca';
				marca.textContent = original.slice(f[0], f[1]);
				frag.appendChild(marca);
				if (!primeira) primeira = marca;
				cursor = f[1];
			});
			if (cursor < original.length) frag.appendChild(document.createTextNode(original.slice(cursor)));
			no.parentNode.replaceChild(frag, no);
		});

		if (primeira) {
			// Abre o bloco recolhível (<details>) que contenha a ocorrência, se houver.
			var det = primeira.closest('details');
			if (det) det.open = true;
			primeira.scrollIntoView({ block: 'center' });
		}
		// Limpa o parâmetro da barra de endereço (recarregar ou compartilhar não repete o destaque).
		var limpa = new URL(location.href);
		limpa.searchParams.delete(PARAM);
		history.replaceState(null, '', limpa.pathname + limpa.search + limpa.hash);
	}

	if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', destacar);
	else destacar();
})();
