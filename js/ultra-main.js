/* SR PEZ - Landing Ultra Main */
(function(){
  'use strict';

  const $ = (sel, all=false) => all ? [...document.querySelectorAll(sel)] : document.querySelector(sel);

  // Smooth scroll para anclas del menú
  document.addEventListener('click', (e) => {
    const a = e.target.closest('a[href^="#"]');
    if (!a) return;
    const id = a.getAttribute('href');
    if (id.length > 1) {
      const el = document.querySelector(id);
      if (el) {
        e.preventDefault();
        const top = el.getBoundingClientRect().top + window.scrollY - 70;
        window.scrollTo({ top, behavior: 'smooth' });
        $('#nav-menu')?.classList.remove('open');
      }
    }
  });

  // Loading screen
  window.addEventListener('load', () => {
    setTimeout(() => {
      const loader = $('#loading-screen');
      if (loader) loader.classList.add('hidden');
    }, 400);
  });

  // Navbar scroll state
  const navbar = $('#navbar');
  const onScroll = () => {
    if (!navbar) return;
    if (window.scrollY > 10) navbar.classList.add('scrolled');
    else navbar.classList.remove('scrolled');
  };
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  // Mobile menu
  const toggle = $('#nav-toggle');
  const menu = $('#nav-menu');
  if (toggle && menu) {
    const sync = () => toggle.setAttribute('aria-expanded', String(menu.classList.contains('open')));
    toggle.addEventListener('click', () => { menu.classList.toggle('open'); sync(); });
    $('.nav-menu .nav-link', true).forEach(link => link.addEventListener('click', () => { menu.classList.remove('open'); sync(); }));
    sync();
  }

  // Back to top
  const backTop = $('#backToTop');
  const toggleBackTop = () => {
    if (!backTop) return;
    if (window.scrollY > 400) backTop.classList.add('show');
    else backTop.classList.remove('show');
  };
  toggleBackTop();
  window.addEventListener('scroll', toggleBackTop, { passive: true });
  backTop?.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

  // Particles (simple)
  const particles = $('#particles');
  if (particles) {
    const count = Math.min(60, Math.floor(window.innerWidth / 24));
    const frag = document.createDocumentFragment();
    for (let i=0;i<count;i++) {
      const p = document.createElement('span');
      const size = Math.random()*3 + 1;
      const x = Math.random()*100;
      const y = Math.random()*100;
      const dur = Math.random()*8 + 6;
      p.style.cssText = `position:absolute;width:${size}px;height:${size}px;border-radius:50%;background:rgba(77,226,193,.35);left:${x}%;top:${y}%;filter:blur(0.5px);animation:float ${dur}s ease-in-out ${Math.random()*2}s infinite alternate;`;
      particles.appendChild(p);
    }
    const style = document.createElement('style');
    style.textContent = `@keyframes float{to{transform:translateY(-20px)}}`;
    document.head.appendChild(style);
  }

  // AOS
  if (window.AOS) AOS.init({ duration: 900, once: true });

  // Hero poster visible hasta que el video esté listo
  (function ensureHeroPoster(){
    const video = document.querySelector('.hero-video');
    const poster = document.querySelector('.hero-poster');
    if (!video || !poster) return;
    const ready = () => {
      poster.classList.add('hidden');
      video.classList.add('is-ready');
    };
    video.addEventListener('canplay', ready, { once: true });
    video.addEventListener('loadeddata', ready, { once: true });
    // Por si ya está listo cuando corre el script
    if (video.readyState >= 3) ready();
  })();

  // Intentar actualizar el video del hero a .webm si existe (mejor compresión)
  (function upgradeHeroVideo(){
    const video = document.querySelector('.hero-video');
    if (!video || !window.fetch) return;
    // Evitar doble ejecución
    if (video.dataset.upgraded) return; video.dataset.upgraded = '1';
    // Si el navegador no soporta webm, salir
    if (!video.canPlayType || !video.canPlayType('video/webm')) return;
    const webmUrl = 'assets/videos/video-titulo.webm';
    const posterWebp = 'assets/images/hero-poster.webp';
    const posterFallback = 'assets/images/instagram/mesa.jpg';
    try {
      fetch(webmUrl, { method: 'HEAD' }).then((res)=>{
        if (res && res.ok) {
          const s = document.createElement('source');
          s.src = webmUrl; s.type = 'video/webm';
          // Insertar como primera fuente para priorizar webm
          video.insertBefore(s, video.firstChild);
          // Recargar fuentes
          try { video.load(); } catch(_) {}
        }
      }).catch(()=>{});
      // Validar poster webp; si no existe, usar fallback jpg
      fetch(posterWebp, { method: 'HEAD' }).then((res)=>{
        if (!(res && res.ok)) { video.poster = posterFallback; }
      }).catch(()=>{ video.poster = posterFallback; });
    } catch(_) {}
  })();

  // A/B testing simple del hero (titular y subtítulo)
  (function abTestHero(){
    try {
      const key = 'ab_variant_hero';
      let variant = localStorage.getItem(key);
      if (!variant) { variant = Math.random() < 0.5 ? 'A' : 'B'; localStorage.setItem(key, variant); }
      const title = document.querySelector('.hero-title');
      const subtitle = document.querySelector('.hero-subtitle');
      const primaryCta = document.querySelector('.hero-actions .btn-primary');
      if (!title || !subtitle) return;
      if (variant === 'B') {
        // Variante B: más específica orientada a negocio
        title.innerHTML = '<span class="title-line">Proveedor Premium</span><span class="title-line">para tu Cocina</span>';
        subtitle.textContent = 'Reduce mermas y asegura frescura 24/7 con logística refrigerada y certificaciones HACCP/ISO.';
        if (primaryCta) { primaryCta.href = '#contacto'; primaryCta.querySelector('span')?.replaceChildren(document.createTextNode('Solicitar muestra')); primaryCta.setAttribute('data-analytics','cta_hero_muestra'); }
      } else {
        if (primaryCta) { primaryCta.href = '#productos'; primaryCta.querySelector('span')?.replaceChildren(document.createTextNode('Ver Productos')); primaryCta.setAttribute('data-analytics','cta_hero_productos'); }
      }
      window.trackEvent && window.trackEvent('ab_variant_hero', { variant });
    } catch(_) {}
  })();

  // Swiper testimonials (si existe)
  if (window.Swiper && document.querySelector('.testimonials-swiper')) {
    new Swiper('.testimonials-swiper', {
      slidesPerView: 1,
      spaceBetween: 24,
      pagination: { 
        el: '.swiper-pagination', 
        clickable: true,
        dynamicBullets: true
      },
      navigation: {
        nextEl: '.swiper-button-next',
        prevEl: '.swiper-button-prev',
      },
      autoplay: { 
        delay: 5000,
        disableOnInteraction: false,
        pauseOnMouseEnter: true
      },
      loop: true,
      grabCursor: true,
      breakpoints: { 
        640: { slidesPerView: 1, spaceBetween: 20 },
        768: { slidesPerView: 2, spaceBetween: 24 },
        1024: { slidesPerView: 3, spaceBetween: 24 }
      }
    });
  }

  // Swiper instagram (soporta múltiples instancias: fotos y videos)
  if (window.Swiper && document.querySelector('.instagram-carousel')) {
    window.instagramSwipers = [];
    document.querySelectorAll('.instagram-carousel').forEach(function(el){
      var swiper = new Swiper(el, {
      slidesPerView: 1,
      spaceBetween: 12,
        pagination: { el: el.querySelector('.swiper-pagination'), clickable: true },
        navigation: {
          nextEl: el.querySelector('.swiper-button-next'),
          prevEl: el.querySelector('.swiper-button-prev'),
        },
      autoplay: { delay: 4000, disableOnInteraction: false },
      loop: false,
      breakpoints: { 
        680: { slidesPerView: 2 }, 
        1024: { slidesPerView: 3 } 
      }
      });
      window.instagramSwipers.push(swiper);
    });
  }

  // Contact form (client-side only)
  const form = $('#contact-form-ultra');
  form?.addEventListener('submit', async (e) => {
    e.preventDefault();
    // Honeypot: si está lleno, abortar silenciosamente
    const hp = document.getElementById('website');
    if (hp && hp.value && hp.value.trim() !== '') {
      return; // bot detectado
    }
    const btn = form.querySelector('.btn-submit');
    btn.disabled = true;
    btn.style.opacity = .7;
    const data = Object.fromEntries(new FormData(form).entries());
    try {
      const res = await fetch('../../views/landing/api/contact.php', {
        method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data)
      });
      const json = await res.json().catch(()=>({ success: true }));
      const status = document.getElementById('form-status');
      if (status) status.textContent = json.success ? 'Mensaje enviado. Te contactaremos pronto.' : (json.error || 'Error al enviar.');
      if (json.success) { form.reset(); trackEvent('form_submit_success'); }
    } catch (err) {
      const status = document.getElementById('form-status');
      if (status) status.textContent = 'Mensaje enviado (modo demo).';
      form.reset(); trackEvent('form_submit_demo');
    } finally {
      btn.disabled = false;
      btn.style.opacity = 1;
    }
  });

  // Fix rutas si se abre vía file:// (evita file:///C:/... que no apunta a XAMPP)
  const fixPathsForFileProtocol = () => {
    if (location.protocol !== 'file:') return;
    const httpBase = 'http://localhost/dashboard_empresa/views/landing/';
    // Imagenes <img>
    document.querySelectorAll('img').forEach(img => {
      const src = img.getAttribute('src');
      if (src && !/^https?:/i.test(src)) {
        img.src = httpBase + src.replace(/^\.\//, '');
      }
    });
    // Fondos en catálogo/instagram
    const fixBg = (sel) => {
      document.querySelectorAll(sel).forEach(el => {
        const bg = getComputedStyle(el).backgroundImage;
        const m = bg && bg.match(/url\(["']?(?!https?:)([^)"']+)["']?\)/i);
        if (m && m[1]) {
          el.style.backgroundImage = `url(${httpBase}${m[1].replace(/^\.\//,'')})`;
        }
      });
    };
    fixBg('.catalogo-thumb');
    fixBg('.insta-thumb');
  };
  document.addEventListener('DOMContentLoaded', fixPathsForFileProtocol);

  // Floating labels for selects: add 'filled' class when value selected
  const enhanceSelectLabels = () => {
    document.querySelectorAll('.form-group select').forEach(sel => {
      const group = sel.closest('.form-group');
      if (!group) return;
      const toggle = () => {
        if (sel.value && sel.value.trim() !== '') group.classList.add('filled');
        else group.classList.remove('filled');
      };
      sel.addEventListener('change', toggle);
      sel.addEventListener('blur', toggle);
      // Initial state: keep label floated always for selects
      group.classList.add('filled');
      group.classList.add('select-static');
    });
  };
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', enhanceSelectLabels);
  } else {
    enhanceSelectLabels();
  }

  // Analítica suave (no rompe si no hay gtag)
  window.trackEvent = function(action, params){
    try { if (window.gtag) { window.gtag('event', action, params || {}); } } catch(_) {}
  };
  document.addEventListener('click', (e) => {
    const el = e.target.closest('[data-analytics]');
    if (!el) return;
    const name = el.getAttribute('data-analytics');
    window.trackEvent(name, { location: 'landing' });
  });

  // Scroll depth (25/50/75/100)
  (function trackScrollDepth(){
    const marks = new Set();
    const points = [25,50,75,100];
    const onScroll = () => {
      const scrolled = (window.scrollY + window.innerHeight) / document.documentElement.scrollHeight * 100;
      points.forEach(p => { if (!marks.has(p) && scrolled >= p) { marks.add(p); window.trackEvent && window.trackEvent('scroll_depth', { percent: p }); } });
      if (marks.size === points.length) window.removeEventListener('scroll', onScroll);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  })();

  // Ocultar slides con imágenes rotas (fallback para contenido local)
  function hideBrokenInstagramSlides() {
    var container = document.querySelector('.instagram-carousel');
    if (!container) return;
    var images = container.querySelectorAll('.swiper-slide img');
    images.forEach(function(img) {
      if (!img._brokenHandlerAttached) {
        img._brokenHandlerAttached = true;
        img.addEventListener('error', function() {
          var slide = img.closest('.swiper-slide');
          if (slide) slide.classList.add('is-hidden');
        });
        // Si ya falló antes de adjuntar handler
        if (img.complete && img.naturalWidth === 0) {
          var slide = img.closest('.swiper-slide');
          if (slide) slide.classList.add('is-hidden');
        }
      }
    });
  }

  // Ejecutar al cargar y cuando cambie el slide
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', hideBrokenInstagramSlides);
  } else {
    hideBrokenInstagramSlides();
  }

  // no-op para múltiples swipers

  // (Eliminado) Fallback de embeds de Instagram: ya no se usan embeds, solo imágenes locales
})();

