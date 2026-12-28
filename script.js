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
      <linearGradient id="glassArrowFill" x1="6" y1="4" x2="40" y2="50" gradientUnits="userSpaceOnUse">
        <stop offset="0" stop-color="#f8fbf8" stop-opacity=".9"/>
        <stop offset=".42" stop-color="#aebbb0" stop-opacity=".52"/>
        <stop offset="1" stop-color="#59675e" stop-opacity=".42"/>
      </linearGradient>
      <linearGradient id="glassArrowEdge" x1="5" y1="4" x2="42" y2="49" gradientUnits="userSpaceOnUse">
        <stop stop-color="#52645a"/>
        <stop offset=".28" stop-color="#f7faf6"/>
        <stop offset=".62" stop-color="#829487"/>
        <stop offset="1" stop-color="#3e5046"/>
      </linearGradient>
      <linearGradient id="glassArrowFacet" x1="9" y1="8" x2="32" y2="47" gradientUnits="userSpaceOnUse">
        <stop stop-color="#ffffff" stop-opacity=".95"/>
        <stop offset=".55" stop-color="#dce6dc" stop-opacity=".42"/>
        <stop offset="1" stop-color="#718277" stop-opacity=".18"/>
      </linearGradient>
    </defs>
    <path d="M5.5 4.7C4.3 3.8 2.8 4.9 3.2 6.4L17.1 49.2c.6 1.8 3.1 2 4 .3l7.1-14.2 13.8-5.7c1.8-.8 1.5-3.3-.4-3.9L5.5 4.7Z" fill="url(#glassArrowFill)" stroke="#34483d" stroke-opacity=".42" stroke-width="4" stroke-linejoin="round"/>
    <path d="M5.5 4.7C4.3 3.8 2.8 4.9 3.2 6.4L17.1 49.2c.6 1.8 3.1 2 4 .3l7.1-14.2 13.8-5.7c1.8-.8 1.5-3.3-.4-3.9L5.5 4.7Z" fill="url(#glassArrowFill)" stroke="url(#glassArrowEdge)" stroke-width="1.9" stroke-linejoin="round"/>
    <path d="M7.2 8.1 37.7 29.3 27 33.6 19.8 47.1 7.2 8.1Z" fill="url(#glassArrowFacet)" stroke="#ffffff" stroke-opacity=".72" stroke-width="1.05" stroke-linejoin="round"/>
    <path d="M6.8 7.1 37.5 29.1" stroke="#ffffff" stroke-opacity=".98" stroke-width="1.4" stroke-linecap="round"/>
    <path d="m18.8 47.1 7.1-13.5" stroke="#f8fff8" stroke-opacity=".9" stroke-width="1.15" stroke-linecap="round"/>
    <path d="m28.1 33.1 10.1-4.1" stroke="#34483d" stroke-opacity=".56" stroke-width="1" stroke-linecap="round"/>
    <circle cx="6.2" cy="6.8" r="1.1" fill="#ffffff"/>
  </svg>`;
  document.body.append(cursor);
  document.body.classList.add('has-glass-arrow-cursor');

  let latestX = -100, latestY = -100, latestAngle = 0, frame = 0;
  const paint = () => {
    cursor.style.transform = `translate3d(${latestX - 4}px,${latestY - 5}px,0) rotate(${latestAngle}deg)`;
    frame = 0;
  };
  document.addEventListener('pointermove', (event) => {
    const dx = event.movementX || 0;
    latestX = event.clientX;
    latestY = event.clientY;
    latestAngle = reducedMotion.matches ? 0 : Math.max(-7, Math.min(7, dx * .045));
    cursor.classList.add('is-visible');
    if (!frame) frame = requestAnimationFrame(paint);
  }, { passive:true });

  document.addEventListener('pointerover', (event) => {
    if (event.target.closest('a,button,[role="button"],input,textarea,select')) cursor.classList.add('is-hovering');
  }, { passive:true });
  document.addEventListener('pointerout', (event) => {
    if (event.target.closest('a,button,[role="button"],input,textarea,select')) cursor.classList.remove('is-hovering');
  }, { passive:true });
  document.addEventListener('pointerleave', () => cursor.classList.remove('is-visible'));
  document.addEventListener('pointerenter', () => cursor.classList.add('is-visible'));
})();
