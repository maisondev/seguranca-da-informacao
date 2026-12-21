// Progresso de estudo: botão "Marcar como estudado" em cada página e ✓ na barra lateral.
// Fica no localStorage deste navegador (não há login nem sincronização entre aparelhos).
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
	function iniciar() {
		var botao = document.querySelector('.marcar-estudado');
		if (botao) botao.addEventListener('click', function () {
			definir(location.pathname, !estudado(location.pathname));
			atualizar();
		});
		atualizar();
	}
	addEventListener('storage', atualizar);
	if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', iniciar);
	else iniciar();
})();