// (Revertido) Mantener contenedor 16:9 fijo para evitar que estire hacia abajo

// Lightbox mejorado para la galería (imágenes y videos con controles)
(function setupInstagramLightbox(){
  const lb = document.getElementById('igLightbox');
  if (!lb) return;
  const img = lb.querySelector('.ig-lightbox__image');
  const vid = lb.querySelector('.ig-lightbox__video');
  const caption = lb.querySelector('.ig-lightbox__caption');
  const close = lb.querySelector('.ig-lightbox__close');
  const backdrop = lb.querySelector('.ig-lightbox__backdrop');
  let previouslyFocused = null;

  const mediaTitleOverrides = { 'titulo': 'video titulo' };
  const toTitle = (name) => {
    if (!name) return '';
    const base = String(name).replace(/[_-]+/g, ' ').trim().toLowerCase();
    if (mediaTitleOverrides[base]) return mediaTitleOverrides[base];
    return base.replace(/\b\w/g, c => c.toUpperCase());
  };

  const open = ({ type, src, poster, name }) => {
    previouslyFocused = document.activeElement;
    img.style.display = 'none';
    vid.style.display = 'none';
    caption.textContent = toTitle(name);
    if (type === 'video') {
      vid.src = src;
      if (poster) vid.poster = poster; else vid.removeAttribute('poster');
      vid.currentTime = 0;
      vid.muted = false;
      vid.controls = true;
      vid.autoplay = true;
      vid.style.display = '';
    } else {
      img.src = src;
      img.style.display = '';
    }
    lb.style.display = '';
    document.body.style.overflow = 'hidden';
    // Trampa de foco
    setTimeout(()=>{ try { (close || lb).focus(); } catch(_) {} }, 0);
    const focusable = lb.querySelectorAll('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])');
    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    lb.addEventListener('keydown', trap);
    function trap(e){
      if (e.key !== 'Tab') return;
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
    lb._removeTrap = () => lb.removeEventListener('keydown', trap);
    // Pausar autoplay del carrusel mientras está abierto
    if (Array.isArray(window.instagramSwipers)) { window.instagramSwipers.forEach(sw => { try { sw.autoplay.stop(); } catch(e) {} }); }
  };
  const hide = () => {
    lb.style.display = 'none';
    img.src = '';
    vid.pause();
    vid.src = '';
    document.body.style.overflow = '';
    if (lb._removeTrap) try { lb._removeTrap(); } catch(_) {}
    // Restaurar foco
    if (previouslyFocused && typeof previouslyFocused.focus === 'function') {
      try { previouslyFocused.focus(); } catch(_) {}
    }
    if (Array.isArray(window.instagramSwipers)) { window.instagramSwipers.forEach(sw => { try { sw.autoplay.start(); } catch(e) {} }); }
  };
  close?.addEventListener('click', hide);
  backdrop?.addEventListener('click', hide);
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') hide(); });

  // Delegación: abrir al hacer clic en cualquier img del carrusel
  document.addEventListener('click', (e) => {
    const slideEl = e.target.closest('.instagram-carousel .swiper-slide');
    if (!slideEl) return;
    const imgEl = slideEl.querySelector('img');
    const videoEl = slideEl.querySelector('video');
    const name = slideEl.getAttribute('data-name') || '';
    if (videoEl && e.target === videoEl) {
      e.preventDefault();
      open({ type: 'video', src: videoEl.currentSrc || videoEl.src, poster: videoEl.getAttribute('poster') || '', name });
      return;
    }
    if (imgEl && e.target === imgEl) {
      e.preventDefault();
      open({ type: 'image', src: imgEl.currentSrc || imgEl.src, name });
    }
  });
})();

// Modal para Blog y Recetas
(function initBlogModal() {
  const modal = document.getElementById('blogModal');
  if (!modal) return;

  const body = modal.querySelector('.blog-modal__body');
  const closeBtn = modal.querySelector('.blog-modal__close');
  const backdrop = modal.querySelector('.blog-modal__backdrop');
  let lastFocusedElement = null;

  const openModal = (contentEl) => {
    if (!body || !contentEl) return;
    lastFocusedElement = document.activeElement;

    // Limpiar contenido previo
    body.innerHTML = '';

    const titleAttr = contentEl.getAttribute('data-title') || '';
    const category = contentEl.getAttribute('data-category') || '';
    const time = contentEl.getAttribute('data-time') || '';
    const servings = contentEl.getAttribute('data-servings') || '';
    const level = contentEl.getAttribute('data-level') || '';

    // Header del modal
    const header = document.createElement('div');
    header.className = 'blog-modal__header';
    const titleEl = document.createElement('h3');
    titleEl.className = 'blog-modal__title';
    titleEl.textContent = titleAttr;
    header.appendChild(titleEl);
    if (category) {
      const chip = document.createElement('span');
      chip.className = 'blog-modal__chip';
      chip.textContent = category;
      header.appendChild(chip);
    }
    body.appendChild(header);

    const wrapper = document.createElement('div');
    wrapper.className = 'blog-modal__content';

    // Imagen de la receta / artículo (opcional)
    const imageUrl = contentEl.getAttribute('data-image');
    const title = contentEl.getAttribute('data-title') || '';
    if (imageUrl) {
      const media = document.createElement('div');
      media.className = 'blog-modal__media';
      const img = document.createElement('img');
      img.src = imageUrl;
      img.alt = title || 'Receta SR PEZ';
      media.appendChild(img);
      wrapper.appendChild(media);
    }

    // Texto principal (la receta / artículo)
    const text = document.createElement('div');
    text.className = 'blog-modal__text';

    // Clonar contenido y eliminar el primer <h3> para no duplicar el título
    const clone = contentEl.cloneNode(true);
    const innerTitle = clone.querySelector('h3');
    if (innerTitle) {
      clone.removeChild(innerTitle);
    }
    text.innerHTML = clone.innerHTML;

    // Metadatos (tiempo, porciones, nivel)
    if (time || servings || level) {
      const meta = document.createElement('div');
      meta.className = 'blog-modal__meta';
      if (time) {
        const item = document.createElement('span');
        item.className = 'blog-modal__meta-item';
        item.innerHTML = '<i class="far fa-clock"></i><span>' + time + '</span>';
        meta.appendChild(item);
      }
      if (servings) {
        const item = document.createElement('span');
        item.className = 'blog-modal__meta-item';
        item.innerHTML = '<i class="fas fa-user-friends"></i><span>' + servings + '</span>';
        meta.appendChild(item);
      }
      if (level) {
        const item = document.createElement('span');
        item.className = 'blog-modal__meta-item';
        item.innerHTML = '<i class="fas fa-signal"></i><span>' + level + '</span>';
        meta.appendChild(item);
      }
      text.prepend(meta);
    }
    wrapper.appendChild(text);

    // CTA WhatsApp (opcional)
    const waLink = contentEl.getAttribute('data-whatsapp');
    const pdfLink = contentEl.getAttribute('data-pdf');
    if (waLink || pdfLink) {
      const cta = document.createElement('div');
      cta.className = 'blog-modal__cta';

      if (waLink) {
        const btn = document.createElement('a');
        btn.href = waLink;
        btn.target = '_blank';
        btn.rel = 'noopener noreferrer';
        btn.className = 'btn-primary blog-modal__whatsapp';
        btn.innerHTML = '<i class="fab fa-whatsapp"></i><span>Enviar receta por WhatsApp</span>';
        cta.appendChild(btn);
      }

      if (pdfLink) {
        const pdfBtn = document.createElement('a');
        pdfBtn.href = pdfLink;
        pdfBtn.target = '_blank';
        pdfBtn.rel = 'noopener noreferrer';
        pdfBtn.download = '';
        pdfBtn.className = 'btn-secondary blog-modal__pdf';
        pdfBtn.innerHTML = '<i class="fas fa-file-download"></i><span>Descargar ficha técnica (PDF)</span>';
        cta.appendChild(pdfBtn);
      }

      wrapper.appendChild(cta);
    }

    body.appendChild(wrapper);

    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';

    // Foco inicial
    if (closeBtn) {
      try { closeBtn.focus(); } catch (_) {}
    }

    // Trampa de foco dentro del modal
    const focusable = modal.querySelectorAll(
      'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
    );
    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    const trap = (e) => {
      if (e.key !== 'Tab') return;
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last?.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first?.focus();
      }
    };
    modal.addEventListener('keydown', trap);
    modal._removeTrap = () => modal.removeEventListener('keydown', trap);
  };

  const closeModal = () => {
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    if (body) body.innerHTML = '';
    if (modal._removeTrap) {
      try { modal._removeTrap(); } catch (_) {}
    }
    if (lastFocusedElement && typeof lastFocusedElement.focus === 'function') {
      try { lastFocusedElement.focus(); } catch (_) {}
    }
  };

  closeBtn?.addEventListener('click', closeModal);
  backdrop?.addEventListener('click', closeModal);
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('is-open')) {
      closeModal();
    }
  });

  // Delegación para links "Leer más" en Blog y Recetas
  document.addEventListener('click', (e) => {
    const link = e.target.closest('.blog-link[data-blog-modal]');
    if (!link) return;
    e.preventDefault();
    const card = link.closest('.blog-card');
    if (!card) return;
    const content = card.querySelector('.blog-modal-content');
    if (!content) return;
    openModal(content);
  });
})();

