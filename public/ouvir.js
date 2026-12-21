// Leitor em voz alta: botão "Ouvir" em cada página, usando a voz do próprio navegador (Web Speech API).
// Lê o conteúdo parágrafo a parágrafo, destaca o trecho atual e oferece pausa, trecho anterior/próximo e velocidade.
(function () {
	if (!('speechSynthesis' in window) || typeof SpeechSynthesisUtterance === 'undefined') {
		document.addEventListener('DOMContentLoaded', function () {
			document.querySelectorAll('.ouvir-pagina').forEach(function (b) { b.hidden = true; });
		});
		return;
	}
	var synth = window.speechSynthesis;
	var SELETOR = 'h2,h3,h4,p,li,tr,figcaption,summary';
	var EXCLUIR = '.foco,.caixa-referencias,.quiz-link,.video-messer,.termos-pagina,pre,.pagination-links,nav,[aria-hidden="true"],.sr-only';
	var itens = [], indice = 0, lendo = false, pausado = false, geracao = 0, voz = null;
	var barra, rotulo, btnPausa, selVel;
	var velocidade = 1;
	try { velocidade = parseFloat(localStorage.getItem('ouvir:vel')) || 1; } catch (_) {}

	function escolherVoz() {
		var vozes = synth.getVoices() || [];
		var pt = vozes.filter(function (v) { return /^pt(-|_)BR/i.test(v.lang); });
		if (!pt.length) pt = vozes.filter(function (v) { return /^pt/i.test(v.lang); });
		var pref = pt.filter(function (v) { return /natural|online|google|francisca|antonio|luciana/i.test(v.name); });
		voz = (pref[0] || pt[0]) || null;
	}
	escolherVoz();
	if (synth.onvoiceschanged !== undefined) synth.addEventListener('voiceschanged', escolherVoz);

	function limpar(t) {
		return t
			.replace(/\s+/g, ' ')
			.replace(/(\b[A-Z0-9]{1,4})\s*×\s*([A-Z0-9]{1,4}\b)/g, '$1 vezes $2')
			.replace(/×/g, ' versus ')
			.replace(/÷/g, ' dividido por ')
			.replace(/→|⇒/g, ' leva a ')
			.replace(/≠/g, ' diferente de ')
			.replace(/≥/g, ' maior ou igual a ')
			.replace(/≤/g, ' menor ou igual a ')
			.replace(/\s=\s/g, ' igual a ')
			.replace(/\s[—–]\s/g, ', ')
			.replace(/\s·\s/g, ', ')
			.replace(/\(([^)]{0,3})\)/g, ' $1 ')
			.replace(/\s+/g, ' ')
			.trim();
	}
	function textoDe(el) {
		if (el.tagName === 'TR') {
			var cel = [].map.call(el.children, function (c) { return limpar(c.textContent); }).filter(Boolean);
			return cel.join('. ');
		}
		var c = el.cloneNode(true);
		c.querySelectorAll('ul,ol,table,p,figure,svg,pre,details,.fonte-visual,sup.footnote-ref,.sr-only,[aria-hidden="true"]').forEach(function (n) { n.remove(); });
		if (el.tagName === 'FIGCAPTION') return limpar(el.textContent);
		return limpar(c.textContent);
	}
	function coletar() {
		var raiz = document.querySelector('.sl-markdown-content');
		if (!raiz) return [];
		var lista = [];
		raiz.querySelectorAll(SELETOR).forEach(function (el) {
			if (el.closest(EXCLUIR)) return;
			if (el.tagName === 'TR' && el.closest('thead')) {
				// cabeçalho de tabela: lido como "Colunas: ..."
				var cab = textoDe(el);
				if (cab) lista.push({ el: el, texto: 'Colunas: ' + cab });
				return;
			}
			if (el.tagName === 'SUMMARY') return;
			var t = textoDe(el);
			if (t && /[A-Za-zÀ-ÿ0-9]/.test(t)) lista.push({ el: el, texto: t });
		});
		var titulo = document.querySelector('h1');
		if (titulo) lista.unshift({ el: titulo, texto: limpar(titulo.textContent) });
		return lista;
	}
	function pedacos(texto) {
		var partes = texto.match(/[^.!?;:]+[.!?;:]?\s*/g) || [texto];
		var saida = [], atual = '';
		partes.forEach(function (p) {
			if ((atual + p).length > 200 && atual) { saida.push(atual); atual = p; } else atual += p;
		});
		if (atual) saida.push(atual);
		return saida.map(function (s) { return s.trim(); }).filter(Boolean);
	}
	function marcar(el) {
		document.querySelectorAll('.ouvindo').forEach(function (n) { n.classList.remove('ouvindo'); });
		if (!el) return;
		el.classList.add('ouvindo');
		var r = el.getBoundingClientRect();
		if (r.top < 90 || r.bottom > innerHeight - 90) el.scrollIntoView({ block: 'center', behavior: 'smooth' });
	}
	function atualizarBarra() {
		if (!barra) return;
		rotulo.textContent = 'Trecho ' + (indice + 1) + ' de ' + itens.length;
		btnPausa.setAttribute('aria-label', pausado ? 'Retomar leitura' : 'Pausar leitura');
		btnPausa.innerHTML = pausado ? ICONE.play : ICONE.pausa;
		document.querySelectorAll('.ouvir-pagina').forEach(function (b) {
			b.setAttribute('aria-pressed', String(lendo));
			var s = b.querySelector('span'); if (s) s.textContent = lendo ? 'Parar de ouvir' : 'Ouvir';
		});
	}
	function falarItem(i, g) {
		if (g !== geracao) return;
		if (i >= itens.length) { parar(); return; }
		indice = i; marcar(itens[i].el); atualizarBarra();
		var ps = pedacos(itens[i].texto), k = 0;
		(function proximo() {
			if (g !== geracao) return;
			if (k >= ps.length) { falarItem(i + 1, g); return; }
			var u = new SpeechSynthesisUtterance(ps[k++]);
			u.lang = 'pt-BR'; if (voz) u.voice = voz; u.rate = velocidade;
			u.onend = proximo;
			u.onerror = function (e) { if (e.error !== 'canceled' && e.error !== 'interrupted') proximo(); };
			synth.speak(u);
		})();
	}
	function irPara(i) {
		geracao++; synth.cancel();
		pausado = false;
		var g = geracao;
		setTimeout(function () { falarItem(Math.max(0, Math.min(i, itens.length - 1)), g); }, 60);
	}
	function criarBarra() {
		if (barra) return;
		barra = document.createElement('div');
		barra.className = 'ouvir-barra';
		barra.setAttribute('role', 'region');
		barra.setAttribute('aria-label', 'Leitor em voz alta');
		barra.innerHTML =
			'<button type="button" data-a="ant" aria-label="Trecho anterior">' + ICONE.ant + '</button>' +
			'<button type="button" data-a="pausa" aria-label="Pausar leitura">' + ICONE.pausa + '</button>' +
			'<button type="button" data-a="prox" aria-label="Próximo trecho">' + ICONE.prox + '</button>' +
			'<button type="button" data-a="parar" aria-label="Parar leitura">' + ICONE.parar + '</button>' +
			'<span class="ouvir-rotulo" aria-live="polite"></span>' +
			'<label class="ouvir-vel">Velocidade <select aria-label="Velocidade da leitura">' +
			[0.75, 1, 1.25, 1.5, 2].map(function (v) { return '<option value="' + v + '">' + v.toString().replace('.', ',') + '×</option>'; }).join('') +
			'</select></label>';
		document.body.appendChild(barra);
		rotulo = barra.querySelector('.ouvir-rotulo');
		btnPausa = barra.querySelector('[data-a="pausa"]');
		selVel = barra.querySelector('select');
		selVel.value = String(velocidade);
		if (selVel.value !== String(velocidade)) { velocidade = 1; selVel.value = '1'; }
		barra.addEventListener('click', function (e) {
			var b = e.target.closest('button'); if (!b) return;
			var a = b.getAttribute('data-a');
			if (a === 'parar') parar();
			else if (a === 'ant') irPara(indice - 1);
			else if (a === 'prox') irPara(indice + 1);
			else if (a === 'pausa') {
				if (pausado) { synth.resume(); pausado = false; } else { synth.pause(); pausado = true; }
				atualizarBarra();
			}
		});
		selVel.addEventListener('change', function () {
			velocidade = parseFloat(selVel.value) || 1;
			try { localStorage.setItem('ouvir:vel', String(velocidade)); } catch (_) {}
			if (lendo) irPara(indice);
		});
	}
	function iniciar() {
		itens = coletar();
		if (!itens.length) return;
		criarBarra();
		lendo = true; pausado = false;
		barra.classList.add('ativa');
		irPara(0);
	}
	function parar() {
		geracao++; synth.cancel();
		lendo = false; pausado = false;
		marcar(null);
		if (barra) barra.classList.remove('ativa');
		atualizarBarra();
	}
	var ICONE = {
		play: '<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true"><polygon points="6 4 20 12 6 20"/></svg>',
		pausa: '<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true"><rect x="5" y="4" width="5" height="16"/><rect x="14" y="4" width="5" height="16"/></svg>',
		ant: '<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true"><polygon points="19 4 9 12 19 20"/><rect x="5" y="4" width="3" height="16"/></svg>',
		prox: '<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true"><polygon points="5 4 15 12 5 20"/><rect x="16" y="4" width="3" height="16"/></svg>',
		parar: '<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true"><rect x="5" y="5" width="14" height="14"/></svg>'
	};
	function ligar() {
		document.querySelectorAll('.ouvir-pagina').forEach(function (b) {
			b.addEventListener('click', function () { if (lendo) parar(); else iniciar(); });
		});
	}
	addEventListener('keydown', function (e) { if (e.key === 'Escape' && lendo) parar(); });
	addEventListener('pagehide', function () { synth.cancel(); });
	if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', ligar); else ligar();
})();
