// Filtro "Mostrar assuntos extras": liga ou desliga, no menu lateral e no sumário, as seções além da CompTIA.
// A escolha fica no localStorage deste navegador. Estando em uma página extra, o grupo continua visível
// para o leitor não perder a posição no menu.
(function () {
	var CHAVE = 'mostrar-extras';
	function ligado() { try { return localStorage.getItem(CHAVE) !== '0'; } catch (_) { return true; } }
	function emExtras() { return /\/extras(\/|$)/.test(location.pathname); }
	function aplicar() {
		var on = ligado();
		document.querySelectorAll('.sidebar-content details').forEach(function (d) {
			var s = d.querySelector(':scope > summary');
			if (!s || !/^\s*Extras:/.test(s.textContent)) return;
			var li = d.closest('li') || d;
			li.classList.toggle('extras-oculto', !on && !emExtras());
		});
		document.querySelectorAll('.sum-extra').forEach(function (e) { e.classList.toggle('extras-oculto', !on); });
		document.querySelectorAll('.filtro-extras input').forEach(function (c) { c.checked = on; });
	}
	function criar() {
		document.querySelectorAll('.sidebar-content').forEach(function (sc) {
			if (sc.querySelector('.filtro-extras')) return;
			var tem = false;
			sc.querySelectorAll('summary').forEach(function (s) { if (/^\s*Extras:/.test(s.textContent)) tem = true; });
			if (!tem) return;
			var l = document.createElement('label');
			l.className = 'filtro-extras';
			l.title = 'Assuntos além do conteúdo da CompTIA: ISO/IEC 27000 e família, NIST CSF';
			l.innerHTML = '<input type="checkbox"> <span>Mostrar assuntos extras</span>';
			sc.insertBefore(l, sc.firstChild);
			l.querySelector('input').addEventListener('change', function (e) {
				try { localStorage.setItem(CHAVE, e.target.checked ? '1' : '0'); } catch (_) {}
				aplicar();
			});
		});
		aplicar();
	}
	addEventListener('storage', aplicar);
	if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', criar); else criar();
	// o menu móvel é montado depois: tenta de novo uma vez
	setTimeout(criar, 800);
})();