// Intentar asignar automáticamente imágenes de respaldo existentes por slide
(function autoAssignInstagramFallbacks(){
	var basePath = '/dashboard_empresa/views/landing/img/';
	var container = document.querySelector('.instagram-carousel');
	if (!container) return;
	var slides = container.querySelectorAll('.swiper-slide');
	var trySet = function(imgEl, candidates) {
		if (!imgEl) return;
		var idx = 0;
		var tester = new Image();
		var next = function(){
			if (idx >= candidates.length) return; // no cambia, se queda con el src por defecto
			var candidate = candidates[idx++];
			tester.onload = function(){ imgEl.src = candidate; };
			tester.onerror = function(){ next(); };
			tester.src = candidate;
		};
		next();
	};
	slides.forEach(function(slide, i){
		var fallback = slide.querySelector('.instagram-fallback img');
		if (!fallback) return;
		// Si el autor ya definió un data-fallback específico en el slide o imagen
		var explicit = fallback.getAttribute('data-fallback') || slide.getAttribute('data-fallback');
		var n = i + 1;
		var candidates = [];
		if (explicit) candidates.push(explicit.startsWith('http') ? explicit : basePath + explicit.replace(/^\/?/, ''));
		// Candidatos comunes por convención
		['instagram-'+n+'.jpg','instagram_'+n+'.jpg','insta-'+n+'.jpg','insta_'+n+'.jpg','ig-'+n+'.jpg','ig_'+n+'.jpg','post-'+n+'.jpg','post_'+n+'.jpg','backup-instagram-'+n+'.jpg']
			.forEach(function(name){ candidates.push(basePath + name); });
		// Genérico final
		candidates.push(basePath + 'instagram-fallback.jpg');
		trySet(fallback, candidates);
	});
})();

