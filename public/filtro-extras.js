// Filtros do menu lateral: "Mostrar assuntos extras" e "Ocultar assuntos estudados".
// As escolhas ficam no localStorage deste navegador. A página aberta nunca é escondida (o leitor não perde a posição),
// e grupos cujos itens ficaram todos ocultos também somem.
(function () {
	var CH_EXTRAS = 'mostrar-extras';
	var CH_ESTUDADOS = 'ocultar-estudados';
	function ler(chave, padrao) { try { var v = localStorage.getItem(chave); return v === null ? padrao : v === '1'; } catch (_) { return padrao; } }
	function gravar(chave, v) { try { localStorage.setItem(chave, v ? '1' : '0'); } catch (_) {} }
	function emExtras() { return /\/extras(\/|$)/.test(location.pathname); }
	function norm(p) { return p.replace(/\/+$/, ''); }

	function aplicar() {
		var mostrarExtras = ler(CH_EXTRAS, true);
		var ocultarEstudados = ler(CH_ESTUDADOS, false);

		document.querySelectorAll('.sidebar-content').forEach(function (sc) {
			// 1) extras
			sc.querySelectorAll('details').forEach(function (d) {
				var s = d.querySelector(':scope > summary');
				if (!s || !/^\s*Extras:/.test(s.textContent)) return;
				var li = d.closest('li') || d;
				li.classList.toggle('filtro-oculto', !mostrarExtras && !emExtras());
			});
			// 1b) páginas extras soltas dentro dos domínios (fora dos objetivos da CompTIA), marcadas com data-extra
			sc.querySelectorAll('a[data-extra]').forEach(function (a) {
				var atual = a.getAttribute('aria-current') === 'page';
				a.parentElement.classList.toggle('filtro-oculto', !mostrarExtras && !atual);
			});
			// 2) estudados: esconde os itens-folha marcados, menos a página aberta
			var folhas = sc.querySelectorAll('li > a[href]');
			folhas.forEach(function (a) {
				var li = a.parentElement;
				var atual = a.getAttribute('aria-current') === 'page';
				li.classList.toggle('estudado-oculto', ocultarEstudados && a.classList.contains('estudado') && !atual);
			});
			// 3) grupos sem nenhum item visível também somem (do mais interno para o mais externo)
			var grupos = Array.prototype.slice.call(sc.querySelectorAll('li > details')).reverse();
			grupos.forEach(function (d) {
				var li = d.parentElement;
				if (!ocultarEstudados) { li.classList.remove('estudado-oculto'); return; }
				var itens = d.querySelectorAll(':scope > ul > li');
				if (!itens.length) return;
				var todosOcultos = Array.prototype.every.call(itens, function (i) { return i.classList.contains('estudado-oculto') || i.classList.contains('filtro-oculto'); });
				li.classList.toggle('estudado-oculto', todosOcultos);
			});
		});

		// sumário da página inicial: bloco de extras
		document.querySelectorAll('.sum-extra').forEach(function (e) { e.classList.toggle('filtro-oculto', !mostrarExtras); });
		document.querySelectorAll('.filtro-extras input[data-f="extras"]').forEach(function (c) { c.checked = mostrarExtras; });
		document.querySelectorAll('.filtro-extras input[data-f="estudados"]').forEach(function (c) { c.checked = ocultarEstudados; });
	}

	function criar() {
		document.querySelectorAll('.sidebar-content').forEach(function (sc) {
			if (sc.querySelector('.filtros-menu')) return;
			var caixa = document.createElement('div');
			caixa.className = 'filtros-menu';
			caixa.innerHTML =
				'<label class="filtro-extras" title="Assuntos além do conteúdo da CompTIA: ISO/IEC 27000 e família, NIST CSF"><input type="checkbox" data-f="extras"> <span>Mostrar assuntos extras</span></label>' +
				'<label class="filtro-extras" title="Esconde do menu os assuntos já marcados como estudados"><input type="checkbox" data-f="estudados"> <span>Ocultar assuntos estudados</span></label>';
			sc.insertBefore(caixa, sc.firstChild);
			caixa.addEventListener('change', function (e) {
				var t = e.target;
				if (!t || t.tagName !== 'INPUT') return;
				gravar(t.getAttribute('data-f') === 'extras' ? CH_EXTRAS : CH_ESTUDADOS, t.checked);
				aplicar();
			});
		});
		aplicar();
	}

	// reaplica quando a marcação de "estudado" muda (a classe é posta por progresso-estudo.js)
	function observar() {
		var alvo = document.querySelector('.sidebar-content');
		if (!alvo || !window.MutationObserver) return;
		var pendente = false;
		new MutationObserver(function () {
			if (pendente) return; pendente = true;
			setTimeout(function () { pendente = false; aplicar(); }, 100);
		}).observe(alvo, { subtree: true, attributes: true, attributeFilter: ['class'] });
	}

	addEventListener('storage', aplicar);
	function iniciar() { criar(); observar(); }
	if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', iniciar); else iniciar();
	setTimeout(criar, 800); // o menu móvel é montado depois
})();
