/**
 * STUDIO ALPHA — INTERACTION & LOGIQUE FRONT-END
 * Studio Photo & Vidéo — Fondé par Rachid ZINDWEMBA
 */

document.addEventListener('DOMContentLoaded', () => {
  initHeader();
  initMobileMenu();
  initFounderVideo();
  initGalleryFilter();
  initLightbox();
  initReelsCarousel();
  initVideoModal();
  initWhatsAppBooking();
  initConfirmationPulses();
  initRevealMasks();
  initElasticScrollEdges();
});

/* Helpers Motion UX */
function triggerPulse(el) {
  if (!el) return;
  el.classList.remove('btn-confirm-pulse');
  void el.offsetWidth; // Force reflow pour relancer l'animation
  el.classList.add('btn-confirm-pulse');
  el.addEventListener('animationend', () => el.classList.remove('btn-confirm-pulse'), { once: true });
}

function swapTextWithBlur(el, html) {
  if (!el) return;
  el.innerHTML = `<span class="icon-blur-swap">${html}</span>`;
}

/* ==========================================================================
   1. NAVIGATION & EN-TÊTE AU SCROLL
   ========================================================================== */
function initHeader() {
  const header = document.querySelector('.site-header');
  if (!header) return;

  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link');

  function updateOnScroll() {
    header.classList.toggle('scrolled', window.scrollY > 40);

    let current = '';
    sections.forEach(section => {
      const sectionTop = section.offsetTop - 120;
      const sectionHeight = section.offsetHeight;
      if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
        current = section.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.classList.toggle('active', link.getAttribute('href') === `#${current}`);
    });
  }

  window.addEventListener('scroll', updateOnScroll, { passive: true });
  updateOnScroll();
}

/* ==========================================================================
   2. MENU MOBILE DRAWER
   ========================================================================== */
function initMobileMenu() {
  const toggleBtn = document.getElementById('mobileMenuToggle');
  const drawer = document.getElementById('mobileMenuDrawer');
  const overlay = document.getElementById('mobileDrawerOverlay');
  const closeBtn = document.getElementById('mobileMenuClose');
  const links = document.querySelectorAll('.mobile-nav-link');

  if (!toggleBtn || !drawer || !overlay) return;

  function openMenu() {
    drawer.classList.add('open');
    overlay.classList.add('open');
    toggleBtn.classList.add('is-open');
    toggleBtn.setAttribute('aria-expanded', 'true');
    drawer.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeMenu() {
    drawer.classList.remove('open');
    overlay.classList.remove('open');
    toggleBtn.classList.remove('is-open');
    toggleBtn.setAttribute('aria-expanded', 'false');
    drawer.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  toggleBtn.addEventListener('click', openMenu);
  if (closeBtn) closeBtn.addEventListener('click', closeMenu);
  overlay.addEventListener('click', closeMenu);

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && drawer.classList.contains('open')) {
      closeMenu();
    }
  });

  links.forEach(link => {
    link.addEventListener('click', closeMenu);
  });
}

/* ==========================================================================
   3. LECTEUR VIDÉO DU FONDATEUR (RACHID ZIDWEMBA)
   ========================================================================== */
