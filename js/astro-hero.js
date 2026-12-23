// The desktop visual alone controls the crossfade; stacked layouts stay on AMR.
const carousel = document.querySelector('[data-am-hero-carousel]');
if (carousel) {
  const stage = carousel.querySelector('.am-hero-stage');
  const slides = [...carousel.querySelectorAll('.am-hero-slide')];
  const desktop = window.matchMedia('(min-width: 56rem)');
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  let index = 0;
  let clickedPause = false;
  let hovered = false;
  let timer;

  function show(position) {
    index = (position + slides.length) % slides.length;
    slides.forEach((slide, i) => {
      slide.classList.toggle('is-active', i === index);
      if (i === index) slide.removeAttribute('aria-hidden');
      else slide.setAttribute('aria-hidden', 'true');
    });
  }

  function canRotate() {
    return desktop.matches && !reduced.matches;
  }

  function schedule() {
    clearInterval(timer);
    if (canRotate() && !clickedPause && !hovered && !document.hidden) {
      timer = setInterval(() => show(index + 1), 6500);
    }
  }

  function togglePlayback() {
    if (!canRotate()) return;
    clickedPause = !clickedPause;
    if (!clickedPause) hovered = false; // A second click resumes immediately.
    stage.setAttribute('aria-pressed', String(clickedPause));
    schedule();
  }

  function syncViewport() {
    if (canRotate()) {
      stage.setAttribute('role', 'button');
      stage.setAttribute('tabindex', '0');
      stage.setAttribute('aria-label', 'Pause automatic project image rotation');
      stage.setAttribute('aria-pressed', String(clickedPause));
      hovered = stage.matches(':hover');
    } else {
      clickedPause = false;
      hovered = false;
      show(0);
      ['role', 'tabindex', 'aria-label', 'aria-pressed'].forEach(name => stage.removeAttribute(name));
    }
    schedule();
  }

  if (stage && slides.length > 1) {
    stage.addEventListener('mouseenter', () => { hovered = true; schedule(); });
    stage.addEventListener('mouseleave', () => { hovered = false; schedule(); });
    stage.addEventListener('click', togglePlayback);
    stage.addEventListener('keydown', event => {
      if (!canRotate() || (event.key !== 'Enter' && event.key !== ' ')) return;
      event.preventDefault();
      if (!event.repeat) togglePlayback();
    });
    desktop.addEventListener('change', syncViewport);
    reduced.addEventListener('change', syncViewport);
    document.addEventListener('visibilitychange', schedule);
    show(0);
    syncViewport();
  }
}
