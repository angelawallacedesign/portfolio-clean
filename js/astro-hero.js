// Hero variant: reuse the case-study dot and playback styles, retaining
// the existing image crossfade instead of the case-study horizontal track.
const carousel = document.querySelector('[data-am-hero-carousel]');
if (carousel) {
  const slides = [...carousel.querySelectorAll('.am-hero-slide')];
  const controls = carousel.querySelector('.am-hero-controls');
  const toggle = carousel.querySelector('.am-hero-toggle');
  const dots = [...carousel.querySelectorAll('[data-slide-index]')];
  const icon = toggle?.querySelector('img');
  const playIcon = new URL('../assets/icons/slideshow-play.svg', import.meta.url);
  const pauseIcon = new URL('../assets/icons/slideshow-pause.svg', import.meta.url);
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  let index = 0;
  let paused = reduced.matches;
  let timer;

  function show(position) {
    index = (position + slides.length) % slides.length;
    slides.forEach((slide, i) => {
      slide.classList.toggle('is-active', i === index);
      if (i === index) slide.removeAttribute('aria-hidden');
      else slide.setAttribute('aria-hidden', 'true');
    });
    dots.forEach((dot, i) => {
      dot.classList.toggle('is-active', i === index);
      if (i === index) dot.setAttribute('aria-current', 'true');
      else dot.removeAttribute('aria-current');
    });
  }

  function schedule() {
    clearInterval(timer);
    if (!paused && !reduced.matches && !document.hidden &&
        !carousel.matches(':hover') && !carousel.contains(document.activeElement)) {
      timer = setInterval(() => show(index + 1), 6500);
    }
  }

  function updateToggle() {
    toggle.setAttribute('aria-label', paused ? 'Play project images' : 'Pause project images');
    toggle.setAttribute('aria-pressed', String(!paused));
    icon.src = (paused ? playIcon : pauseIcon).href;
    toggle.hidden = reduced.matches;
    schedule();
  }

  if (slides.length > 1 && controls && toggle && icon && dots.length === slides.length) {
    controls.hidden = false;
    show(0);
    toggle.addEventListener('click', () => { paused = !paused; updateToggle(); });
    dots.forEach((dot, i) => dot.addEventListener('click', () => { show(i); schedule(); }));
    controls.addEventListener('keydown', (event) => {
      if (event.key !== 'ArrowRight' && event.key !== 'ArrowLeft') return;
      if (!event.target.matches('[data-slide-index]')) return;
      event.preventDefault();
      show(index + (event.key === 'ArrowRight' ? 1 : -1));
      dots[index].focus();
      schedule();
    });
    carousel.addEventListener('mouseenter', schedule);
    carousel.addEventListener('mouseleave', schedule);
    carousel.addEventListener('focusin', schedule);
    carousel.addEventListener('focusout', () => setTimeout(schedule, 0));
    document.addEventListener('visibilitychange', schedule);
    reduced.addEventListener('change', () => { paused = reduced.matches; updateToggle(); });
    updateToggle();
  }
}
