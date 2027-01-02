const menuButton=document.querySelector('.menu-toggle');const nav=document.querySelector('.nav');menuButton?.addEventListener('click',()=>{const open=nav.classList.toggle('open');menuButton.setAttribute('aria-expanded',String(open));});nav?.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');menuButton?.setAttribute('aria-expanded','false');}));const projectGrid=document.querySelector('.grid');if(projectGrid){const priority={"promo-video":0,"documentary":1,"commercial":2,"short-film":3,"other":4};const cards=[...projectGrid.querySelectorAll('.project')];cards.sort((a,b)=>(priority[a.dataset.category]??99)-(priority[b.dataset.category]??99));cards.forEach(card=>projectGrid.append(card));}document.querySelectorAll('[data-filter-group]').forEach(group=>{const section=group.closest('section');const cards=section?.querySelectorAll('[data-category]')||[];group.querySelectorAll('.filter').forEach(button=>button.addEventListener('click',()=>{group.querySelectorAll('.filter').forEach(item=>item.classList.remove('active'));button.classList.add('active');const category=button.dataset.filter;cards.forEach(card=>{card.hidden=category!=='all'&&card.dataset.category!==category;});}));});const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('visible');observer.unobserve(entry.target);}}),{threshold:.12});document.querySelectorAll('.reveal').forEach(el=>observer.observe(el));document.querySelector('#year').textContent=new Date().getFullYear();

/* Desktop-only subtle magnetic response for existing call-to-action links */
(() => {
  const desktopPointer = window.matchMedia('(hover: hover) and (pointer: fine) and (min-width: 761px)');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  if (!desktopPointer.matches || reducedMotion.matches) return;

  document.querySelectorAll('.hero-button, .nav .contact-link, .about-copy .under-link').forEach((button) => {
    button.addEventListener('pointermove', (event) => {
      const rect = button.getBoundingClientRect();
      const offsetX = (event.clientX - (rect.left + rect.width / 2)) * 0.08;
      const offsetY = (event.clientY - (rect.top + rect.height / 2)) * 0.08;
      const x = Math.max(-4, Math.min(4, offsetX));
      const y = Math.max(-4, Math.min(4, offsetY));
      button.style.transform = `translate3d(${x}px, ${y}px, 0)`;
    });
    button.addEventListener('pointerleave', () => {
      button.style.transform = '';
    });
  });
})();


/* Selected Work YouTube modal player */
(() => {
  const projectLinks = document.querySelectorAll('#portfolio .project > a[href]');
  if (!projectLinks.length) return;

  const modal = document.createElement('div');
  modal.className = 'video-modal';
  modal.setAttribute('aria-hidden', 'true');
  modal.innerHTML = `
    <div class="video-modal__dialog" role="dialog" aria-modal="true" aria-label="Project video player">
      <button class="video-modal__close" type="button" aria-label="Close video">×</button>
      <div class="video-modal__frame"></div>
    </div>`;
  document.body.append(modal);

  const frame = modal.querySelector('.video-modal__frame');
  const closeButton = modal.querySelector('.video-modal__close');
  let lastTrigger = null;

  const getVideoId = (url) => {
    try {
      const parsed = new URL(url, window.location.href);
      if (parsed.hostname === 'youtu.be' || parsed.hostname.endsWith('.youtu.be')) {
        return parsed.pathname.split('/').filter(Boolean)[0] || null;
      }
      if (parsed.hostname.includes('youtube.com')) {
        if (parsed.pathname === '/watch') return parsed.searchParams.get('v');
        const parts = parsed.pathname.split('/').filter(Boolean);
        if (['embed','shorts','live'].includes(parts[0])) return parts[1] || null;
      }
    } catch (_) {}
    return null;
  };

  const closeModal = () => {
    if (!modal.classList.contains('is-open')) return;
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('video-modal-open');
    frame.replaceChildren();
    if (lastTrigger) lastTrigger.focus({ preventScroll:true });
  };

  projectLinks.forEach((link) => {
    link.addEventListener('click', (event) => {
      if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const videoId = getVideoId(link.href);
      if (!videoId) return;
      event.preventDefault();
      lastTrigger = link;
      const iframe = document.createElement('iframe');
      iframe.src = `https://www.youtube-nocookie.com/embed/${encodeURIComponent(videoId)}?autoplay=1&rel=0&modestbranding=1`;
      iframe.title = link.getAttribute('aria-label') || link.querySelector('img')?.alt || 'Portfolio project video';
      iframe.loading = 'eager';
      iframe.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share';
      iframe.referrerPolicy = 'strict-origin-when-cross-origin';
      iframe.allowFullscreen = true;
      frame.replaceChildren(iframe);
      modal.classList.add('is-open');
      modal.setAttribute('aria-hidden', 'false');
      document.body.classList.add('video-modal-open');
      closeButton.focus({ preventScroll:true });
    });
  });

  closeButton.addEventListener('click', closeModal);
  modal.addEventListener('click', (event) => {
    if (event.target === modal) closeModal();
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') closeModal();
  });
})();