function initFounderVideo() {
  const wrapper = document.getElementById('founderVideoWrapper');
  const video = document.getElementById('founderVideo');
  const playOverlay = document.getElementById('founderPlayOverlay');
  const togglePlayBtn = document.getElementById('founderTogglePlay');
  const toggleMuteBtn = document.getElementById('founderToggleMute');
  const progressBar = document.getElementById('founderProgressBar');
  const progressFill = document.getElementById('founderProgressFill');
  const timeDisplay = document.getElementById('founderTimeDisplay');

  if (!video || !playOverlay) return;

  const ICONS = {
    play: '<svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" style="margin-left:1px;"><polygon points="6 4 20 12 6 20 6 4"/></svg>',
    pause: '<svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><rect x="6" y="4" width="4" height="16" rx="1"/><rect x="14" y="4" width="4" height="16" rx="1"/></svg>',
    volumeOn: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/></svg>',
    volumeOff: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><line x1="23" y1="9" x2="17" y2="15"/><line x1="17" y1="9" x2="23" y2="15"/></svg>',
  };

  function formatTime(sec) {
    if (!Number.isFinite(sec) || sec < 0) return '0:00';
    const m = Math.floor(sec / 60);
    const s = Math.floor(sec % 60);
    return `${m}:${s < 10 ? '0' : ''}${s}`;
  }

  function updatePlayUI(isPlaying) {
    if (togglePlayBtn) {
      swapTextWithBlur(togglePlayBtn, isPlaying ? ICONS.pause : ICONS.play);
      togglePlayBtn.setAttribute('aria-label', isPlaying ? 'Mettre en pause' : 'Lire la vidéo');
      togglePlayBtn.setAttribute('title', isPlaying ? 'Pause' : 'Lire');
    }
    if (wrapper) {
      wrapper.classList.toggle('is-paused', !isPlaying);
    }
  }

  function togglePlay() {
    if (video.paused || video.ended) {
      if (wrapper) wrapper.classList.add('is-started');
      const p = video.play();
      if (p && p.catch) p.catch(() => {});
      playOverlay.classList.add('playing');
      updatePlayUI(true);
    } else {
      video.pause();
      playOverlay.classList.remove('playing');
      updatePlayUI(false);
    }
  }

  playOverlay.addEventListener('click', togglePlay);
  playOverlay.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      togglePlay();
    }
  });
  if (togglePlayBtn) togglePlayBtn.addEventListener('click', togglePlay);

  if (toggleMuteBtn) {
    toggleMuteBtn.addEventListener('click', () => {
      video.muted = !video.muted;
      swapTextWithBlur(toggleMuteBtn, video.muted ? ICONS.volumeOff : ICONS.volumeOn);
      toggleMuteBtn.setAttribute('aria-label', video.muted ? 'Activer le son' : 'Couper le son');
      toggleMuteBtn.setAttribute('title', video.muted ? 'Activer le son' : 'Couper le son');
    });
  }

  video.addEventListener('timeupdate', () => {
    if (!video.duration) return;
    const pct = (video.currentTime / video.duration) * 100;
    if (progressFill) progressFill.style.width = `${pct}%`;
    if (progressBar) progressBar.setAttribute('aria-valuenow', String(Math.round(pct)));
    if (timeDisplay) {
      timeDisplay.textContent = `${formatTime(video.currentTime)} / ${formatTime(video.duration)}`;
    }
  });

  if (progressBar) {
    progressBar.addEventListener('click', (e) => {
      if (!video.duration) return;
      const rect = progressBar.getBoundingClientRect();
      const ratio = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
      video.currentTime = ratio * video.duration;
    });
  }

  video.addEventListener('ended', () => {
    playOverlay.classList.remove('playing');
    updatePlayUI(false);
  });
}

/* ==========================================================================
   4. FILTRAGE DU MUR PHOTO & GESTION DU « DÉCOUVRIR PLUS »
   ========================================================================== */