// API: Agregar una tarjeta de Instagram al carrusel, uno por uno
// options: { image: 'assets/instagram/foto1.jpg', alt: 'Texto', permalink: 'https://www.instagram.com/p/...'}
window.addInstagramPost = function(options) {
	var wrapper = document.getElementById('instagram-swiper-wrapper');
	if (!wrapper || !options) return;
	var slide = document.createElement('div');
	slide.className = 'swiper-slide';

	// Prioridad: si viene permalink, usamos embed; si no, usamos imagen local
	if (options.permalink) {
		var block = document.createElement('blockquote');
		block.className = 'instagram-media';
		block.setAttribute('data-instgrm-permalink', options.permalink);
		block.setAttribute('data-instgrm-version', '14');
		block.style.cssText = 'background:#FFF;border:0;border-radius:3px;box-shadow:0 0 1px 0 rgba(0,0,0,.5),0 1px 10px 0 rgba(0,0,0,.15);margin:1px;max-width:540px;min-width:326px;padding:0;width:99.375%;';
		slide.appendChild(block);
	} else if (options.image) {
		var img = document.createElement('img');
		img.src = options.image.startsWith('/') ? options.image : '/dashboard_empresa/' + options.image.replace(/^\/?/, '');
		img.alt = options.alt || 'Instagram';
		img.style.cssText = 'width:100%;height:100%;object-fit:cover;border-radius:12px;display:block;';
		slide.appendChild(img);
	}

	// Si hay link, añadir botón/overlay para ver en Instagram
	if (!options.permalink && options.image && options.link) {
		var a = document.createElement('a');
		a.href = options.link;
		a.target = '_blank';
		a.textContent = 'Ver en Instagram';
		a.className = 'btn btn-primary';
		slide.appendChild(a);
	}

	wrapper.appendChild(slide);

	// Reprocesar embeds si aplica
	if (window.instgrm && window.instgrm.Embeds && typeof window.instgrm.Embeds.process === 'function') {
		try { window.instgrm.Embeds.process(); } catch (e) {}
	}

	// Actualizar Swiper si existe
	if (window.instagramSwiper && typeof window.instagramSwiper.update === 'function') {
		window.instagramSwiper.update();
	}
};

// Limpiar completamente los slides actuales (por si se necesita reiniciar)
window.clearInstagramPosts = function() {
	var wrapper = document.getElementById('instagram-swiper-wrapper');
	if (!wrapper) return;
	while (wrapper.firstChild) wrapper.removeChild(wrapper.firstChild);
	if (window.instagramSwiper && typeof window.instagramSwiper.update === 'function') {
		window.instagramSwiper.update();
	}
};

// Utilidad: probar múltiples rutas para una imagen y usar la primera válida
function tryImageCandidates(imgElement, candidateUrls) {
	if (!imgElement || !candidateUrls || candidateUrls.length === 0) return;
	let i = 0;
	const tester = new Image();
	const next = () => {
		if (i >= candidateUrls.length) return;
		const url = candidateUrls[i++];
		tester.onload = function() { imgElement.src = url; };
		tester.onerror = next;
		tester.src = url;
	};
	next();
}

// Desactivado: reparación automática de imágenes para evitar 404 innecesarios
(function repairMissingLandingImages(){
	return; // noop intencional
})();

// Helper: agregar por nombre base buscando extensión disponible SOLO en la ruta exacta indicada
window.addInstagramPostByName = function(baseName, altText) {
    // Solo probar .jpg para evitar 404 de extensiones inexistentes
    var exts = ['.jpg'];
	var basePath = '/dashboard_empresa/views/landing/assets/images/instagram/';
	var candidates = exts.map(function(ext){ return basePath + baseName + ext; });
	var idx = 0;
	var tester = new Image();
	var tryNext = function() {
		if (idx >= candidates.length) return; // no encontrada
		var candidate = candidates[idx++];
        tester.onload = function(){ addInstagramPost({ image: candidate, alt: altText || baseName }); };
        tester.onerror = function(){ /* no-op: no más extensiones a probar */ };
		tester.src = candidate;
	};
	tryNext();
};

// Fallback estático para Instagram (compatible con GitHub Pages o entornos sin PHP)
function loadStaticInstagramFallback() {
    try {
        const photosWrapper = document.getElementById('instagram-photos-wrapper');
        const videosWrapper = document.getElementById('instagram-videos-wrapper');
        const skeleton = document.getElementById('ig-skeleton');

        if (skeleton) skeleton.style.display = 'none';
        if (!photosWrapper && !videosWrapper) return;

        // Lista estática de medios locales (para GitHub Pages u otros entornos sin PHP)
        // Videos locales
        const staticItems = [
            {
                type: 'video',
                name: 'Presentacion',
                url: 'assets/videos/presentacion.mp4',
                poster: 'assets/images/instagram/foto1.jpg'
            },
            {
                type: 'video',
                name: 'SR Pez Reel',
                url: 'assets/videos/sr-pez-reel.mp4',
                poster: 'assets/images/instagram/foto2.jpg'
            },
            {
                type: 'video',
                name: 'Video titulo',
                url: 'assets/videos/video-titulo.mp4',
                poster: 'assets/images/instagram/mesa.jpg'
            },
            {
                type: 'video',
                name: 'Video titulo alt',
                url: 'assets/videos/video titulo.mp4',
                poster: 'assets/images/instagram/foto3.jpg'
            },
            // Fotos locales
            { type: 'image', name: 'Mesa',   url: 'assets/images/instagram/mesa.jpg' },
            { type: 'image', name: 'Foto 1', url: 'assets/images/instagram/foto1.jpg' },
            { type: 'image', name: 'Foto 2', url: 'assets/images/instagram/foto2.jpg' },
            { type: 'image', name: 'Foto 3', url: 'assets/images/instagram/foto3.jpg' },
            { type: 'image', name: 'Foto 4', url: 'assets/images/instagram/foto4.jpg' },
            { type: 'image', name: 'Foto 5', url: 'assets/images/instagram/foto5.jpg' }
        ];

        window._loadedIgUrls = window._loadedIgUrls || new Set();

        staticItems.forEach(item => {
            if (!item || !item.url || window._loadedIgUrls.has(item.url)) return;

            const slide = document.createElement('div');
            slide.className = 'swiper-slide';

            if (item.type === 'video' && videosWrapper) {
                const box = document.createElement('div');
                box.className = 'insta-aspect v9x16';
                const vid = document.createElement('video');
                vid.src = item.url;
                vid.playsInline = true;
                vid.autoplay = true;
                vid.muted = true;
                vid.loop = true;
                if (item.poster) vid.poster = item.poster;
                vid.style.cssText = 'background:#000;';
                vid.addEventListener('error', function () { slide.style.display = 'none'; });
                box.appendChild(vid);
                slide.appendChild(box);
                videosWrapper.appendChild(slide);
            } else if (photosWrapper) {
                const box = document.createElement('div');
                box.className = 'insta-aspect square';
                const imgElement = document.createElement('img');
                imgElement.src = item.url;
                imgElement.alt = item.name || 'Instagram';
                imgElement.loading = 'lazy';
                imgElement.decoding = 'async';
                imgElement.addEventListener('error', function () { slide.style.display = 'none'; });
                box.appendChild(imgElement);
                slide.appendChild(box);
                photosWrapper.appendChild(slide);
            }

            window._loadedIgUrls.add(item.url);
        });

        if (Array.isArray(window.instagramSwipers)) {
            window.instagramSwipers.forEach(sw => { try { sw.update(); } catch (e) { } });
        }
    } catch (e) {
        console.warn('No se pudo cargar el fallback estático de Instagram:', e);
    }
}

