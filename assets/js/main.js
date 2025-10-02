//  
(function(){
  const path = location.pathname.split('/').pop().toLowerCase();
  const page = !path || path === 'index.html' ? 'home'
             : path.includes('about') ? 'about'
             : path.includes('projects') ? 'projects'
             : path.includes('group') ? 'group-work'
             : '';
  document.querySelectorAll('.site-nav a').forEach(a => {
    if (a.dataset.page === page) a.classList.add('active');
  });
})();

//  
(function(){
  const footer = document.querySelector('.site-footer');
  const update = () => {
    if (!footer) return;
    const h = footer.offsetHeight || 0;
    document.body.style.paddingBottom = (h + 18) + 'px';
  };
  window.addEventListener('load', update);
  window.addEventListener('resize', update);
  setTimeout(update, 300);
})();

/* ==========CONFETTI =============*/
(function attachConfetti(){
  const btn = document.querySelector('.confetti-btn,.site-title');
  if (!btn) return;  

  function ready(){ return typeof window !== 'undefined' && typeof window.confetti === 'function'; }

  function wire(){
    let last = 0;
    const throttle = 500; //  

    function fireFrom(el){
      const rect = el.getBoundingClientRect();
      const x = (rect.left + rect.width/2) / window.innerWidth;
      const y = (rect.top  + rect.height/2) / window.innerHeight;

      const base = {
        origin: { x, y },
        particleCount: 60,
        spread: 70,
        startVelocity: 45,
        scalar: 1.1,
        ticks: 200
      };
      confetti({ ...base, angle: 60 });
      confetti({ ...base, angle: 120, particleCount: 50 });
      confetti({ ...base, angle: 90,  particleCount: 40, spread: 100 });
    }

    function maybeFire(){
      const now = Date.now();
      if (now - last < throttle) return;
      last = now;
      fireFrom(btn);
    }

    // over 
    btn.addEventListener('mouseenter', maybeFire);
    btn.addEventListener('focus',      maybeFire);
    btn.addEventListener('click',      maybeFire);
  }

  if (ready()) {
    wire();
  } else {
    //
    window.addEventListener('load', () => {
      if (ready()) wire();
      else setTimeout(() => { if (ready()) wire(); }, 300);
    });
  }
})();
/* ==========CONFETTI =============*/

 
/* ============================
   Init Swiper coverflow
   ============================ */
(function initHScroll(){
  if (typeof window.Swiper !== 'function') return;

  const swiper = new Swiper('#sketches-h', {
    slidesPerView: 'auto',
     
    spaceBetween: 32,                 

    centeredSlides: false,

     
    freeMode: {
      enabled: true,
      momentum: true,
      momentumRatio: 1.2,             
      momentumVelocityRatio: 1.1,
      momentumBounce: false
    },

     
    mousewheel: {
      forceToAxis: true,
      releaseOnEdges: false,
      sensitivity: 0.8                
    },

     
    resistanceRatio: 0.6,             
    longSwipesRatio: 0.08,             
    touchRatio: 1.05,                 

    keyboard: { enabled: true },
    grabCursor: true,

    /*  slower easing for silkiness */
    speed: 620,

    /* Infinite loop */
    loop: true,
    loopAdditionalSlides: 2           //  looping with auto widths

     
  });
})();
/* ============================
   Init Swiper coverflow
   ============================ */