function initGalleryFilter() {
  const filterBtns = document.querySelectorAll('.filter-btn');
  const rows = document.querySelectorAll('.gallery-row');
  const galleryItems = document.querySelectorAll('.gallery-item');
  const galleryGrid = document.getElementById('galleryGrid');
  const seeMoreContainer = document.getElementById('gallerySeeMoreContainer');
  const seeMoreBtn = document.getElementById('gallerySeeMoreBtn');

  if (!filterBtns.length || !galleryItems.length) return;

  let currentFilter = 'all';
  let isExpanded = false;

  function renderGallery() {
    if (galleryGrid) {
      galleryGrid.setAttribute('data-active-filter', currentFilter);
      galleryGrid.classList.toggle('is-expanded', isExpanded);
    }

    const showAll = currentFilter === 'all';
    if (seeMoreContainer) seeMoreContainer.style.display = showAll ? 'flex' : 'none';

    if (showAll) {
      // Mode « Nos réalisations » : toutes les photos visibles dans chaque rangée affichée
      galleryItems.forEach(item => { item.style.display = ''; });
      rows.forEach(row => {
        const isExtra = row.classList.contains('gallery-row-extra');
        const shouldShow = !isExtra || isExpanded;
        if (shouldShow) {
          const wasHidden = row.style.display === 'none';
          row.style.display = '';
          if (wasHidden) {
            row.classList.add('is-entering');
            requestAnimationFrame(() => {
              requestAnimationFrame(() => row.classList.remove('is-entering'));
            });
          }
        } else {
          row.style.display = 'none';
        }
      });
    } else {
      // Mode filtré : .gallery-row passe en display:contents en CSS, on filtre directement les photos
      rows.forEach(row => { row.style.display = ''; row.classList.remove('is-entering'); });
      galleryItems.forEach(item => {
        const matches = item.getAttribute('data-category') === currentFilter;
        item.style.display = matches ? '' : 'none';
      });
    }
  }

  // Écouteurs sur les boutons de filtre
  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      currentFilter = btn.getAttribute('data-filter') || 'all';
      renderGallery();
    });
  });

  // Écouteur sur le bouton « Découvrir plus de créations / Réduire »
  if (seeMoreBtn) {
    seeMoreBtn.addEventListener('click', () => {
      isExpanded = !isExpanded;
      seeMoreBtn.classList.toggle('is-expanded', isExpanded);
      seeMoreBtn.setAttribute('aria-expanded', isExpanded ? 'true' : 'false');
      triggerPulse(seeMoreBtn);

      const btnIcon = seeMoreBtn.querySelector('.btn-icon');
      if (btnIcon) {
        btnIcon.classList.remove('icon-blur-swap');
        void btnIcon.offsetWidth;
        btnIcon.classList.add('icon-blur-swap');
      }

      const btnText = seeMoreBtn.querySelector('.btn-text');

      if (isExpanded) {
        if (btnText) btnText.textContent = 'Réduire la sélection';
      } else {
        if (btnText) btnText.textContent = 'Découvrir plus de créations';

        // Défilement fluide vers le haut de la galerie pour ne pas perdre le contexte
        if (galleryGrid) {
          const gridTop = galleryGrid.getBoundingClientRect().top + window.scrollY - 100;
          window.scrollTo({ top: gridTop, behavior: 'smooth' });
        }
      }

      renderGallery();
    });
  }

  // Initialisation au chargement
  renderGallery();
}

/* ==========================================================================
   5. LIGHTBOX ÉDITORIALE PHOTO (PLEIN ÉCRAN)
   ========================================================================== */
function initLightbox() {
  const modal = document.getElementById('lightboxModal');
  const lightboxImg = document.getElementById('lightboxImage');
  const lightboxTitle = document.getElementById('lightboxTitle');
  const lightboxCat = document.getElementById('lightboxCategory');
  const closeBtn = document.getElementById('lightboxClose');
  const prevBtn = document.getElementById('lightboxPrev');
  const nextBtn = document.getElementById('lightboxNext');

  const allItems = Array.from(document.querySelectorAll('.gallery-item'));
  if (!modal || !lightboxImg || !allItems.length) return;

  let currentVisibleIndex = 0;

  function getVisibleItems() {
    const visible = allItems.filter(item => item.offsetParent !== null && window.getComputedStyle(item).display !== 'none');
    return visible.length > 0 ? visible : allItems;
  }

  function showImage(index) {
    const visibleItems = getVisibleItems();
    if (index < 0) index = visibleItems.length - 1;
    if (index >= visibleItems.length) index = 0;
    currentVisibleIndex = index;

    const currentItem = visibleItems[currentVisibleIndex];
    const imgEl = currentItem.querySelector('img');
    const titleEl = currentItem.querySelector('.item-title');
    const catEl = currentItem.querySelector('.item-category');
    const isAlreadyOpen = modal.classList.contains('active');

    const applyImage = () => {
      lightboxImg.src = imgEl.getAttribute('data-full') || imgEl.src;
      lightboxImg.alt = imgEl.alt || 'Studio Alpha Photo';
      lightboxTitle.textContent = titleEl ? titleEl.textContent : 'Studio Alpha';
      lightboxCat.textContent = catEl ? catEl.textContent : 'Photographie';
      lightboxImg.classList.remove('is-swapping');
    };

    if (isAlreadyOpen) {
      // Transition agrandissement + léger flou au lieu d'un remplacement brusque
      lightboxImg.classList.add('is-swapping');
      setTimeout(applyImage, 110);
    } else {
      applyImage();
      modal.classList.add('active');
      document.body.style.overflow = 'hidden';
    }
  }

  function closeLightbox() {
    modal.classList.remove('active');
    document.body.style.overflow = '';
  }

  allItems.forEach(item => {
    item.addEventListener('click', () => {
      const visibleItems = getVisibleItems();
      const idx = visibleItems.indexOf(item);
      showImage(idx !== -1 ? idx : 0);
    });
  });

  if (closeBtn) closeBtn.addEventListener('click', closeLightbox);
  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeLightbox();
  });

  if (prevBtn) {
    prevBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      showImage(currentVisibleIndex - 1);
    });
  }

  if (nextBtn) {
    nextBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      showImage(currentVisibleIndex + 1);
    });
  }

  // Clavier (Flèches & Esc)
  window.addEventListener('keydown', (e) => {
    if (!modal.classList.contains('active')) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft') showImage(currentVisibleIndex - 1);
    if (e.key === 'ArrowRight') showImage(currentVisibleIndex + 1);
  });
}

