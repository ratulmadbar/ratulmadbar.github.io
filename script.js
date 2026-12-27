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
