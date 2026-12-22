// Botão no cabeçalho para esconder/mostrar a barra lateral esquerda (telas largas). A escolha fica no localStorage.
(function () {
	var CH = 'sem-barra-lateral';
	var raiz = document.documentElement;
	function ler() { try { return localStorage.getItem(CH) === '1'; } catch (_) { return false; } }
	function gravar(v) { try { localStorage.setItem(CH, v ? '1' : '0'); } catch (_) {} }

	function rotular(btn) {
		var oculta = raiz.classList.contains('sem-barra');
		btn.setAttribute('aria-pressed', oculta ? 'true' : 'false');
		btn.setAttribute('aria-label', oculta ? 'Mostrar a barra lateral' : 'Esconder a barra lateral');
		btn.title = btn.getAttribute('aria-label');
	}

	function criar() {
		if (document.querySelector('.btn-barra-lateral')) return;
		// Fica à esquerda, dentro do bloco do título: o cabeçalho é um grid de 3 colunas e um quarto item o quebraria em duas linhas.
		var cab = document.querySelector('header.header .title-wrapper');
		if (!cab) return;
		var btn = document.createElement('button');
		btn.type = 'button';
		btn.className = 'btn-barra-lateral';
		btn.innerHTML = '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="16" rx="2"/><line x1="9" y1="4" x2="9" y2="20"/></svg>';
		rotular(btn);
		btn.addEventListener('click', function () {
			var oculta = raiz.classList.toggle('sem-barra');
			gravar(oculta);
			rotular(btn);
		});
		cab.insertBefore(btn, cab.firstChild);
	}

	if (ler()) raiz.classList.add('sem-barra');
	if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', criar); else criar();
})();