/* ==========================================================================
   6. CAROUSEL HORIZONTAL DES REELS / VIDÉOS DU STUDIO
   ========================================================================== */
function initReelsCarousel() {
  const track   = document.getElementById('reelsCarouselTrack');
  const prevBtn = document.getElementById('reelsPrev');
  const nextBtn = document.getElementById('reelsNext');
  if (!track || !prevBtn || !nextBtn) return;

  const cards    = Array.from(track.querySelectorAll('.reel-card-item'));
  if (!cards.length) return;

  const dotsWrap = document.getElementById('reelsDots');
  const total    = cards.length;
  const GAP      = 20; // 1.25rem
  let current    = 0;

  function getVisible() {
    const w = track.parentElement.offsetWidth;
    if (w < 540)  return 1;
    if (w < 780)  return 2;
    if (w < 960)  return 3;
    return 4;
  }

  function applyWidths() {
    const visible = getVisible();
    const viewW   = track.parentElement.offsetWidth;
    const cardW   = (viewW - (visible - 1) * GAP) / visible;
    cards.forEach(c => {
      c.style.flex     = `0 0 ${cardW}px`;
      c.style.width    = `${cardW}px`;
      c.style.maxWidth = `${cardW}px`;
    });
  }

  function buildDots() {
    if (!dotsWrap) return;
    dotsWrap.innerHTML = '';
    const maxIdx = Math.max(0, total - getVisible());
    for (let i = 0; i <= maxIdx; i++) {
      const dot = document.createElement('button');
      dot.className = 'reels-dot' + (i === 0 ? ' active' : '');
      dot.setAttribute('aria-label', `Vidéo ${i + 1}`);
      dot.addEventListener('click', () => goTo(i));
      dotsWrap.appendChild(dot);
    }
  }

  function updateDots() {
    if (!dotsWrap) return;
    dotsWrap.querySelectorAll('.reels-dot').forEach((d, i) =>
      d.classList.toggle('active', i === current)
    );
  }

  function goTo(index) {
    const visible = getVisible();
    const maxIdx  = Math.max(0, total - visible);
    current = Math.max(0, Math.min(index, maxIdx));
    const cardW  = cards[0].offsetWidth;
    track.style.transform = `translateX(-${current * (cardW + GAP)}px)`;
    prevBtn.classList.toggle('hidden', current === 0);
    nextBtn.classList.toggle('hidden', current >= maxIdx);
    updateDots();
  }

  prevBtn.addEventListener('click', () => goTo(current - 1));
  nextBtn.addEventListener('click', () => goTo(current + 1));

  let touchStartX = 0;
  track.addEventListener('touchstart', e => { touchStartX = e.touches[0].clientX; }, { passive: true });
  track.addEventListener('touchend', e => {
    const diff = touchStartX - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 50) goTo(current + (diff > 0 ? 1 : -1));
  });

  applyWidths();
  buildDots();
  goTo(0);

  let resizeFrame;
  window.addEventListener('resize', () => {
    cancelAnimationFrame(resizeFrame);
    resizeFrame = requestAnimationFrame(() => {
      applyWidths();
      buildDots();
      goTo(Math.min(current, Math.max(0, total - getVisible())));
    });
  }, { passive: true });
}

