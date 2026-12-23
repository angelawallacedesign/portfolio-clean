// Rotate only the project visuals; preserve a static first slide without JS.
const carousel = document.querySelector('[data-am-hero-carousel]');
if (carousel) {
  const slides = [...carousel.querySelectorAll('.am-hero-slide')];
  const controls = carousel.querySelector('.am-hero-controls');
  const toggle = carousel.querySelector('.am-hero-toggle');
  const next = carousel.querySelector('.am-hero-next');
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
    toggle.querySelector('span').textContent = paused ? '▶' : 'Ⅱ';
    toggle.hidden = reduced.matches;
    schedule();
  }

  if (slides.length > 1 && controls && toggle && next) {
    controls.hidden = false;
    toggle.addEventListener('click', () => { paused = !paused; updateToggle(); });
    next.addEventListener('click', () => { show(index + 1); schedule(); });
    carousel.addEventListener('mouseenter', schedule);
    carousel.addEventListener('mouseleave', schedule);
    carousel.addEventListener('focusin', schedule);
    carousel.addEventListener('focusout', () => setTimeout(schedule, 0));
    document.addEventListener('visibilitychange', schedule);
    reduced.addEventListener('change', () => { paused = reduced.matches; updateToggle(); });
    updateToggle();
  }
}