// Cargar imágenes de Instagram desde API (con fallback estático)
(async function loadInstagramImages() {
    try {
        const res = await fetch('api/instagram-images.php', { cache: 'no-store' });
        const items = await res.json();
        const photosWrapper = document.getElementById('instagram-photos-wrapper');
        const videosWrapper = document.getElementById('instagram-videos-wrapper');
        const skeleton = document.getElementById('ig-skeleton');
        if (!Array.isArray(items) || (!photosWrapper && !videosWrapper)) {
            // Si la respuesta no es válida, usar fallback estático
            return loadStaticInstagramFallback();
        }

        window._loadedIgUrls = window._loadedIgUrls || new Set();

        // Limitar cantidad: 4 videos y 10 fotos
        const videos = items.filter(i => i.type === 'video').slice(0, 4);
        const photos = items.filter(i => i.type !== 'video').slice(0, 10);
        const limitedItems = [...videos, ...photos];

        const createOverlay = (name) => {
            if (!name) return null;
            const overlay = document.createElement('div');
            overlay.className = 'insta-overlay';
            const icon = document.createElement('div');
            icon.className = 'insta-overlay-icon';
            icon.innerHTML = '<i class="fab fa-instagram"></i>';
            const content = document.createElement('div');
            content.className = 'insta-overlay-content';
            const title = document.createElement('div');
            title.className = 'insta-overlay-title';
            // Formatear el nombre: convertir guiones y guiones bajos a espacios, capitalizar
            const formattedName = name
                .replace(/[-_]/g, ' ')
                .replace(/\b\w/g, l => l.toUpperCase())
                .trim();
            title.textContent = formattedName;
            content.appendChild(title);
            overlay.appendChild(icon);
            overlay.appendChild(content);
            return overlay;
        };

        const appendSlide = (item) => {
            if (!item || !item.url || window._loadedIgUrls.has(item.url)) return;
            const slide = document.createElement('div');
            slide.className = 'swiper-slide';
            if (item.type === 'video' && videosWrapper) {
                const box = document.createElement('div');
                box.className = 'insta-aspect v9x16';
                const vid = document.createElement('video');
                vid.src = item.url;
                vid.playsInline = true;
                vid.autoplay = true;
                vid.muted = true;
                vid.loop = true;
                vid.controls = true;
                if (item.poster) vid.poster = item.poster;
                vid.style.cssText = 'background:#000;';
                vid.addEventListener('error', function () {
                    // Fallback: si el video no carga (por ejemplo en GitHub Pages),
                    // mostrar la imagen de póster en su lugar en vez de ocultar el slide.
                    if (item.poster) {
                        const imgFallback = document.createElement('img');
                        imgFallback.src = item.poster;
                        imgFallback.alt = item.name || 'Instagram';
                        imgFallback.loading = 'lazy';
                        imgFallback.decoding = 'async';
                        box.innerHTML = '';
                        box.appendChild(imgFallback);
                    } else {
                        slide.style.display = 'none';
                    }
                });
                vid.addEventListener('mouseenter', function(){
                  if (Array.isArray(window.instagramSwipers)) { window.instagramSwipers.forEach(sw => { try { sw.autoplay.stop(); } catch(e) {} }); }
                });
                vid.addEventListener('mouseleave', function(){
                  if (Array.isArray(window.instagramSwipers)) { window.instagramSwipers.forEach(sw => { try { sw.autoplay.start(); } catch(e) {} }); }
                });
                const overlay = createOverlay(item.name);
                if (overlay) box.appendChild(overlay);
                box.appendChild(vid);
                slide.appendChild(box);
                videosWrapper.appendChild(slide);
            } else if (photosWrapper) {
                const box = document.createElement('div');
                box.className = 'insta-aspect square';
                const imgElement = document.createElement('img');
                imgElement.src = item.url;
                imgElement.alt = item.name || 'Instagram';
                imgElement.loading = 'lazy';
                imgElement.decoding = 'async';
                imgElement.style.cssText = '';
                imgElement.addEventListener('error', function() { slide.style.display = 'none'; });
                const overlay = createOverlay(item.name);
                if (overlay) box.appendChild(overlay);
                box.appendChild(imgElement);
                slide.appendChild(box);
                photosWrapper.appendChild(slide);
            }
            slide.setAttribute('data-name', item.name || '');
            // Agregar evento click para abrir lightbox
            slide.addEventListener('click', function() {
                const lb = document.getElementById('igLightbox');
                if (!lb) return;
                const img = lb.querySelector('.ig-lightbox__image');
                const vid = lb.querySelector('.ig-lightbox__video');
                const caption = lb.querySelector('.ig-lightbox__caption');
            if (item.type === 'video') {
                    if (vid && img) {
                        vid.src = item.url;
                        if (item.poster) vid.poster = item.poster;
                        vid.style.display = 'block';
                        img.style.display = 'none';
                        caption.textContent = item.name ? item.name.replace(/[-_]/g, ' ').replace(/\b\w/g, l => l.toUpperCase()) : '';
                    }
                } else {
                    if (img && vid) {
                        img.src = item.url;
                        img.style.display = 'block';
                        vid.style.display = 'none';
                        caption.textContent = item.name ? item.name.replace(/[-_]/g, ' ').replace(/\b\w/g, l => l.toUpperCase()) : '';
                    }
                }
                lb.style.display = 'block';
                document.body.style.overflow = 'hidden';
            });
            window._loadedIgUrls.add(item.url);
        };

        limitedItems.forEach(appendSlide);

        if (skeleton) skeleton.style.display = 'none';
        if (Array.isArray(window.instagramSwipers)) {
            window.instagramSwipers.forEach(sw => { try { sw.update(); } catch (e) { } });
        }
    } catch (e) {
        console.warn('No se pudieron cargar las imágenes de Instagram:', e);
        const skeleton = document.getElementById('ig-skeleton');
        if (skeleton) skeleton.style.display = 'none';
        // En entornos sin PHP (por ejemplo, GitHub Pages) usar fallback estático
        loadStaticInstagramFallback();
    }
})();

  // Refresco automático: re-consulta nuevas imágenes cada 5 minutos
  (function autoRefreshInstagramImages(){
    const REFRESH_MS = 300000; // 5 minutos
    async function refresh() {
        try {
            const res = await fetch('api/instagram-images.php', { cache: 'no-store' });
            const items = await res.json();
        const photosWrapper = document.getElementById('instagram-photos-wrapper');
            const videosWrapper = document.getElementById('instagram-videos-wrapper');
            if (!Array.isArray(items) || (!photosWrapper && !videosWrapper)) return;
            window._loadedIgUrls = window._loadedIgUrls || new Set();
            let added = 0;
            const videos = items.filter(i => i.type === 'video').slice(0, 4);
            const photos = items.filter(i => i.type !== 'video').slice(0, 10);
            const limited = [...videos, ...photos];
            limited.forEach((it) => {
                if (!it || !it.url || window._loadedIgUrls.has(it.url)) return;
                const slide = document.createElement('div');
                slide.className = 'swiper-slide';
                if (it.type === 'video' && videosWrapper) {
                    const box = document.createElement('div');
                    box.className = 'insta-aspect v9x16';
                    const vid = document.createElement('video');
                    vid.src = it.url;
                    vid.playsInline = true;
                    vid.autoplay = true;
                    vid.muted = true;
                    vid.loop = true;
                    if (it.poster) vid.poster = it.poster;
                    vid.style.cssText = 'background:#000;';
                    vid.addEventListener('error', function(){ slide.style.display = 'none'; });
                    vid.addEventListener('mouseenter', function(){ if (Array.isArray(window.instagramSwipers)) { window.instagramSwipers.forEach(sw => { try { sw.autoplay.stop(); } catch(e) {} }); } });
                    vid.addEventListener('mouseleave', function(){ if (Array.isArray(window.instagramSwipers)) { window.instagramSwipers.forEach(sw => { try { sw.autoplay.start(); } catch(e) {} }); } });
                    box.appendChild(vid);
                    slide.appendChild(box);
                    videosWrapper.appendChild(slide);
                } else {
                    const box = document.createElement('div');
                    box.className = 'insta-aspect square';
                    const img = document.createElement('img');
                    img.src = it.url;
                    img.alt = it.name || 'Instagram';
                    img.loading = 'lazy';
                    img.decoding = 'async';
                    img.style.cssText = '';
                    img.addEventListener('error', function(){ slide.style.display = 'none'; });
                    box.appendChild(img);
                    slide.appendChild(box);
                    if (photosWrapper) photosWrapper.appendChild(slide);
                }
                slide.setAttribute('data-name', it.name || '');
                window._loadedIgUrls.add(it.url);
                added++;
            });
            if (added > 0 && Array.isArray(window.instagramSwipers)) { window.instagramSwipers.forEach(sw => { try { sw.update(); } catch(e) {} }); }
        } catch(e) {
            // silencioso
        }
    }
    // Primer refresco inmediato y posteriores cada REFRESH_MS
    refresh();
    setInterval(refresh, REFRESH_MS);

    // También refrescar al volver al tab o ventana
    window.addEventListener('focus', refresh);
    document.addEventListener('visibilitychange', () => { if (!document.hidden) refresh(); });
})();