/* ==========================================================================
   7. MODAL LECTEUR VIDÉO / REELS DU STUDIO
   ========================================================================== */
function initVideoModal() {
  const modal = document.getElementById('videoModal');
  const videoPlayer = document.getElementById('modalVideoPlayer');
  const closeBtn = document.getElementById('videoModalClose');
  const reelCards = document.querySelectorAll('.reel-card-item');

  if (!modal || !videoPlayer || !reelCards.length) return;

  function openVideoModal(videoSrc) {
    videoPlayer.src = videoSrc;
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
    const playPromise = videoPlayer.play();
    if (playPromise && playPromise.catch) playPromise.catch(() => {});
  }

  function closeVideoModal() {
    videoPlayer.pause();
    videoPlayer.src = '';
    modal.classList.remove('active');
    document.body.style.overflow = '';
  }

  reelCards.forEach(card => {
    const previewVideo = card.querySelector('video');
    const canHover = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

    // Aperçu vidéo uniquement sur desktop avec souris (évite le double-tap sur mobile !)
    if (previewVideo && canHover) {
      card.addEventListener('mouseenter', () => {
        const p = previewVideo.play();
        if (p && p.catch) p.catch(() => {});
      });
      card.addEventListener('mouseleave', () => {
        previewVideo.pause();
      });
    }

    // Ouverture immédiate en 1 seul clic / tap + clavier (Entrée / Espace)
    const open = () => {
      if (previewVideo) previewVideo.pause();
      const videoSrc = card.getAttribute('data-video-src');
      if (videoSrc) openVideoModal(videoSrc);
    };
    card.addEventListener('click', open);
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        open();
      }
    });
  });

  if (closeBtn) closeBtn.addEventListener('click', closeVideoModal);
  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeVideoModal();
  });

  window.addEventListener('keydown', (e) => {
    if (modal.classList.contains('active') && e.key === 'Escape') {
      closeVideoModal();
    }
  });
}

/* ==========================================================================
   7. RÉSERVATION & GÉNÉRATEUR DIRECT WHATSAPP (+226 67 29 45 15)
   ========================================================================== */