/* Smooth, seamless and draggable equipment carousel */
(() => {
  const track = document.querySelector('#tools .gear-track');
  if (!track) return;

  const originalCards = [...track.children];
  if (originalCards.length < 2) return;

  const cloneSet = document.createDocumentFragment();
  originalCards.forEach((card) => {
    const clone = card.cloneNode(true);
    clone.setAttribute('aria-hidden', 'true');
    clone.querySelectorAll('img').forEach((img) => img.alt = '');
    cloneSet.append(clone);
  });
  track.append(cloneSet);

  let cycleWidth = 0;
  let offset = 0;
  let lastTime = 0;
  let animationFrame = 0;
  let dragging = false;
  let pointerStartX = 0;
  let startOffset = 0;
  let activePointerId = null;
  let moved = false;
  const speed = 18;
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  const measure = () => {
    cycleWidth = track.children[originalCards.length].getBoundingClientRect().left - track.children[0].getBoundingClientRect().left;
    if (cycleWidth > 0) {
      offset = ((offset % cycleWidth) + cycleWidth) % cycleWidth;
      track.style.transform = `translate3d(${-offset}px,0,0)`;
    }
  };

  const render = (time) => {
    if (!lastTime) lastTime = time;
    const delta = Math.min((time - lastTime) / 1000, 0.05);
    lastTime = time;
    if (!dragging && !reducedMotion.matches && cycleWidth > 0) {
      offset = (offset + speed * delta) % cycleWidth;
      track.style.transform = `translate3d(${-offset}px,0,0)`;
    }
    animationFrame = window.requestAnimationFrame(render);
  };

  const start = () => {
    if (!animationFrame) animationFrame = window.requestAnimationFrame(render);
  };

  const stop = () => {
    if (animationFrame) window.cancelAnimationFrame(animationFrame);
    animationFrame = 0;
    lastTime = 0;
  };

  track.addEventListener('pointerdown', (event) => {
    if (event.pointerType === 'mouse' && event.button !== 0) return;
    dragging = true;
    moved = false;
    activePointerId = event.pointerId;
    pointerStartX = event.clientX;
    startOffset = offset;
    track.classList.add('is-dragging');
    try { track.setPointerCapture(event.pointerId); } catch (_) {}
  });

  track.addEventListener('pointermove', (event) => {
    if (!dragging || event.pointerId !== activePointerId) return;
    const distance = event.clientX - pointerStartX;
    if (Math.abs(distance) > 4) moved = true;
    if (moved && cycleWidth > 0) {
      offset = ((startOffset - distance) % cycleWidth + cycleWidth) % cycleWidth;
      track.style.transform = `translate3d(${-offset}px,0,0)`;
    }
  });

  const endDrag = (event) => {
    if (!dragging || (event && event.pointerId !== activePointerId)) return;
    dragging = false;
    activePointerId = null;
    track.classList.remove('is-dragging');
    lastTime = 0;
  };
  track.addEventListener('pointerup', endDrag);
  track.addEventListener('pointercancel', endDrag);
  track.addEventListener('lostpointercapture', endDrag);

  if ('ResizeObserver' in window) {
    const resizeObserver = new ResizeObserver(measure);
    resizeObserver.observe(track);
  } else {
    window.addEventListener('resize', measure, { passive:true });
  }

  document.addEventListener('visibilitychange', () => {
    if (document.hidden) stop();
    else start();
  });

  measure();
  start();
})();


/* Showreel click-to-play YouTube facade */
(() => {
  const reel = document.querySelector('#showreel[data-youtube-id]');
  const trigger = reel?.querySelector('.reel-facade');
  if (!reel || !trigger) return;

  trigger.addEventListener('click', () => {
    const videoId = reel.dataset.youtubeId;
    if (!videoId) return;
    const iframe = document.createElement('iframe');
    iframe.src = `https://www.youtube-nocookie.com/embed/${encodeURIComponent(videoId)}?autoplay=1&rel=0&modestbranding=1`;
    iframe.title = reel.dataset.videoTitle || 'Showreel video';
    iframe.loading = 'eager';
    iframe.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share';
    iframe.referrerPolicy = 'strict-origin-when-cross-origin';
    iframe.allowFullscreen = true;
    reel.replaceChildren(iframe);
  }, { once: true });
})();
