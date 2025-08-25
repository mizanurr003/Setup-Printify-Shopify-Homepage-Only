 // Year in footer
    document.getElementById('year').textContent = new Date().getFullYear();

    // Simple slider logic (auto-rotates every 5s, with arrows and dots)
    const slider = document.getElementById('slider');
    const slides = Array.from(slider.querySelectorAll('.slide'));
    const dotsWrap = document.getElementById('dots');
    const prev = document.getElementById('prev');
    const next = document.getElementById('next');

    let index = 0;
    let interval = null;

    function go(i){
      index = (i + slides.length) % slides.length;
      slides.forEach((s, n)=> s.classList.toggle('active', n === index));
      dotsWrap.querySelectorAll('.dotbtn').forEach((d, n)=> d.classList.toggle('active', n === index));
    }

    // dots
    slides.forEach((_, i)=>{
      const b = document.createElement('button');
      b.className = 'dotbtn' + (i===0 ? ' active' : '');
      b.setAttribute('aria-label', `Go to slide ${i+1}`);
      b.addEventListener('click', ()=>{ go(i); resetAutoplay(); });
      dotsWrap.appendChild(b);
    });

    prev.addEventListener('click', ()=>{ go(index-1); resetAutoplay(); });
    next.addEventListener('click', ()=>{ go(index+1); resetAutoplay(); });

    function startAutoplay(){
      if(slider.dataset.autoplay !== 'false'){
        interval = setInterval(()=> go(index+1), parseInt(slider.dataset.interval || '5000', 10));
      }
    }
    function stopAutoplay(){ if(interval){ clearInterval(interval); interval = null; } }
    function resetAutoplay(){ stopAutoplay(); startAutoplay(); }

    slider.addEventListener('mouseenter', stopAutoplay);
    slider.addEventListener('mouseleave', startAutoplay);

    startAutoplay();