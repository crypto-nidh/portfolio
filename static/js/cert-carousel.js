// cert-carousel.js - auto-scrolls the certificate track left-to-right and loops
(function(){
  let rafId = null;
  const speed = 0.4; // pixels per frame (adjust for faster/slower)

  function start(track){
    let last = performance.now();
    function step(now){
      const delta = now - last;
      last = now;
      track.scrollLeft += speed * (delta/16);
      // loop: when scrolled past half the track and items were duplicated, handle loop
      // If user reaches max scroll, reset to 0 for simple loop
      if(track.scrollLeft >= (track.scrollWidth - track.clientWidth)){
        track.scrollLeft = 0;
      }
      rafId = requestAnimationFrame(step);
    }
    rafId = requestAnimationFrame(step);
  }

  function stop(){
    if(rafId) cancelAnimationFrame(rafId);
    rafId = null;
  }

  document.addEventListener('DOMContentLoaded', function(){
    const track = document.querySelector('#cert-track');
    if(!track) return;

    // Pause on hover
    track.addEventListener('mouseenter', stop);
    track.addEventListener('mouseleave', () => start(track));

    // Make it slightly draggable on mobile
    let isDown = false, startX, scrollLeft;
    track.addEventListener('pointerdown', (e)=>{
      isDown = true; track.classList.add('dragging'); startX = e.pageX - track.offsetLeft; scrollLeft = track.scrollLeft; stop();
    });
    track.addEventListener('pointerup', ()=>{isDown=false; track.classList.remove('dragging'); start(track);});
    track.addEventListener('pointermove', (e)=>{
      if(!isDown) return; e.preventDefault(); const x = e.pageX - track.offsetLeft; const walk = (x - startX) * 1.5; track.scrollLeft = scrollLeft - walk;
    });

    // Start auto-scroll
    start(track);
  });
})();
