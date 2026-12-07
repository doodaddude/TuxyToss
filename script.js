(() => {
  'use strict';

  // 1. Mobile Navigation Toggle
  const navToggle = document.getElementById('nav-toggle');
  const primaryNav = document.getElementById('primary-nav');

  if (navToggle && primaryNav) {
    const closeMenu = () => {
      primaryNav.classList.remove('is-open');
      navToggle.setAttribute('aria-expanded', 'false');
    };

    navToggle.addEventListener('click', () => {
      const isOpen = primaryNav.classList.toggle('is-open');
      navToggle.setAttribute('aria-expanded', String(isOpen));
    });

    primaryNav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', closeMenu);
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && primaryNav.classList.contains('is-open')) {
        closeMenu();
        navToggle.focus();
      }
    });
  }

  // 2. Interactive TuxyToss Snack Box Lab
  const tuxyBoxEl = document.getElementById('tuxy-square-box');
  const avatarWebpEl = document.getElementById('tuxy-avatar-webp');
  const avatarEl = document.getElementById('tuxy-avatar');
  const reactionTitleEl = document.getElementById('reaction-title');
  const reactionDescEl = document.getElementById('reaction-desc');
  const snackStatusEl = document.getElementById('snack-status');
  const resetSnackBtn = document.getElementById('btn-reset-snack');
  const snackTiles = document.querySelectorAll('.snack-tile');

  const reactionClasses = ['is-giant', 'is-mini', 'is-spicy', 'is-turbo', 'is-golden', 'is-prism'];

  function setTuxyImage(webpPath, pngPath) {
    if (avatarWebpEl && webpPath) {
      avatarWebpEl.setAttribute('srcset', webpPath);
    }
    if (avatarEl && pngPath) {
      avatarEl.src = pngPath;
    }
  }

  function resetSnackStage() {
    if (tuxyBoxEl) {
      tuxyBoxEl.classList.remove(...reactionClasses);
    }
    if (avatarEl) {
      avatarEl.classList.remove(...reactionClasses);
    }
    setTuxyImage('assets/tuxy-happy.webp', 'assets/tuxy-happy.png');
    snackTiles.forEach((tile) => tile.setAttribute('aria-pressed', 'false'));
    if (reactionTitleEl) {
      reactionTitleEl.textContent = 'Ready for snacks and bops';
    }
    if (reactionDescEl) {
      reactionDescEl.textContent = 'Tap any treat below to preview how Tuxy reacts inside the Food Box.';
    }
    if (snackStatusEl) {
      snackStatusEl.textContent = '';
    }
  }

  snackTiles.forEach((tile) => {
    tile.addEventListener('click', () => {
      const foodName = tile.dataset.food || 'Treat';
      const title = tile.dataset.title || foodName;
      const desc = tile.dataset.desc || '';
      const stateClass = tile.dataset.state || '';
      const imgWebp = tile.dataset.imgWebp || 'assets/tuxy-happy.webp';
      const imgPng = tile.dataset.imgPng || 'assets/tuxy-happy.png';

      snackTiles.forEach((other) => other.setAttribute('aria-pressed', String(other === tile)));

      setTuxyImage(imgWebp, imgPng);

      if (tuxyBoxEl) {
        tuxyBoxEl.classList.remove(...reactionClasses);
        if (stateClass) {
          tuxyBoxEl.classList.add(stateClass);
        }
      }
      if (avatarEl) {
        avatarEl.classList.remove(...reactionClasses);
        if (stateClass) {
          avatarEl.classList.add(stateClass);
        }
      }
      if (reactionTitleEl) {
        reactionTitleEl.textContent = `${foodName}: ${title}`;
      }
      if (reactionDescEl) {
        reactionDescEl.textContent = desc;
      }
      if (snackStatusEl) {
        snackStatusEl.textContent = `Fed Tuxy ${foodName}: ${title}`;
      }
    });
  });

  if (resetSnackBtn) {
    resetSnackBtn.addEventListener('click', resetSnackStage);
  }

  // 3. World Explorer Gallery Filter
  const filterBtns = document.querySelectorAll('.filter-btn');
  const shotCards = document.querySelectorAll('.shot-card');

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const filter = btn.dataset.filter || 'all';
      filterBtns.forEach((other) => {
        const active = other === btn;
        other.classList.toggle('is-active', active);
        other.setAttribute('aria-pressed', String(active));
      });

      shotCards.forEach((card) => {
        const match = filter === 'all' || card.dataset.category === filter;
        card.classList.toggle('is-hidden', !match);
      });
    });
  });

  // 4. Native Lightbox <dialog> with closedby="any" + Safari pointer fallback
  const dialog = document.getElementById('world-lightbox');
  const dialogImg = document.getElementById('lightbox-img');
  const dialogTitle = document.getElementById('lightbox-title');
  const dialogCaption = document.getElementById('lightbox-caption');
  const dialogClose = document.getElementById('lightbox-close');
  const shotTriggers = document.querySelectorAll('.shot-trigger');

  if (dialog && dialogImg && dialogTitle && dialogCaption) {
    shotTriggers.forEach((trigger) => {
      trigger.addEventListener('click', () => {
        const webpSrc = trigger.dataset.webp || '';
        const jpgSrc = trigger.dataset.jpg || '';
        const w = trigger.dataset.w || '1280';
        const h = trigger.dataset.h || '720';
        const title = trigger.dataset.title || 'TuxyToss World';
        const caption = trigger.dataset.caption || '';

        dialogTitle.textContent = title;
        dialogCaption.textContent = caption;
        dialogImg.setAttribute('width', w);
        dialogImg.setAttribute('height', h);
        dialogImg.setAttribute('alt', caption ? `${title}: ${caption}` : title);
        dialogImg.src = webpSrc || jpgSrc;
        dialogImg.onerror = () => {
          if (jpgSrc && dialogImg.src !== jpgSrc) {
            dialogImg.src = jpgSrc;
          }
        };

        dialog.showModal();
      });
    });

    if (dialogClose) {
      dialogClose.addEventListener('click', () => dialog.close());
    }

    // Fallback for browsers without <dialog closedby> support (e.g., Safari)
    if (!('closedBy' in HTMLDialogElement.prototype)) {
      const outside = (event, targetDialog) => {
        const rect = targetDialog.getBoundingClientRect();
        return (
          event.clientX < rect.left ||
          event.clientX > rect.right ||
          event.clientY < rect.top ||
          event.clientY > rect.bottom
        );
      };

      let pressedOutside = false;
      dialog.addEventListener('pointerdown', (event) => {
        pressedOutside = outside(event, dialog);
      });
      dialog.addEventListener('pointerup', (event) => {
        if (pressedOutside && outside(event, dialog)) {
          dialog.close();
        }
      });
    }
  }

  // 5. FAQ Expand / Collapse All (Invoker Command + Fallback)
  const faqAccordion = document.getElementById('faq-accordion');
  const toggleAllBtn = document.querySelector('[command="--toggle-all"]');

  if (faqAccordion && toggleAllBtn) {
    const syncToggleState = () => {
      const items = faqAccordion.querySelectorAll(':scope > details');
      const allOpen = items.length > 0 && Array.prototype.every.call(items, (d) => d.open);
      toggleAllBtn.setAttribute('aria-expanded', String(allOpen));
    };

    const setAllItems = (expand) => {
      for (const details of faqAccordion.querySelectorAll(':scope > details')) {
        details.open = expand;
      }
      syncToggleState();
    };

    if (Object.hasOwn(HTMLButtonElement.prototype, 'commandForElement')) {
      document.addEventListener(
        'command',
        (event) => {
          if (event.command !== '--toggle-all') return;
          const expand = event.source.getAttribute('aria-expanded') !== 'true';
          setAllItems(expand);
        },
        { capture: true }
      );
    } else {
      toggleAllBtn.addEventListener('click', () => {
        const expand = toggleAllBtn.getAttribute('aria-expanded') !== 'true';
        setAllItems(expand);
      });
    }

    faqAccordion.addEventListener(
      'toggle',
      (event) => {
        if (event.target.matches('#faq-accordion > details')) {
          syncToggleState();
        }
      },
      { capture: true }
    );

    syncToggleState();
  }
})();