// (Eliminado) Lógica temporal para limpiar imágenes legacy. Ya no es necesaria porque se corrigió el HTML.

// Cargar opcionalmente embeds oficiales por lista de permalinks (modo mixto)
(async function loadInstagramEmbedsOptional(){
    try {
        const res = await fetch('api/instagram-embeds.json', { cache: 'no-store' });
        const permalinks = await res.json();
        if (!Array.isArray(permalinks) || permalinks.length === 0) return; // nada que hacer

        const wrapper = document.getElementById('instagram-swiper-wrapper');
        if (!wrapper) return;

        // Insertar slides con blockquote
        permalinks.forEach((link) => {
            if (!link || typeof link !== 'string') return;
            const slide = document.createElement('div');
            slide.className = 'swiper-slide';
            const block = document.createElement('blockquote');
            block.className = 'instagram-media';
            block.setAttribute('data-instgrm-permalink', link);
            block.setAttribute('data-instgrm-version', '14');
            slide.appendChild(block);
            wrapper.appendChild(slide);
        });

        // Cargar script de Instagram una sola vez
        const ensureEmbedScript = () => new Promise((resolve) => {
            if (window.instgrm && window.instgrm.Embeds) return resolve();
            const s = document.createElement('script');
            s.async = true;
            s.src = 'https://www.instagram.com/embed.js';
            s.onload = () => resolve();
            document.head.appendChild(s);
        });

        await ensureEmbedScript();
        if (window.instgrm && window.instgrm.Embeds && typeof window.instgrm.Embeds.process === 'function') {
            try { window.instgrm.Embeds.process(); } catch(e) {}
        }

        // Post-proceso: forzar ancho y centrado de blockquotes
        const blocks = document.querySelectorAll('.instagram-carousel blockquote.instagram-media');
        blocks.forEach((b)=>{
            b.style.margin = '0 auto';
            b.style.width = '100%';
            b.style.maxWidth = '420px';
            b.style.minWidth = '0';
            b.style.borderRadius = '12px';
        });

        if (window.instagramSwiper && typeof window.instagramSwiper.update === 'function') {
            window.instagramSwiper.update();
        }
    } catch(e) {
        // silencioso
    }
})();

// ===== DARK MODE / LIGHT MODE TOGGLE =====
(function setupThemeToggle() {
  // Asegurar que el DOM esté listo
  const init = () => {
    const themeToggle = document.getElementById('theme-toggle');
    const themeIcon = document.getElementById('theme-icon');
    
    if (!themeToggle || !themeIcon) {
      // Si no están listos, intentar de nuevo
      if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
        return;
      }
      console.warn('Theme toggle elements not found');
      return;
    }

    // Función para actualizar el icono según el tema
    function updateThemeIcon(theme) {
      if (!themeIcon) return;
      if (theme === 'dark') {
        themeIcon.classList.remove('fa-moon');
        themeIcon.classList.add('fa-sun');
      } else {
        themeIcon.classList.remove('fa-sun');
        themeIcon.classList.add('fa-moon');
      }
    }

    // Cargar tema guardado o usar 'dark' por defecto
    const savedTheme = localStorage.getItem('theme') || 'dark';
    document.documentElement.setAttribute('data-theme', savedTheme);
    updateThemeIcon(savedTheme);

    // Event listener para el botón de toggle
    themeToggle.addEventListener('click', function(e) {
      e.preventDefault();
      e.stopPropagation();
      
      const currentTheme = document.documentElement.getAttribute('data-theme') || 'dark';
      const newTheme = currentTheme === 'light' ? 'dark' : 'light';
      
      // Aplicar nuevo tema
      document.documentElement.setAttribute('data-theme', newTheme);
      localStorage.setItem('theme', newTheme);
      updateThemeIcon(newTheme);
      
      // Animación del botón
      themeToggle.style.transition = 'transform 0.3s ease';
      themeToggle.style.transform = 'rotate(360deg)';
      setTimeout(() => {
        themeToggle.style.transform = 'rotate(0deg)';
      }, 300);
      
      // Notificación Toastify (si está disponible)
      if (window.Toastify) {
        Toastify({
          text: newTheme === 'dark' ? '🌙 Modo oscuro activado' : '☀️ Modo claro activado',
          duration: 2000,
          gravity: "top",
          position: "right",
          style: {
            background: newTheme === 'dark' ? 
              "linear-gradient(135deg, #2c3e50, #34495e)" : 
              "linear-gradient(135deg, #f39c12, #f1c40f)",
            borderRadius: "12px"
          }
        }).showToast();
      } else {
        // Fallback: console log si no hay Toastify
        console.log(newTheme === 'dark' ? '🌙 Modo oscuro activado' : '☀️ Modo claro activado');
      }
    });
  };

  // Inicializar inmediatamente si el DOM ya está listo, o esperar
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    // DOM ya está listo
    init();
  }
})();

// ===== FAQ INTERACTIVO =====
(function setupInteractiveFAQ() {
  const init = () => {
    const faqItems = document.querySelectorAll('.faq-item');
    const faqSearch = document.getElementById('faq-search');
    const categoryBtns = document.querySelectorAll('.faq-category-btn');
    const noResults = document.getElementById('faq-no-results');
    
    if (!faqItems.length) return;

    // Toggle FAQ items
    faqItems.forEach(item => {
      const header = item.querySelector('.faq-header');
      const toggle = item.querySelector('.faq-toggle');
      
      if (header) {
        header.addEventListener('click', () => {
          const isActive = item.classList.contains('active');
          // Cerrar otros items si se quiere (opcional: acordeón)
          // faqItems.forEach(i => i.classList.remove('active'));
          item.classList.toggle('active');
          if (toggle) {
            toggle.setAttribute('aria-expanded', !isActive);
          }
        });
      }
    });

    // Búsqueda
    if (faqSearch) {
      faqSearch.addEventListener('input', (e) => {
        const query = e.target.value.toLowerCase().trim();
        filterFAQs(query, null);
      });
    }

    // Filtros por categoría
    categoryBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        categoryBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        const category = btn.getAttribute('data-category');
        const query = faqSearch ? faqSearch.value.toLowerCase().trim() : '';
        filterFAQs(query, category === 'all' ? null : category);
      });
    });

    function filterFAQs(query, category) {
      let visibleCount = 0;
      
      faqItems.forEach(item => {
        const text = item.textContent.toLowerCase();
        const itemCategory = item.getAttribute('data-category');
        const matchesSearch = !query || text.includes(query);
        const matchesCategory = !category || itemCategory === category;
        
        if (matchesSearch && matchesCategory) {
          item.classList.remove('hidden');
          visibleCount++;
        } else {
          item.classList.add('hidden');
          item.classList.remove('active');
        }
      });

      if (noResults) {
        noResults.style.display = visibleCount === 0 ? 'block' : 'none';
      }
    }
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();

