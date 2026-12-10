// Navegação: menu compacto no celular e destaque da seção atual na home.
(function () {
	var nav = document.querySelector('nav');
	if (!nav) return;
	var toggle = nav.querySelector('.nav-toggle');
	var links = nav.querySelector('.nav-links');

	// ---- Menu no celular ----
	function setOpen(open) {
		nav.classList.toggle('is-open', open);
		toggle.setAttribute('aria-expanded', String(open));
		toggle.textContent = open ? 'Fechar' : 'Menu';
	}
	if (toggle && links) {
		toggle.addEventListener('click', function () {
			setOpen(!nav.classList.contains('is-open'));
		});
		// fecha ao escolher um destino
		links.addEventListener('click', function (e) {
			if (e.target.closest('a')) setOpen(false);
		});
		// fecha com Esc e devolve o foco ao botão
		document.addEventListener('keydown', function (e) {
			if (e.key === 'Escape' && nav.classList.contains('is-open')) {
				setOpen(false);
				toggle.focus();
			}
		});
		// fecha ao tocar fora do menu
		document.addEventListener('click', function (e) {
			if (nav.classList.contains('is-open') && !nav.contains(e.target)) setOpen(false);
		});
	}

	// ---- Seção atual (só nas páginas com links de âncora, ou seja, a home) ----
	var anchors = links ? links.querySelectorAll('a[href^="#"]') : [];
	if (!anchors.length || !('IntersectionObserver' in window)) return;

	var byId = {};
	anchors.forEach(function (a) { byId[a.getAttribute('href').slice(1)] = a; });

	function mark(id) {
		anchors.forEach(function (a) { a.removeAttribute('aria-current'); });
		if (byId[id]) byId[id].setAttribute('aria-current', 'location');
	}

	// a seção que cruza a faixa logo abaixo do menu é a "atual"
	var observer = new IntersectionObserver(function (entries) {
		entries.forEach(function (entry) {
			if (entry.isIntersecting) mark(entry.target.id);
		});
	}, { rootMargin: '-64px 0px -70% 0px' });

	document.querySelectorAll('header[id], section[id]').forEach(function (s) {
		observer.observe(s);
	});
})();
