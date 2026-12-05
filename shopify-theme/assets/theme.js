(() => {
  const routes = window.Shopify && window.Shopify.routes;
  if (!routes) return;

  let previouslyFocused = null;
  let previousBodyOverflow = '';

  const jsonRequest = async (url, options = {}) => {
    const response = await fetch(url, {
      credentials: 'same-origin',
      ...options,
      headers: {
        Accept: 'application/json',
        ...(options.headers || {})
      }
    });
    const text = await response.text();
    let data;

    try {
      data = text ? JSON.parse(text) : {};
    } catch (error) {
      throw new Error('Shopify returned an unreadable response.');
    }

    if (!response.ok) {
      throw new Error(data.description || data.message || 'The cart could not be updated.');
    }

    return data;
  };

  const setStatus = (element, message, isError = false) => {
    if (!element) return;
    element.textContent = message;
    element.classList.toggle('is-error', isError);
    element.classList.toggle('is-success', !isError && Boolean(message));
  };

  const setBodyLock = (shouldLock) => {
    if (shouldLock) {
      if (!document.body.classList.contains('elvare-drawer-open')) {
        previousBodyOverflow = document.body.style.overflow;
      }
      document.body.classList.add('elvare-drawer-open');
      document.body.style.overflow = 'hidden';
      return;
    }

    document.body.classList.remove('elvare-drawer-open');
    document.body.style.overflow = previousBodyOverflow;
  };

  const setDrawerOpen = (drawer, isOpen, trigger) => {
    if (!drawer) return;
    drawer.classList.toggle('is-open', isOpen);
    drawer.setAttribute('aria-hidden', String(!isOpen));
    setBodyLock(isOpen);

    document.querySelectorAll('[aria-controls="elvareCartDrawer"]').forEach((control) => {
      control.setAttribute('aria-expanded', String(isOpen));
    });

    if (isOpen) {
      previouslyFocused = trigger || document.activeElement;
      drawer.querySelector('button:not([disabled]), a[href]')?.focus();
    } else if (previouslyFocused && typeof previouslyFocused.focus === 'function') {
      previouslyFocused.focus();
    }
  };

  const setNavOpen = (drawer, isOpen, trigger) => {
    if (!drawer) return;
    drawer.classList.toggle('is-open', isOpen);
    drawer.setAttribute('aria-hidden', String(!isOpen));
    setBodyLock(isOpen);

    const menuButton = document.querySelector('[aria-controls="elvareNavDrawer"]');
    if (menuButton) menuButton.setAttribute('aria-expanded', String(isOpen));

    if (isOpen) {
      previouslyFocused = trigger || document.activeElement;
      drawer.querySelector('button:not([disabled]), a[href]')?.focus();
    } else if (previouslyFocused && typeof previouslyFocused.focus === 'function') {
      previouslyFocused.focus();
    }
  };

  const updateCartCount = (cart) => {
    document.querySelectorAll('[data-cart-count]').forEach((count) => {
      count.textContent = String(cart.item_count);
      if (count.id === 'headerCartCount') count.hidden = cart.item_count === 0;
    });

    const headerCart = document.getElementById('headerCartBtn');
    if (headerCart) {
      headerCart.setAttribute('aria-label', `Cart (${cart.item_count})`);
    }
  };

  const refreshCartDrawer = async () => {
    const drawer = document.getElementById('elvareCartDrawer');
    if (!drawer) return;

    const sectionUrl = new URL(routes.cart, window.location.origin);
    sectionUrl.searchParams.set('sections', 'cart-drawer');
    const response = await fetch(sectionUrl, {
      credentials: 'same-origin',
      headers: { Accept: 'application/json' }
    });
    if (!response.ok) throw new Error('The updated cart drawer could not be loaded.');

    const sections = await response.json();
    const html = sections['cart-drawer'];
    if (!html) throw new Error('Shopify did not return the cart drawer section.');

    const parsed = new DOMParser().parseFromString(html, 'text/html');
    const updatedDrawer = parsed.getElementById('elvareCartDrawer');
    if (!updatedDrawer) throw new Error('The cart drawer markup was missing from Shopify’s response.');

    const wasOpen = drawer.classList.contains('is-open');
    if (wasOpen) {
      updatedDrawer.classList.add('is-open');
      updatedDrawer.setAttribute('aria-hidden', 'false');
    }
    drawer.replaceWith(updatedDrawer);
  };

  const refreshCart = async () => {
    const cart = await jsonRequest(`${routes.cart}.js`);
    updateCartCount(cart);

    try {
      await refreshCartDrawer();
    } catch (error) {
      console.error(error);
      const status = document.getElementById('ShopifyCartStatus');
      setStatus(status, 'Your cart was updated, but the bag could not refresh. Reload the page to view the latest items.', true);
    }
  };

  const formStatus = (form) => form.querySelector('.theme-form-status')
    || form.closest('.sarkar-combo__details')?.querySelector('[data-combo-message]')
    || form.closest('.sarkar-featured__info')?.querySelector('[data-featured-message]');

  document.addEventListener('submit', async (event) => {
    const form = event.target.closest('form[data-cart-add], form.elvare-product-form');
    if (!form) return;
    if (event.submitter?.name === 'checkout') return;

    event.preventDefault();
    const submitButton = form.querySelector('[type="submit"]');
    const status = formStatus(form);
    const formData = new FormData(form);
    const variantId = formData.get('id');
    if (!variantId) {
      setStatus(status, 'This product is not available right now.', true);
      return;
    }

    if (submitButton) submitButton.disabled = true;
    setStatus(status, '');

    try {
      const properties = {};
      formData.forEach((value, key) => {
        if (key.startsWith('properties[')) {
          properties[key.slice(11, -1)] = value;
        }
      });

      await jsonRequest(`${routes.cartAdd}.js`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          id: variantId,
          quantity: Number(formData.get('quantity') || 1),
          ...(Object.keys(properties).length ? { properties } : {})
        })
      });

      await refreshCart();
      setStatus(status, 'Added to your bag.');
      setDrawerOpen(document.getElementById('elvareCartDrawer'), true, submitButton);
    } catch (error) {
      setStatus(status, error.message, true);
      console.error(error);
    } finally {
      if (submitButton) submitButton.disabled = false;
    }
  });

  document.addEventListener('click', async (event) => {
    const menuButton = event.target.closest('[aria-controls="elvareNavDrawer"]');
    if (menuButton) {
      event.preventDefault();
      const drawer = document.getElementById('elvareNavDrawer');
      setNavOpen(drawer, drawer?.getAttribute('aria-hidden') !== 'false', menuButton);
      return;
    }

    const navClose = event.target.closest('#elvareNavCloseBtn, #elvareNavBackdrop');
    if (navClose) {
      setNavOpen(document.getElementById('elvareNavDrawer'), false);
      return;
    }

    const cartTrigger = event.target.closest('#headerCartBtn');
    if (cartTrigger && !event.metaKey && !event.ctrlKey && !event.shiftKey && event.button === 0) {
      event.preventDefault();
      const drawer = document.getElementById('elvareCartDrawer');
      setDrawerOpen(drawer, drawer?.getAttribute('aria-hidden') !== 'false', cartTrigger);
      return;
    }

    const cartClose = event.target.closest('#elvareCartCloseBtn, #elvareCartBackdrop');
    if (cartClose) {
      setDrawerOpen(document.getElementById('elvareCartDrawer'), false);
      return;
    }

    const changeButton = event.target.closest('[data-cart-change]');
    if (changeButton) {
      const status = document.getElementById('ShopifyCartStatus');
      changeButton.disabled = true;
      setStatus(status, '');
      try {
        await jsonRequest(`${routes.cartChange}.js`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            id: changeButton.dataset.line,
            quantity: Number(changeButton.dataset.quantity)
          })
        });
        await refreshCart();
      } catch (error) {
        setStatus(status, error.message, true);
        console.error(error);
      } finally {
        changeButton.disabled = false;
      }
      return;
    }

    const discountButton = event.target.closest('[data-apply-discount]');
    if (discountButton) {
      const input = document.getElementById('CartDiscountCode');
      const status = document.querySelector('[data-discount-status]');
      const code = input?.value.trim();
      if (!code) {
        setStatus(status, 'Enter a discount code to continue.', true);
        return;
      }

      const discountUrl = new URL(`${routes.root}discount/${encodeURIComponent(code)}`, window.location.origin);
      discountUrl.searchParams.set('redirect', routes.cart);
      window.location.assign(discountUrl.toString());
    }
  });

  document.addEventListener('change', (event) => {
    const selector = event.target.closest('[data-variant-select]');
    if (!selector) return;

    const option = selector.selectedOptions[0];
    if (!option) return;

    const root = selector.closest('#elvarePdpRoot');
    const price = root?.querySelector('[data-product-price]');
    const compare = root?.querySelector('[data-product-compare]');
    const sale = root?.querySelector('.elvare-pdp-save-pill');
    const addButton = root?.querySelector('.elvare-pdp-add-btn');
    const available = option.dataset.available === 'true';
    const comparePrice = Number(option.dataset.compare || 0);
    const variantPrice = Number(option.dataset.price || 0);

    if (price) price.textContent = option.dataset.priceFormatted || '';
    if (compare) {
      compare.textContent = option.dataset.compareFormatted || '';
      compare.hidden = comparePrice <= variantPrice;
    }
    if (sale) sale.hidden = comparePrice <= variantPrice;
    if (addButton) {
      addButton.disabled = !available;
      const label = addButton.querySelector('span');
      if (label) label.textContent = available ? 'ADD TO BAG' : 'SOLD OUT';
    }
  });

  document.addEventListener('click', (event) => {
    const thumbnail = event.target.closest('[data-gallery-image]');
    if (thumbnail) {
      const image = document.getElementById('pdpMainImg');
      if (image) image.src = thumbnail.dataset.galleryImage;
      document.querySelectorAll('[data-gallery-image]').forEach((item) => {
        item.classList.toggle('is-active', item === thumbnail);
      });
    }

    const soundButton = event.target.closest('#elvareSoundBtn');
    if (soundButton) {
      const video = document.getElementById('elvareCinematicVideo');
      if (!video) return;
      video.muted = !video.muted;
      soundButton.setAttribute('aria-label', video.muted ? 'Turn sound on' : 'Turn sound off');
      soundButton.title = video.muted ? 'Turn sound on' : 'Turn sound off';
      soundButton.classList.toggle('is-unmuted', !video.muted);
    }
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      setDrawerOpen(document.getElementById('elvareCartDrawer'), false);
      setNavOpen(document.getElementById('elvareNavDrawer'), false);
      return;
    }

    if (event.key !== 'Tab') return;
    const dialog = document.querySelector('#elvareCartDrawer.is-open, #elvareNavDrawer.is-open');
    if (!dialog) return;
    const focusable = Array.from(dialog.querySelectorAll('a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled])'));
    if (!focusable.length) return;

    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  });

  document.querySelectorAll('.elvare-faq__accordion, .elvare-pdp-accordions').forEach((accordion) => {
    accordion.addEventListener('toggle', (event) => {
      if (!(event.target instanceof HTMLDetailsElement) || !event.target.open) return;
      accordion.querySelectorAll('details[open]').forEach((item) => {
        if (item !== event.target) item.open = false;
      });
    }, true);
  });

  const legalSections = Array.from(document.querySelectorAll('.elvare-legal-section[id]'));
  const legalLinks = Array.from(document.querySelectorAll('.elvare-legal-toc__link'));
  const legalJump = document.getElementById('legalSectionJump');
  const setActiveLegalSection = (id) => {
    if (!id) return;
    legalLinks.forEach((link) => {
      link.classList.toggle('is-active', link.getAttribute('href') === `#${id}`);
    });
    if (legalJump && legalJump.value !== id) legalJump.value = id;
  };

  if (legalJump) {
    legalJump.addEventListener('change', () => {
      const target = document.getElementById(legalJump.value);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        setActiveLegalSection(target.id);
      }
    });
  }

  if (legalSections.length && 'IntersectionObserver' in window) {
    const legalObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) setActiveLegalSection(entry.target.id);
      });
    }, { rootMargin: '-18% 0px -68% 0px', threshold: 0 });
    legalSections.forEach((section) => legalObserver.observe(section));
  }

  if (legalSections.length) {
    const initialSection = window.location.hash.slice(1) || legalSections[0].id;
    setActiveLegalSection(initialSection);
  }

  const distributorTabs = Array.from(document.querySelectorAll('.elvare-dist-nav-tab'));
  const distributorSections = distributorTabs
    .map((tab) => document.querySelector(tab.getAttribute('href')))
    .filter(Boolean);

  if (distributorSections.length && 'IntersectionObserver' in window) {
    const distributorObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const activeHref = `#${entry.target.id}`;
        distributorTabs.forEach((tab) => {
          tab.classList.toggle('is-active', tab.getAttribute('href') === activeHref);
        });
      });
    }, { rootMargin: '-20% 0px -65% 0px', threshold: 0 });
    distributorSections.forEach((section) => distributorObserver.observe(section));
  }

  document.querySelectorAll('.sk-hero').forEach((hero) => {
    const slides = Array.from(hero.querySelectorAll('.sk-hero__slide'));
    if (slides.length < 2) return;
    let currentIndex = slides.findIndex((slide) => slide.classList.contains('is-active'));
    const interval = Math.max(1, Number(hero.dataset.interval) || 5) * 1000;

    window.setInterval(() => {
      slides[currentIndex]?.classList.remove('is-active');
      currentIndex = (currentIndex + 1) % slides.length;
      slides[currentIndex].classList.add('is-active');
    }, interval);
  });

  document.querySelectorAll('[data-cart-count]').forEach((count) => {
    const cartCount = Number(count.textContent || 0);
    if (count.id === 'headerCartCount') count.hidden = cartCount === 0;
  });
})();