function initWhatsAppBooking() {
  const bookingForm = document.getElementById('whatsappBookingForm');
  if (!bookingForm) return;

  bookingForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const name = document.getElementById('bookingName').value.trim();
    const service = document.getElementById('bookingService').value;
    const date = document.getElementById('bookingDate').value;
    const notes = document.getElementById('bookingNotes').value.trim();

    const phoneNumber = '22667294515';

    let message = `Bonjour Studio Alpha ! 👋%0A%0A`;
    message += `Je souhaite réserver une séance au studio.%0A`;
    message += `👤 *Nom* : ${encodeURIComponent(name || 'Client')}%0A`;
    message += `📷 *Prestation souhaitée* : ${encodeURIComponent(service)}%0A`;
    if (date) {
      message += `📅 *Date envisagée* : ${encodeURIComponent(date)}%0A`;
    }
    if (notes) {
      message += `💬 *Détails / Souhaits* : ${encodeURIComponent(notes)}%0A`;
    }
    message += `%0AMerci de m'informer de vos disponibilités !`;

    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${message}`;
    const submitBtn = document.getElementById('submitBookingBtn');
    const originalHTML = submitBtn ? submitBtn.innerHTML : '';

    // Pulsation + feedback immédiat (seuil de Doherty < 400ms)
    if (submitBtn) {
      triggerPulse(submitBtn);
      swapTextWithBlur(submitBtn, '✓ Demande prête — ouverture WhatsApp…');
      submitBtn.disabled = true;
    }

    setTimeout(() => {
      window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.innerHTML = originalHTML;
      }
    }, 260);
  });
}

/* ==========================================================================
   8. PULSATIONS DE CONFIRMATION SUR LES ACTIONS CLÉS
   ========================================================================== */
function initConfirmationPulses() {
  const pulseTargets = document.querySelectorAll(
    '.btn-editorial-primary, .btn-primary-header, .service-action-btn, .topbar-icon-link, .footer-social-btn, .tiktok-official-pill'
  );
  pulseTargets.forEach(el => {
    el.addEventListener('click', () => triggerPulse(el));
  });
}

/* ==========================================================================
   9. RÉVÉLATIONS AVEC MASQUE (CLIP-PATH + FONDU VIA INTERSECTION OBSERVER)
   ========================================================================== */
function initRevealMasks() {
  const targets = document.querySelectorAll('.reveal-mask, .reveal-wipe, .reveal-up');
  if (!targets.length) return;

  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReduced || !('IntersectionObserver' in window)) {
    targets.forEach(el => el.classList.add('is-revealed'));
    return;
  }

  document.documentElement.classList.add('js-motion-ready');

  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-revealed');
        obs.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.12,
    rootMargin: '0px 0px -30px 0px'
  });

  targets.forEach(el => observer.observe(el));

  // Filet de sécurité : révéler les éléments déjà visibles dès le premier frame
  requestAnimationFrame(() => {
    targets.forEach(el => {
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.95) {
        el.classList.add('is-revealed');
        observer.unobserve(el);
      }
    });
  });
}

/* ==========================================================================
   10. EFFET ÉLASTIQUE LÉGER EN HAUT & EN BAS DE PAGE
   ========================================================================== */
function initElasticScrollEdges() {
  const root = document.getElementById('elasticScrollRoot');
  if (!root) return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const MAX_PULL = 22;
  let pull = 0;
  let resetTimer = null;
  let touchStartY = null;

  function applyPull(offset) {
    pull = Math.max(-MAX_PULL, Math.min(MAX_PULL, offset));
    root.classList.remove('is-springing');
    root.style.transform = `translate3d(0, ${pull.toFixed(1)}px, 0)`;
  }

  function springBack() {
    if (pull === 0) return;
    pull = 0;
    root.classList.add('is-springing');
    root.style.transform = 'translate3d(0, 0, 0)';
  }

  function atTop() {
    return window.scrollY <= 1;
  }

  function atBottom() {
    return window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
  }

  // Molette / trackpad (desktop)
  window.addEventListener('wheel', (e) => {
    if (document.body.style.overflow === 'hidden') return;
    const pullingTop = atTop() && e.deltaY < 0;
    const pullingBottom = atBottom() && e.deltaY > 0;

    if (pullingTop || pullingBottom) {
      const resisted = -e.deltaY * 0.14;
      applyPull(pull * 0.72 + resisted);
      clearTimeout(resetTimer);
      resetTimer = setTimeout(springBack, 110);
    } else if (pull !== 0) {
      springBack();
    }
  }, { passive: true });

  // Tactile (mobile)
  window.addEventListener('touchstart', (e) => {
    if (e.touches.length === 1) touchStartY = e.touches[0].clientY;
  }, { passive: true });

  window.addEventListener('touchmove', (e) => {
    if (touchStartY === null || e.touches.length !== 1 || document.body.style.overflow === 'hidden') return;
    const delta = e.touches[0].clientY - touchStartY;
    const pullingTop = atTop() && delta > 0;
    const pullingBottom = atBottom() && delta < 0;

    if (pullingTop || pullingBottom) {
      const damped = Math.sign(delta) * Math.min(MAX_PULL, Math.pow(Math.abs(delta), 0.72));
      applyPull(damped);
    }
  }, { passive: true });

  window.addEventListener('touchend', () => {
    touchStartY = null;
    springBack();
  }, { passive: true });
}
