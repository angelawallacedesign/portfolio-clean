(() => {
  'use strict';

  const triggerSelector = '.u-image-lightbox-trigger[data-lightbox-image]';
  const openClass = 'u-image-lightbox-is-open';
  const scrollLockClass = 'u-image-lightbox-scroll-lock';

  function initImageLightbox() {
    if (document.querySelector('.u-image-lightbox-overlay')) {
      return;
    }

    const overlay = document.createElement('div');
    overlay.className = 'u-image-lightbox-overlay';
    overlay.setAttribute('role', 'dialog');
    overlay.setAttribute('aria-modal', 'true');
    overlay.setAttribute('aria-label', 'Expanded image viewer');
    overlay.setAttribute('aria-hidden', 'true');

    const dialog = document.createElement('div');
    dialog.className = 'u-image-lightbox-dialog';

    const closeButton = document.createElement('button');
    closeButton.className = 'u-image-lightbox-close';
    closeButton.type = 'button';
    closeButton.setAttribute('aria-label', 'Close expanded image');
    closeButton.innerHTML = [
      '<svg class="u-image-lightbox-close-icon" aria-hidden="true"',
      ' viewBox="0 0 24 24" fill="none" stroke="currentColor"',
      ' stroke-width="2.5" stroke-linecap="round">',
      '<path d="M6 6l12 12M18 6L6 18"></path>',
      '</svg>'
    ].join('');

    const figure = document.createElement('figure');
    figure.className = 'u-image-lightbox-figure';

    const image = document.createElement('img');
    image.className = 'u-image-lightbox-image';
    image.alt = '';

    const viewport = document.createElement('div');
    viewport.className = 'u-image-lightbox-viewport';
    viewport.append(image);

    const controls = document.createElement('div');
    controls.className = 'u-image-lightbox-controls';
    const zoomOut = document.createElement('button');
    const zoomIn = document.createElement('button');
    const zoomReset = document.createElement('button');
    for (const [button, label, symbol] of [
      [zoomOut, 'Zoom out', '−'],
      [zoomReset, 'Reset zoom', '100%'],
      [zoomIn, 'Zoom in', '+']
    ]) {
      button.type = 'button';
      button.setAttribute('aria-label', label);
      button.textContent = symbol;
      controls.append(button);
    }

    const caption = document.createElement('figcaption');
    caption.className = 'u-image-lightbox-caption';

    figure.append(viewport, controls, caption);
    dialog.append(closeButton, figure);
    overlay.append(dialog);
    document.body.append(overlay);

    let activeTrigger = null;
    let zoom = 1;
    const zoomLevels = [1, 1.5, 2, 3, 4, 6, 8];

    function setZoom(nextZoom) {
      zoom = Math.min(8, Math.max(1, nextZoom));
      const centerX = viewport.scrollLeft + viewport.clientWidth / 2;
      const centerY = viewport.scrollTop + viewport.clientHeight / 2;
      const ratio = zoom / (Number(image.dataset.zoom) || 1);
      image.style.width = `${zoom * 100}%`;
      image.dataset.zoom = String(zoom);
      requestAnimationFrame(() => {
        viewport.scrollLeft = centerX * ratio - viewport.clientWidth / 2;
        viewport.scrollTop = centerY * ratio - viewport.clientHeight / 2;
      });
      zoomOut.disabled = zoom === 1;
      zoomIn.disabled = zoom === 8;
    }

    function openLightbox(trigger) {
      const thumbnail = trigger.querySelector('img');
      const description = thumbnail?.getAttribute('alt')?.trim() || '';

      activeTrigger = trigger;
      const zoomable = trigger.hasAttribute('data-lightbox-zoom');
      dialog.classList.toggle('u-image-lightbox-dialog--zoomable', zoomable);
      image.style.width = '';
      image.dataset.zoom = '1';
      zoom = 1;
      zoomOut.disabled = true;
      zoomIn.disabled = false;
      viewport.scrollTo(0, 0);
      image.src = trigger.href;
      image.alt = description;
      caption.textContent = description;
      overlay.classList.add(openClass);
      overlay.setAttribute('aria-hidden', 'false');
      document.documentElement.classList.add(scrollLockClass);
      closeButton.focus({ preventScroll: true });
    }

    function closeLightbox() {
      if (!overlay.classList.contains(openClass)) {
        return;
      }

      overlay.classList.remove(openClass);
      overlay.setAttribute('aria-hidden', 'true');
      document.documentElement.classList.remove(scrollLockClass);
      image.removeAttribute('src');
      image.style.width = '';
      image.alt = '';
      caption.textContent = '';

      if (activeTrigger?.isConnected) {
        activeTrigger.focus({ preventScroll: true });
      }

      activeTrigger = null;
    }

    document.addEventListener('click', (event) => {
      const trigger = event.target.closest(triggerSelector);

      if (!trigger) {
        return;
      }

      event.preventDefault();
      openLightbox(trigger);
    });

    closeButton.addEventListener('click', closeLightbox);
    zoomOut.addEventListener('click', () => setZoom(zoomLevels[Math.max(0, zoomLevels.indexOf(zoom) - 1)]));
    zoomIn.addEventListener('click', () => setZoom(zoomLevels[Math.min(zoomLevels.length - 1, zoomLevels.indexOf(zoom) + 1)]));
    zoomReset.addEventListener('click', () => setZoom(1));
    viewport.addEventListener('wheel', (event) => {
      if (!dialog.classList.contains('u-image-lightbox-dialog--zoomable') || !event.ctrlKey) return;
      event.preventDefault();
      (event.deltaY < 0 ? zoomIn : zoomOut).click();
    }, { passive: false });

    overlay.addEventListener('click', (event) => {
      if (event.target === overlay) {
        closeLightbox();
      }
    });

    document.addEventListener('keydown', (event) => {
      if (!overlay.classList.contains(openClass)) {
        return;
      }

      if (event.key === 'Escape') {
        event.preventDefault();
        closeLightbox();
      } else if (event.key === 'Tab') {
        const focusable = dialog.classList.contains('u-image-lightbox-dialog--zoomable')
          ? [closeButton, zoomOut, zoomReset, zoomIn]
          : [closeButton];
        const index = focusable.indexOf(document.activeElement);
        if (event.shiftKey && index <= 0) {
          event.preventDefault();
          focusable[focusable.length - 1].focus();
        } else if (!event.shiftKey && index === focusable.length - 1) {
          event.preventDefault();
          focusable[0].focus();
        }
      }
    });

    document.addEventListener('focusin', (event) => {
      if (
        overlay.classList.contains(openClass) &&
        !overlay.contains(event.target)
      ) {
        closeButton.focus({ preventScroll: true });
      }
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initImageLightbox, {
      once: true
    });
  } else {
    initImageLightbox();
  }
})();