// ===== MULTI-IDIOMA =====
(function setupMultiLanguage() {
  // Función para traducir elementos
  function translatePage(lang) {
    // Verificar que translations esté cargado
    if (typeof window.translations === 'undefined') {
      console.error('❌ Translations not loaded!');
      return false;
    }

    const t = window.translations && window.translations[lang];
    if (!t) {
      console.error('❌ Translations not available for language:', lang);
      console.log('Available languages:', Object.keys(window.translations || {}));
      return false;
    }

    console.log('🔄 Translating page to:', lang);
    console.log('📚 Translations object:', t);

    // Traducir todos los elementos con data-translate
    const elements = document.querySelectorAll('[data-translate]');
    console.log('📝 Found', elements.length, 'elements to translate');
    
    if (elements.length === 0) {
      console.warn('⚠️ No elements with data-translate found!');
      return false;
    }
    
    let translated = 0;
    let failed = 0;
    
    elements.forEach((el, index) => {
      const key = el.getAttribute('data-translate');
      if (!key) {
        console.warn('Element', index, 'has no data-translate key');
        return;
      }
      
      const keys = key.split('.');
      let value = t;
      
      // Navegar por las claves anidadas
      for (let i = 0; i < keys.length; i++) {
        if (value && typeof value === 'object') {
          value = value[keys[i]];
        } else {
          value = undefined;
          break;
        }
      }
      
      if (value && typeof value === 'string' && value.trim() !== '') {
        try {
          // Si es un input o textarea, actualizar placeholder
          if ((el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') && el.type !== 'submit' && el.type !== 'button') {
            el.placeholder = value;
            translated++;
          }
          // Si es un option, actualizar textContent
          else if (el.tagName === 'OPTION') {
            el.textContent = value;
            translated++;
          }
          // Si es un span, actualizar textContent
          else if (el.tagName === 'SPAN') {
            el.textContent = value;
            translated++;
          }
          // Para otros elementos (h1, h2, h3, p, a, button, etc.)
          else {
            // Guardar el contenido HTML original si tiene hijos importantes
            const hasImportantChildren = el.querySelector('svg, img, i.fas, i.fab, .icon, [class*="icon"], use');
            
            if (!hasImportantChildren) {
              // Si no tiene hijos importantes, simplemente reemplazar el texto
              el.textContent = value;
            } else {
              // Si tiene hijos importantes, preservarlos y solo actualizar el texto
              // Buscar todos los nodos de texto directos
              let firstTextNode = null;
              const childNodes = Array.from(el.childNodes);
              
              // Encontrar el primer nodo de texto que no esté vacío
              for (let node of childNodes) {
                if (node.nodeType === Node.TEXT_NODE && node.textContent.trim()) {
                  firstTextNode = node;
                  break;
                }
              }
              
              if (firstTextNode) {
                // Reemplazar el primer nodo de texto
                firstTextNode.textContent = value;
                // Eliminar otros nodos de texto (pero mantener elementos)
                childNodes.forEach(node => {
                  if (node.nodeType === Node.TEXT_NODE && node !== firstTextNode && node.textContent.trim()) {
                    node.textContent = '';
                  }
                });
              } else {
                // Si no hay nodos de texto, insertar el texto al principio
                el.insertBefore(document.createTextNode(value), el.firstChild);
              }
            }
            translated++;
          }
        } catch (err) {
          console.error('Error translating element', index, 'with key', key, ':', err);
          failed++;
        }
      } else {
        if (index < 5) { // Solo mostrar los primeros 5 errores para no saturar la consola
          console.warn('⚠️ Translation not found or invalid for key:', key, 'Value:', value);
        }
        failed++;
      }
    });

    // Actualizar atributo lang
    document.documentElement.setAttribute('lang', lang);
    const langText = document.getElementById('lang-text');
    if (langText) langText.textContent = lang.toUpperCase();
    localStorage.setItem('language', lang);
    
    console.log('✅ Translated', translated, 'elements');
    if (failed > 0) {
      console.warn('⚠️ Failed to translate', failed, 'elements');
    }
    
    // Notificación opcional
    if (window.Toastify) {
      Toastify({
        text: lang === 'es' ? '🇪🇸 Idioma cambiado a Español' : '🇺🇸 Language changed to English',
        duration: 2000,
        gravity: "top",
        position: "right",
        style: {
          background: "linear-gradient(135deg, #4a90e2, #2c7da0)",
          borderRadius: "12px"
        }
      }).showToast();
    }
    
    return translated > 0;
  }

  const init = () => {
    const langToggle = document.getElementById('lang-toggle');
    const langText = document.getElementById('lang-text');
    
    // Si no hay botón de toggle, no hacer nada
    if (!langToggle) {
      console.warn('⚠️ Language toggle button not found');
      return;
    }

    console.log('🌐 Setting up language toggle...');

    // Esperar a que translations.js se cargue
    const checkTranslations = () => {
      if (typeof window.translations === 'undefined') {
        console.log('⏳ Waiting for translations.js to load...');
        setTimeout(checkTranslations, 100);
        return;
      }

      console.log('✅ Translations loaded!');

      // Cargar idioma guardado o detectar
      const savedLang = localStorage.getItem('language') || 'es';
      document.documentElement.setAttribute('lang', savedLang);
      if (langText) langText.textContent = savedLang.toUpperCase();

      // Toggle idioma - Agregar evento click
      langToggle.addEventListener('click', function(e) {
        e.preventDefault();
        e.stopPropagation();
        console.log('🖱️ Language toggle clicked');
        
        const current = document.documentElement.getAttribute('lang') || localStorage.getItem('language') || 'es';
        const newLang = current === 'es' ? 'en' : 'es';
        console.log('🔄 Changing language from', current, 'to', newLang);
        
        const success = translatePage(newLang);
        if (!success) {
          console.error('❌ Failed to translate page');
        }
      });

      // Aplicar idioma guardado al cargar
      translatePage(savedLang);
    };

    // Iniciar verificación
    checkTranslations();
  };

  // Ejecutar cuando el DOM esté listo
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    // Si ya está cargado, ejecutar inmediatamente
    setTimeout(init, 100);
  }
})();

