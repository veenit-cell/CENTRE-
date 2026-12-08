(() => {
  const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
  const finePointerQuery = window.matchMedia('(hover: hover) and (pointer: fine)');

  // 1. Menu category filtering
  const filterButtons = [...document.querySelectorAll('.filter')];
  const menuItems = [...document.querySelectorAll('.menu-item')];
  const menuStatus = document.getElementById('menu-status');

  filterButtons.forEach((button) => {
    button.addEventListener('click', () => {
      const selected = button.dataset.filter;
      let visibleCount = 0;

      filterButtons.forEach((btn) => {
        const isActive = btn === button;
        btn.classList.toggle('active', isActive);
        btn.setAttribute('aria-pressed', String(isActive));
      });

      menuItems.forEach((item) => {
        const isVisible = selected === 'all' || item.dataset.category === selected;
        item.hidden = !isVisible;

        if (isVisible) {
          visibleCount += 1;
          item.classList.add('is-visible');
          if (!reducedMotionQuery.matches && typeof item.animate === 'function') {
            item.animate(
              [
                { opacity: 0, transform: 'translateY(8px)' },
                { opacity: 1, transform: 'translateY(0)' }
              ],
              { duration: 280, easing: 'ease-out' }
            );
          }
        }
      });

      if (menuStatus) {
        menuStatus.textContent = `Showing ${visibleCount} ${visibleCount === 1 ? 'item' : 'items'} in ${button.textContent.trim()}.`;
      }
    });
  });

  // 2. Scroll reveal for sections, gallery tiles, info cards, visual cards, and menu rows
  if ('IntersectionObserver' in window && !reducedMotionQuery.matches) {
    document.documentElement.classList.add('motion-ready');

    const observer = new IntersectionObserver(
      (entries) => {
        let batchIndex = 0;
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            if (entry.target.classList.contains('reveal-stagger')) {
              entry.target.style.transitionDelay = `${Math.min(batchIndex * 45, 360)}ms`;
              batchIndex += 1;
            }
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -24px 0px' }
    );

    document
      .querySelectorAll('.reveal, .tile-reveal, .reveal-stagger, .reveal-left, .reveal-right')
      .forEach((el) => observer.observe(el));
  }

  // 3. Hero slideshow with 5.5s cross-fade and manual controls
  const heroSlides = [...document.querySelectorAll('.hero-slide')];
  const heroControls = [...document.querySelectorAll('.hero-control')];
  let currentSlide = 0;
  let slideTimer = null;

  function showSlide(index) {
    if (!heroSlides.length) return;
    currentSlide = index;

    heroSlides.forEach((slide, idx) => {
      slide.classList.toggle('is-active', idx === index);
    });

    heroControls.forEach((control, idx) => {
      const isActive = idx === index;
      control.classList.toggle('is-active', isActive);
      control.setAttribute('aria-pressed', String(isActive));
    });
  }

  function startSlideshow() {
    clearInterval(slideTimer);
    if (heroSlides.length > 1 && !reducedMotionQuery.matches && !document.hidden) {
      slideTimer = setInterval(() => {
        showSlide((currentSlide + 1) % heroSlides.length);
      }, 5500);
    }
  }

  heroControls.forEach((control, index) => {
    control.addEventListener('click', () => {
      showSlide(index);
      startSlideshow();
    });
  });

  document.addEventListener('visibilitychange', startSlideshow);
  reducedMotionQuery.addEventListener?.('change', startSlideshow);
  startSlideshow();

  // 4. Interactive 3D tilt & subtle glare on desktop pointer interaction (still until hovered)
  const tiltCards = [...document.querySelectorAll('.tilt-3d')];

  function resetCardTilt(card) {
    card.style.removeProperty('--tilt-x');
    card.style.removeProperty('--tilt-y');
    card.style.removeProperty('--glare-x');
    card.style.removeProperty('--glare-y');
    card.style.removeProperty('--glare-opacity');
  }

  tiltCards.forEach((card) => {
    const strength = Number(card.dataset.tiltStrength) || 8;

    card.addEventListener('pointermove', (event) => {
      if (!finePointerQuery.matches || reducedMotionQuery.matches) return;
      const bounds = card.getBoundingClientRect();
      const px = (event.clientX - bounds.left) / bounds.width;
      const py = (event.clientY - bounds.top) / bounds.height;
      const tiltX = (0.5 - py) * strength;
      const tiltY = (px - 0.5) * strength;

      card.style.setProperty('--tilt-x', `${tiltX.toFixed(2)}deg`);
      card.style.setProperty('--tilt-y', `${tiltY.toFixed(2)}deg`);
      card.style.setProperty('--glare-x', `${(px * 100).toFixed(1)}%`);
      card.style.setProperty('--glare-y', `${(py * 100).toFixed(1)}%`);
      card.style.setProperty('--glare-opacity', '1');
    });

    card.addEventListener('pointerleave', () => resetCardTilt(card));
  });

  reducedMotionQuery.addEventListener?.('change', (e) => {
    if (e.matches) {
      tiltCards.forEach(resetCardTilt);
    }
  });

  // 5. Scroll-driven 3D dosa unfold (opens smoothly as visitor scrolls into view)
  const unfoldStage = document.querySelector('[data-scroll-unfold]');
  let scrollTicking = false;

  function updateScrollUnfold() {
    scrollTicking = false;
    if (!unfoldStage) return;

    if (reducedMotionQuery.matches) {
      unfoldStage.style.setProperty('--scroll-open', '1');
      return;
    }

    const rect = unfoldStage.getBoundingClientRect();
    const viewportH = window.innerHeight || document.documentElement.clientHeight;
    // Progress goes from 0 when entering the lower viewport to 1 by mid-viewport
    const start = viewportH * 0.92;
    const end = viewportH * 0.38;
    const raw = (start - rect.top) / (start - end);
    const clamped = Math.max(0, Math.min(1, raw));
    // Smooth cubic ease-out curve for a pleasing unfold
    const eased = 1 - Math.pow(1 - clamped, 3);

    unfoldStage.style.setProperty('--scroll-open', eased.toFixed(3));
  }

  function requestUnfoldUpdate() {
    if (!scrollTicking) {
      scrollTicking = true;
      window.requestAnimationFrame(updateScrollUnfold);
    }
  }

  if (unfoldStage) {
    updateScrollUnfold();
    window.addEventListener('scroll', requestUnfoldUpdate, { passive: true });
    window.addEventListener('resize', requestUnfoldUpdate, { passive: true });
    reducedMotionQuery.addEventListener?.('change', updateScrollUnfold);
  }
})();
