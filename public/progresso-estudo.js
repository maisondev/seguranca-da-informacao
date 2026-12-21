// Progresso de estudo: botão "Marcar como estudado" em cada página e ✓ na barra lateral.
// Fica no localStorage deste navegador (não há login nem sincronização entre aparelhos).
// Marcação automática: a página vira "estudada" sozinha quando o leitor (1) assistiu ao vídeo, (2) leu até o fim
// e (3) acertou todas as questões do quiz do objetivo. Só marca; nunca desmarca.
(function () {
	var PREFIXO = 'estudado:';
	function chave(path) { return PREFIXO + path.replace(/\/+$/, ''); }
	function estudado(path) { try { return localStorage.getItem(chave(path)) === '1'; } catch (_) { return false; } }
	function definir(path, v) {
		try { if (v) localStorage.setItem(chave(path), '1'); else localStorage.removeItem(chave(path)); } catch (_) {}
	}
	function atualizar() {
		var botao = document.querySelector('.marcar-estudado');
		if (botao) {
			var ok = estudado(location.pathname);
			botao.setAttribute('aria-pressed', String(ok));
			var t = botao.querySelector('span');
			if (t) t.textContent = ok ? 'Estudado' : 'Marcar como estudado';
		}
		document.querySelectorAll('.sidebar-content a[href]').forEach(function (a) {
			var p;
			try { p = new URL(a.href, location.href).pathname; } catch (_) { return; }
			a.classList.toggle('estudado', estudado(p));
		});
	}
	// --- Marcação automática ---
	function lidoAteOFim() {
		var chaveLido = 'lido:' + location.pathname.replace(/\/+$/, '');
		try { if (localStorage.getItem(chaveLido) === '1') return true; } catch (_) {}
		var alvo = document.querySelector('.quiz-link') || document.querySelector('.sl-markdown-content');
		if (!alvo) return false;
		var chegou = alvo.getBoundingClientRect().top <= innerHeight - 40;
		if (chegou) { try { localStorage.setItem(chaveLido, '1'); } catch (_) {} }
		return chegou;
	}
	function videosAssistidos() {
		var bs = document.querySelectorAll('.video-assistido');
		for (var i = 0; i < bs.length; i++) if (bs[i].getAttribute('aria-pressed') !== 'true') return false;
		return true;
	}
	function quizPerfeito() {
		var q = document.querySelector('.quiz-link[data-objetivo]');
		if (!q) return true; // sem quiz neste tema: não exige
		try {
			var m = JSON.parse(localStorage.getItem('quiz:' + q.getAttribute('data-objetivo')) || 'null');
			return !!m && m.t > 0 && m.a === m.t;
		} catch (_) { return false; }
	}
	function aviso(texto) {
		var n = document.createElement('div');
		n.className = 'aviso-estudado';
		n.setAttribute('role', 'status');
		n.textContent = texto;
		document.body.appendChild(n);
		setTimeout(function () { n.classList.add('some'); }, 5000);
		setTimeout(function () { n.remove(); }, 5600);
	}
	// Guarda, por página, se o leitor já leu até o fim e assistiu ao vídeo. Assim, quando o quiz for
	// concluído sem erros em OUTRA página, o quiz consegue marcar as páginas daquele objetivo como estudadas.
	function registrarProgresso(l, v) {
		var q = document.querySelector('.quiz-link[data-objetivo]');
		var h1 = document.getElementById('_top');
		var chaveReg = 'estudo-pag:' + location.pathname.replace(/\/+$/, '');
		var novo = JSON.stringify({ o: q ? q.getAttribute('data-objetivo') : null, l: l ? 1 : 0, v: v ? 1 : 0, t: h1 ? h1.textContent : '' });
		try { if (localStorage.getItem(chaveReg) !== novo) localStorage.setItem(chaveReg, novo); } catch (_) {}
	}
	function verificarAutomatico() {
		if (!document.querySelector('.marcar-estudado') || estudado(location.pathname)) return;
		var lido = lidoAteOFim(), vistos = videosAssistidos();
		registrarProgresso(lido, vistos);
		if (lido && vistos && quizPerfeito()) {
			definir(location.pathname, true);
			atualizar();
			aviso('Página marcada como estudada: vídeo assistido, leitura concluída e quiz sem erros.');
		}
	}
	function iniciar() {
		var botao = document.querySelector('.marcar-estudado');
		if (botao) botao.addEventListener('click', function () {
			definir(location.pathname, !estudado(location.pathname));
			atualizar();
		});
		atualizar();
		// guarda a última página de estudo aberta, para o botão "Continuar" da página inicial
		if (botao) { var h = document.getElementById('_top'); try { localStorage.setItem('ultima-pagina', JSON.stringify({ p: location.pathname, t: h ? h.textContent : '' })); } catch (_) {} }
		var b2 = document.querySelector('.marcar-estudado');
		if (b2) b2.title = 'Também é marcada sozinha ao assistir ao vídeo, ler até o fim e acertar todo o quiz do objetivo.';
		addEventListener('scroll', verificarAutomatico, { passive: true });
		addEventListener('pageshow', verificarAutomatico);
		setInterval(verificarAutomatico, 3000);
		verificarAutomatico();
	}
	addEventListener('storage', atualizar);
	if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', iniciar);
	else iniciar();
})();