// ===== TESTIMONIOS CON VIDEO =====
(function setupTestimonialVideos() {
  console.log('🎬 Setting up testimonial videos...');
  
  // Función para manejar el click en el botón de play
  function handlePlayButtonClick(e) {
    e.preventDefault();
    e.stopPropagation();
    
    console.log('🖱️ Play button clicked!', this);
    
    const videoContainer = this.closest('.testimonial-video');
    if (!videoContainer) {
      console.error('❌ No video container found');
      return;
    }
    
    const videoElement = videoContainer.querySelector('.testimonial-video-element');
    const thumbnail = videoContainer.querySelector('.testimonial-thumbnail') || videoContainer.querySelector('img');
    
    console.log('📹 Video element:', videoElement);
    console.log('🖼️ Thumbnail:', thumbnail);
    
    if (!videoElement) {
      console.error('❌ No video element found');
      return;
    }
    
    // Si es un div con contenido embebido (HTML5 animado)
    if (videoElement.tagName === 'DIV') {
      console.log('🎬 Playing testimonial video (DIV)');
      
      // Ocultar botón y thumbnail primero
      this.style.setProperty('display', 'none', 'important');
      this.style.setProperty('opacity', '0', 'important');
      this.style.setProperty('visibility', 'hidden', 'important');
      
      if (thumbnail) {
        thumbnail.style.setProperty('display', 'none', 'important');
        thumbnail.style.setProperty('opacity', '0', 'important');
        thumbnail.style.setProperty('visibility', 'hidden', 'important');
      }
      
      // Agregar clase playing al contenedor
      videoContainer.classList.add('playing');
      
      // Cambiar overflow del contenedor para que se vea el contenido
      videoContainer.style.setProperty('overflow', 'visible', 'important');
      videoContainer.style.setProperty('border-radius', '12px', 'important');
      
      // Asegurar que el contenedor interno tenga display flex
      const innerDiv = videoElement.querySelector('div');
      if (innerDiv) {
        innerDiv.style.setProperty('display', 'flex', 'important');
        innerDiv.style.setProperty('flex-direction', 'column', 'important');
        innerDiv.style.setProperty('align-items', 'center', 'important');
        innerDiv.style.setProperty('justify-content', 'center', 'important');
        innerDiv.style.setProperty('width', '100%', 'important');
        innerDiv.style.setProperty('height', '100%', 'important');
      }
      
      // Forzar todas las propiedades necesarias para mostrar el elemento
      // IMPORTANTE: display: flex debe ir primero para que align-items y justify-content funcionen
      videoElement.style.setProperty('display', 'flex', 'important');
      videoElement.style.setProperty('flex-direction', 'column', 'important');
      videoElement.style.setProperty('align-items', 'center', 'important');
      videoElement.style.setProperty('justify-content', 'center', 'important');
      videoElement.style.setProperty('visibility', 'visible', 'important');
      videoElement.style.setProperty('opacity', '1', 'important');
      videoElement.style.setProperty('z-index', '100', 'important');
      videoElement.style.setProperty('pointer-events', 'auto', 'important');
      videoElement.style.setProperty('position', 'absolute', 'important');
      videoElement.style.setProperty('top', '0', 'important');
      videoElement.style.setProperty('left', '0', 'important');
      videoElement.style.setProperty('width', '100%', 'important');
      videoElement.style.setProperty('height', '100%', 'important');
      videoElement.style.setProperty('background', 'linear-gradient(135deg, #0b1b26 0%, #0f2431 100%)', 'important');
      videoElement.style.setProperty('color', '#eaf4ff', 'important');
      videoElement.style.setProperty('padding', '40px', 'important');
      videoElement.style.setProperty('text-align', 'center', 'important');
      videoElement.style.setProperty('box-sizing', 'border-box', 'important');
      
      // Agregar animación de entrada
      videoElement.style.animation = 'fadeInUp 0.8s ease-out forwards';
      
      console.log('✅ Video element styles applied:', {
        display: videoElement.style.display,
        visibility: videoElement.style.visibility,
        opacity: videoElement.style.opacity,
        zIndex: videoElement.style.zIndex
      });
      
      // Verificar que el elemento sea visible
      setTimeout(() => {
        const computedStyle = window.getComputedStyle(videoElement);
        console.log('✅ Computed styles:', {
          display: computedStyle.display,
          visibility: computedStyle.visibility,
          opacity: computedStyle.opacity,
          zIndex: computedStyle.zIndex,
          position: computedStyle.position
        });
      }, 100);
    }
    // Si es un iframe
    else if (videoElement.tagName === 'IFRAME') {
      console.log('🎬 Playing testimonial video (IFRAME)');
      videoContainer.classList.add('playing');
      videoElement.style.setProperty('display', 'block', 'important');
      if (thumbnail) thumbnail.style.setProperty('display', 'none', 'important');
      this.style.setProperty('display', 'none', 'important');
    } 
    // Si es un video HTML5
    else if (videoElement.tagName === 'VIDEO') {
      console.log('🎬 Playing testimonial video (VIDEO)');
      videoContainer.classList.add('playing');
      videoElement.style.setProperty('display', 'block', 'important');
      if (thumbnail) thumbnail.style.setProperty('display', 'none', 'important');
      this.style.setProperty('display', 'none', 'important');
      videoElement.play().catch(err => {
        console.warn('Error al reproducir video:', err);
        videoContainer.classList.remove('playing');
      });
    }
  }
  
  // Usar delegación de eventos para capturar clicks en botones que se cargan dinámicamente
  function init() {
    console.log('🔍 Initializing testimonial videos...');
    
    // Delegación de eventos en el documento
    document.addEventListener('click', function(e) {
      // Verificar si el click fue en un botón de play
      const playBtn = e.target.closest('.testimonial-play-btn');
      if (playBtn) {
        handlePlayButtonClick.call(playBtn, e);
      }
    });
    
    // También intentar agregar eventos directos a los botones existentes
    const playButtons = document.querySelectorAll('.testimonial-play-btn');
    console.log('📊 Found', playButtons.length, 'play buttons');
    
    playButtons.forEach((btn, index) => {
      console.log(`🔘 Setting up button ${index + 1}:`, btn);
      btn.addEventListener('click', handlePlayButtonClick);
    });
    
    // Esperar un poco más por si Swiper carga los elementos después
    setTimeout(() => {
      const playButtonsDelayed = document.querySelectorAll('.testimonial-play-btn');
      console.log('📊 After delay, found', playButtonsDelayed.length, 'play buttons');
      
      playButtonsDelayed.forEach((btn, index) => {
        // Solo agregar evento si no tiene uno ya
        if (!btn.hasAttribute('data-listener-added')) {
          console.log(`🔘 Adding delayed listener to button ${index + 1}`);
          btn.setAttribute('data-listener-added', 'true');
          btn.addEventListener('click', handlePlayButtonClick);
        }
      });
    }, 1000);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    // Si ya está cargado, esperar un poco para que Swiper se inicialice
    setTimeout(init, 500);
  }
})();

// ===== BOTONES DE COMPARTIR =====
(function setupShareButtons() {
  const init = () => {
    const shareButtons = document.querySelectorAll('.share-btn');
    const currentUrl = window.location.href;
    const title = document.title;
    const text = 'Conoce SR PEZ - Del Mar a tu Mesa | Distribuidora de pescados y mariscos premium';

    shareButtons.forEach(btn => {
      btn.addEventListener('click', function() {
        const platform = this.getAttribute('data-platform');
        let shareUrl = '';

        switch(platform) {
          case 'facebook':
            shareUrl = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(currentUrl)}`;
            window.open(shareUrl, '_blank', 'width=600,height=400');
            break;
          case 'twitter':
            shareUrl = `https://twitter.com/intent/tweet?url=${encodeURIComponent(currentUrl)}&text=${encodeURIComponent(text)}`;
            window.open(shareUrl, '_blank', 'width=600,height=400');
            break;
          case 'whatsapp':
            shareUrl = `https://wa.me/?text=${encodeURIComponent(text + ' ' + currentUrl)}`;
            window.open(shareUrl, '_blank');
            break;
          case 'linkedin':
            shareUrl = `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(currentUrl)}`;
            window.open(shareUrl, '_blank', 'width=600,height=400');
            break;
          case 'copy':
            navigator.clipboard.writeText(currentUrl).then(() => {
              if (window.Toastify) {
                Toastify({
                  text: '✅ Enlace copiado al portapapeles',
                  duration: 2000,
                  gravity: "top",
                  position: "right",
                  style: {
                    background: "linear-gradient(135deg, #39a0ff, #00d4ff)",
                    borderRadius: "12px"
                  }
                }).showToast();
              } else {
                alert('Enlace copiado al portapapeles');
              }
            }).catch(err => {
              console.error('Error al copiar:', err);
            });
            break;
        }
      });
    });
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();