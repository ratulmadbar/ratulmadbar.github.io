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


/* Desktop-only translucent 3D Glass Arrow cursor */
(() => {
  const desktopPointer = window.matchMedia('(hover: hover) and (pointer: fine) and (min-width: 761px)');
  if (!desktopPointer.matches) return;

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const cursor = document.createElement('div');
  cursor.className = 'glass-arrow-cursor';
  cursor.setAttribute('aria-hidden', 'true');
  cursor.innerHTML = `<svg viewBox="0 0 48 56" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="glassArrowFill" x1="7" y1="5" x2="39" y2="48" gradientUnits="userSpaceOnUse">
        <stop offset="0" stop-color="#ffffff" stop-opacity=".34"/>
        <stop offset=".48" stop-color="#dce9f8" stop-opacity=".12"/>
        <stop offset="1" stop-color="#8da4c1" stop-opacity=".24"/>
      </linearGradient>
      <linearGradient id="glassArrowEdge" x1="8" y1="4" x2="40" y2="48" gradientUnits="userSpaceOnUse">
        <stop stop-color="#ffffff"/>
        <stop offset=".35" stop-color="#c9d7e9"/>
        <stop offset=".72" stop-color="#8297b2"/>
        <stop offset="1" stop-color="#ffffff"/>
      </linearGradient>
      <linearGradient id="glassArrowInner" x1="12" y1="10" x2="31" y2="44" gradientUnits="userSpaceOnUse">
        <stop stop-color="#ffffff" stop-opacity=".9"/>
        <stop offset="1" stop-color="#b9cce3" stop-opacity=".16"/>
      </linearGradient>
      <filter id="glassArrowBlur" x="-50%" y="-40%" width="200%" height="190%">
        <feGaussianBlur stdDeviation="1.25"/>
      </filter>
    </defs>
    <path d="M5.5 4.7C4.3 3.8 2.8 4.9 3.2 6.4L17.1 49.2c.6 1.8 3.1 2 4 .3l7.1-14.2 13.8-5.7c1.8-.8 1.5-3.3-.4-3.9L5.5 4.7Z" fill="url(#glassArrowFill)" stroke="#dce8f7" stroke-opacity=".62" stroke-width="4.2" filter="url(#glassArrowBlur)"/>
    <path d="M5.5 4.7C4.3 3.8 2.8 4.9 3.2 6.4L17.1 49.2c.6 1.8 3.1 2 4 .3l7.1-14.2 13.8-5.7c1.8-.8 1.5-3.3-.4-3.9L5.5 4.7Z" fill="url(#glassArrowFill)" stroke="url(#glassArrowEdge)" stroke-width="2.1" stroke-linejoin="round"/>
    <path d="M6.8 7.2 38.1 29.4 27.1 33.8 20 47.2 6.8 7.2Z" fill="none" stroke="url(#glassArrowInner)" stroke-width="1.15" stroke-linejoin="round"/>
    <path d="M6.7 7.1 37.6 29.2" stroke="#ffffff" stroke-opacity=".88" stroke-width="1.25" stroke-linecap="round"/>
    <path d="m18.8 47.3 7.2-13.7" stroke="#ffffff" stroke-opacity=".82" stroke-width="1.1" stroke-linecap="round"/>
    <path d="m28.1 33.1 10.2-4.1" stroke="#ffffff" stroke-opacity=".58" stroke-width=".9" stroke-linecap="round"/>
    <circle cx="6.2" cy="6.8" r="1.15" fill="#fff" fill-opacity=".95"/>
  </svg>`;
  document.body.append(cursor);
  document.body.classList.add('has-glass-arrow-cursor');

  let x = -100, y = -100, targetX = x, targetY = y, raf = 0;
  let angle = -8, targetAngle = angle;
  const render = () => {
    const easing = reducedMotion.matches ? 1 : .24;
    x += (targetX - x) * easing;
    y += (targetY - y) * easing;
    angle += (targetAngle - angle) * (reducedMotion.matches ? 1 : .2);
    cursor.style.transform = `translate3d(${x - 4}px,${y - 5}px,0) rotate(${angle}deg)`;
    if (Math.abs(targetX - x) > .15 || Math.abs(targetY - y) > .15 || Math.abs(targetAngle - angle) > .15) {
      raf = requestAnimationFrame(render);
    } else {
      raf = 0;
    }
  };
  const move = (event) => {
    const dx = event.clientX - targetX;
    const dy = event.clientY - targetY;
    targetX = event.clientX;
    targetY = event.clientY;
    targetAngle = reducedMotion.matches ? -8 : Math.max(-16, Math.min(8, dx * .12));
    cursor.classList.add('is-visible');
    if (!raf) raf = requestAnimationFrame(render);
  };
  document.addEventListener('pointermove', move, { passive:true });
  document.addEventListener('pointerover', (event) => {
    if (event.target.closest('a,button,[role="button"],input,textarea,select')) cursor.classList.add('is-hovering');
  }, { passive:true });
  document.addEventListener('pointerout', (event) => {
    if (event.target.closest('a,button,[role="button"],input,textarea,select')) cursor.classList.remove('is-hovering');
  }, { passive:true });
  document.addEventListener('pointerleave', () => cursor.classList.remove('is-visible'));
  document.addEventListener('pointerenter', () => cursor.classList.add('is-visible'));
})();
