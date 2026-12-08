'use strict';

const PRODUCTS = [
  {
    id: 'kai-7150',
    sku: 'KAI 7150',
    name: 'KAI 7150',
    category: 'precision',
    tag: 'Точная подрезка',
    lengthMm: '150 мм · 6.0 дюймов',
    steel: 'AUS8A · 58 HRC',
    purpose: 'Припуски, аппликации и вышивка',
    description: 'Компактные ножницы с усиленными полотнами для ювелирной подрезки уголков, квилтинга и мелких деталей.',
    price: 8290,
    image: 'assets/images/kai-7150.png',
    alt: 'Малые портновские ножницы KAI 7150 длиной 150 миллиметров с матовыми лезвиями'
  },
  {
    id: 'kai-7205',
    sku: 'KAI 7205',
    name: 'KAI 7205',
    category: 'universal',
    tag: 'Легкие ткани',
    lengthMm: '205 мм · 8.0 дюймов',
    steel: 'AUS8A · 58 HRC',
    purpose: 'Хлопок, лен, трикотаж и костюмная шерсть',
    description: 'Сбалансированная модель для легкого и среднего гардероба. Быстрый маневренный рез на небольшом рабочем месте.',
    price: 9850,
    image: 'assets/images/kai-7205.png',
    alt: 'Портновские ножницы KAI 7205 длиной 205 миллиметров из стали AUS8A'
  },
  {
    id: 'kai-7230',
    sku: 'KAI 7230',
    name: 'KAI 7230',
    category: 'universal',
    tag: 'Компактные кольца',
    lengthMm: '230 мм · 9.0 дюймов',
    steel: 'AUS8A · 58 HRC',
    purpose: 'Для небольшой ладони и точного раскроя',
    description: 'Полноценное закройное полотно в сочетании с уменьшенными кольцами рукоятки, чтобы кисть не проваливалась при работе.',
    price: 10490,
    image: 'assets/images/kai-7230.png',
    alt: 'Закройные ножницы KAI 7230 длиной 230 миллиметров с компактными кольцами'
  },
  {
    id: 'kai-7250',
    sku: 'KAI 7250',
    name: 'KAI 7250',
    category: 'universal',
    tag: 'Флагман ателье',
    lengthMm: '250 мм · 10.0 дюймов',
    steel: 'AUS8A · 58 HRC',
    purpose: 'Ежедневный крой средних и плотных тканей',
    description: 'Основной стандарт профессиональных закройщиков. Просторные кольца и длинный клинок ускоряют прямой срез на столе.',
    price: 11450,
    image: 'assets/images/kai-7250.png',
    alt: 'Классические закройные ножницы KAI 7250 длиной 250 миллиметров'
  },
  {
    id: 'kai-7250se',
    sku: 'KAI 7250SE',
    name: 'KAI 7250SE',
    category: 'heavy',
    tag: 'Микрозаточка шелк',
    lengthMm: '250 мм · 10.0 дюймов',
    steel: 'AUS8A · 58 HRC',
    purpose: 'Шелк, шифон, органза, вискоза и подкладка',
    description: 'Одно лезвие оснащено мелкой микронасечкой, которая надежно удерживает скользкое полотно без смещения линии мела.',
    price: 11890,
    image: 'assets/images/kai-7250se.png',
    alt: 'Ножницы KAI 7250SE длиной 250 миллиметров с микрозаточкой для шелка'
  },
  {
    id: 'kai-7280',
    sku: 'KAI 7280',
    name: 'KAI 7280',
    category: 'heavy',
    tag: 'Плотный настил',
    lengthMm: '280 мм · 11.0 дюймов',
    steel: 'AUS8A · 58 HRC',
    purpose: 'Пальтовый драп, деним, мебельная ткань и кожа',
    description: 'Тяжелые длинные лезвия весом и инерцией сами продавливают многослойный настил, сохраняя ровную кромку до кончика.',
    price: 14650,
    image: 'assets/images/kai-7280.png',
    alt: 'Большие настилочные ножницы KAI 7280 длиной 280 миллиметров'
  }
];

const LEGAL_COPY = {
  privacy: {
    title: 'Политика конфиденциальности',
    paragraphs: [
      'Мастерская кроя KAI 7000 собирает имя, телефон, адрес электронной почты и адрес пункта выдачи исключительно для оформления и доставки выбранного инструмента.',
      'Мы не передаем контактные данные рекламным сетям и третьим лицам, за исключением службы доставки для выдачи посылки.',
      'Тема оформления сайта и состав вашей корзины хранятся локально в браузере и могут быть очищены вами в любой момент.'
    ]
  },
  terms: {
    title: 'Условия доставки и обмена 30 дней',
    paragraphs: [
      'Отправка заказов со склада в Москве осуществляется в течение одного рабочего дня службами СДЭК и курьерской доставкой с описью вложения.',
      'Оплата производится после визуальной проверки заводской гравировки, целостности упаковки и пробного среза на лоскуте ткани в присутствии курьера или оператора пункта выдачи.',
      'В течение тридцати календарных дней со дня получения вы можете обменять модель на другую длину линейки KAI 7000 или оформить полный возврат средств при сохранении товарного вида.'
    ]
  }
};

const STORAGE_CART_KEY = 'kai7000_cart_v1';
const STORAGE_THEME_KEY = 'kai7000_theme_v1';
const STORAGE_COOKIE_KEY = 'kai7000_cookie_ok_v1';

const priceFormatter = new Intl.NumberFormat('ru-RU');
const formatPrice = (value) => `${priceFormatter.format(value)} ₽`;

const state = {
  filter: 'all',
  query: '',
  cart: loadCart(),
  skeletonTimer: null
};

function loadCart() {
  try {
    const raw = localStorage.getItem(STORAGE_CART_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (entry) =>
        entry &&
        typeof entry.id === 'string' &&
        typeof entry.qty === 'number' &&
        entry.qty > 0 &&
        PRODUCTS.some((p) => p.id === entry.id)
    );
  } catch {
    return [];
  }
}

function saveCart() {
  try {
    localStorage.setItem(STORAGE_CART_KEY, JSON.stringify(state.cart));
  } catch {
    // Ignore storage quota restrictions
  }
}

/* ==========================================================================
   Theme Switcher (Dark / Light Color System)
   ========================================================================== */

function initTheme() {
  const root = document.documentElement;
  const toggleBtn = document.getElementById('theme-toggle');
  const sunIcon = document.getElementById('theme-icon-sun');
  const moonIcon = document.getElementById('theme-icon-moon');

  const applyTheme = (theme) => {
    root.setAttribute('data-theme', theme);
    if (sunIcon && moonIcon) {
      sunIcon.hidden = theme === 'light';
      moonIcon.hidden = theme === 'dark';
    }
    try {
      localStorage.setItem(STORAGE_THEME_KEY, theme);
    } catch {
      // Ignore storage restrictions
    }
  };

  let initial = 'dark';
  try {
    const saved = localStorage.getItem(STORAGE_THEME_KEY);
    if (saved === 'light' || saved === 'dark') initial = saved;
  } catch {
    // Default dark
  }
  applyTheme(initial);

  toggleBtn?.addEventListener('click', () => {
    const next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    applyTheme(next);
  });
}

/* ==========================================================================
   Tagline Word-by-Word Reveal (B11) & Scroll Reveals (B7)
   ========================================================================== */

function initTaglineReveal() {
  const taglineEl = document.getElementById('tagline-reveal');
  if (!taglineEl) return;

  const lines = taglineEl.innerHTML
    .split(/<br\s*\/?>/i)
    .map((segment) => segment.replace(/<[^>]+>/g, '').trim())
    .filter(Boolean);

  taglineEl.textContent = '';
  const wordSpans = [];

  lines.forEach((lineText, lineIndex) => {
    const tokens = lineText.split(/\s+/).filter(Boolean);
    tokens.forEach((word, wordIndex) => {
      const span = document.createElement('span');
      span.className = 'reveal-word';
      span.textContent = word;
      taglineEl.appendChild(span);
      wordSpans.push(span);
      if (wordIndex < tokens.length - 1) {
        taglineEl.appendChild(document.createTextNode(' '));
      }
    });
    if (lineIndex < lines.length - 1) {
      taglineEl.appendChild(document.createElement('br'));
    }
  });

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reducedMotion) {
    wordSpans.forEach((span) => span.classList.add('is-active'));
    return;
  }

  let rafPending = false;
  const updateWords = () => {
    rafPending = false;
    const vh = window.innerHeight || 800;
    const triggerY = vh * 0.78;
    const rect = taglineEl.getBoundingClientRect();

    if (rect.top > triggerY) return;

    const total = wordSpans.length;
    const progress = Math.min(1, Math.max(0, (triggerY - rect.top) / Math.max(180, rect.height + vh * 0.2)));
    const activeCount = Math.ceil(progress * total);

    for (let i = 0; i < total; i++) {
      if (i < activeCount) {
        wordSpans[i].classList.add('is-active');
      }
    }
  };

  const onScroll = () => {
    if (!rafPending) {
      rafPending = true;
      requestAnimationFrame(updateWords);
    }
  };

  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll, { passive: true });
  updateWords();
}

function initScrollRevealsAndNav() {
  const revealNodes = document.querySelectorAll('.scroll-reveal');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (reducedMotion || !('IntersectionObserver' in window)) {
    revealNodes.forEach((el) => el.classList.add('is-visible'));
  } else {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    revealNodes.forEach((el) => revealObserver.observe(el));
  }

  const navLinks = document.querySelectorAll('.nav-link[data-nav-target]');
  const sections = [...navLinks]
    .map((link) => document.getElementById(link.dataset.navTarget))
    .filter(Boolean);

  if ('IntersectionObserver' in window && sections.length) {
    const navObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            navLinks.forEach((link) => {
              const isCurrent = link.dataset.navTarget === entry.target.id;
              if (isCurrent) {
                link.setAttribute('aria-current', 'true');
              } else {
                link.removeAttribute('aria-current');
              }
            });
          }
        });
      },
      { rootMargin: '-35% 0px -55% 0px' }
    );
    sections.forEach((section) => navObserver.observe(section));
  }
}

/* ==========================================================================
   Mobile Menu Drawer (B7)
   ========================================================================== */

function initMobileMenu() {
  const toggleBtn = document.getElementById('mobile-menu-toggle');
  const menu = document.getElementById('mobile-menu');
  if (!toggleBtn || !menu) return;

  const setMenuOpen = (open) => {
    toggleBtn.setAttribute('aria-expanded', String(open));
    menu.classList.toggle('is-open', open);
    menu.setAttribute('aria-hidden', String(!open));
  };

  toggleBtn.addEventListener('click', () => {
    const isOpen = toggleBtn.getAttribute('aria-expanded') === 'true';
    setMenuOpen(!isOpen);
  });

  menu.querySelectorAll('a.mobile-menu-link').forEach((link) => {
    link.addEventListener('click', () => setMenuOpen(false));
  });

  const openCartMobileBtn = menu.querySelector('[data-open-cart-mobile]');
  openCartMobileBtn?.addEventListener('click', () => {
    setMenuOpen(false);
    document.getElementById('checkout-dialog')?.showModal();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && menu.classList.contains('is-open')) {
      setMenuOpen(false);
      toggleBtn.focus();
    }
  });
}

/* ==========================================================================
   Catalog Rendering, Filter, Skeleton & Empty States (B9)
   ========================================================================== */

function getFilteredProducts() {
  const q = state.query.trim().toLowerCase();
  return PRODUCTS.filter((product) => {
    const matchesCategory = state.filter === 'all' || product.category === state.filter;
    if (!matchesCategory) return false;
    if (!q) return true;
    const haystack = `${product.sku} ${product.tag} ${product.purpose} ${product.description} ${product.lengthMm}`.toLowerCase();
    return haystack.includes(q);
  });
}

function renderSkeletons(grid, count = 3) {
  grid.innerHTML = '';
  for (let i = 0; i < count; i++) {
    const card = document.createElement('div');
    card.className = 'skeleton-card';
    card.setAttribute('aria-hidden', 'true');
    card.innerHTML = `
      <div class="skeleton-block skeleton-media"></div>
      <div class="skeleton-block skeleton-title"></div>
      <div class="skeleton-block skeleton-text"></div>
      <div class="skeleton-block skeleton-btn"></div>
    `;
    grid.appendChild(card);
  }
}

function renderCatalog(withSkeleton = false) {
  const grid = document.getElementById('catalog-grid');
  const emptyBox = document.getElementById('catalog-empty');
  if (!grid || !emptyBox) return;

  if (state.skeletonTimer) {
    clearTimeout(state.skeletonTimer);
    state.skeletonTimer = null;
  }

  const paint = () => {
    const items = getFilteredProducts();
    grid.innerHTML = '';

    if (items.length === 0) {
      grid.hidden = true;
      emptyBox.hidden = false;
      return;
    }

    grid.hidden = false;
    emptyBox.hidden = true;

    items.forEach((product) => {
      const inCart = state.cart.find((item) => item.id === product.id);
      const qty = inCart ? inCart.qty : 0;

      const card = document.createElement('article');
      card.className = 'product-card';
      card.innerHTML = `
        <div class="product-media">
          <span class="product-tag caption-3">${product.tag}</span>
          <img
            src="${product.image}"
            alt="${product.alt}"
            class="product-img"
            width="480"
            height="300"
            loading="lazy"
          >
        </div>

        <div class="product-header">
          <h3 class="heading-5">${product.name}</h3>
          <span class="caption-1 mono-value" style="color: var(--text-tertiary);">${product.lengthMm.split(' · ')[0]}</span>
        </div>

        <p class="body-6" style="color: var(--text-secondary);">${product.description}</p>

        <ul class="product-specs">
          <li class="product-spec-item">
            <span class="caption-5" style="color: var(--text-tertiary);">Длина</span>
            <span class="caption-3 mono-value">${product.lengthMm}</span>
          </li>
          <li class="product-spec-item">
            <span class="caption-5" style="color: var(--text-tertiary);">Сталь</span>
            <span class="caption-3 mono-value">${product.steel}</span>
          </li>
        </ul>

        <div class="product-footer">
          <span class="heading-5 mono-value">${formatPrice(product.price)}</span>
          <button
            type="button"
            class="btn ${qty > 0 ? 'btn-secondary' : 'btn-primary'} button-sm"
            data-add-id="${product.id}"
          >
            ${qty > 0 ? `В заказе · ${qty} шт.` : 'Добавить к заказу'}
          </button>
        </div>
      `;
      grid.appendChild(card);
    });
  };

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (withSkeleton && !reducedMotion) {
    emptyBox.hidden = true;
    grid.hidden = false;
    renderSkeletons(grid, 3);
    state.skeletonTimer = setTimeout(paint, 140);
  } else {
    paint();
  }
}

function initCatalogControls() {
  const filterBtns = document.querySelectorAll('.filter-chip[data-filter]');
  const searchInput = document.getElementById('catalog-search');
  const resetBtn = document.getElementById('reset-filters-btn');
  const grid = document.getElementById('catalog-grid');

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      state.filter = btn.dataset.filter;
      filterBtns.forEach((other) => {
        other.setAttribute('aria-pressed', String(other === btn));
      });
      renderCatalog(true);
    });
  });

  searchInput?.addEventListener('input', (e) => {
    state.query = e.target.value;
    renderCatalog(false);
  });

  resetBtn?.addEventListener('click', () => {
    state.filter = 'all';
    state.query = '';
    if (searchInput) searchInput.value = '';
    filterBtns.forEach((btn) => {
      btn.setAttribute('aria-pressed', String(btn.dataset.filter === 'all'));
    });
    renderCatalog(false);
  });

  grid?.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-add-id]');
    if (!btn) return;
    addToCart(btn.dataset.addId);
  });
}

/* ==========================================================================
   Cart & Checkout Dialog Management
   ========================================================================== */

function addToCart(productId) {
  const existing = state.cart.find((item) => item.id === productId);
  if (existing) {
    existing.qty += 1;
  } else {
    state.cart.push({ id: productId, qty: 1 });
  }
  const statusBanner = document.getElementById('order-status');
  if (statusBanner) statusBanner.hidden = true;
  saveCart();
  updateCartUI();
  renderCatalog(false);
}

function changeCartQty(productId, delta) {
  const index = state.cart.findIndex((item) => item.id === productId);
  if (index === -1) return;
  state.cart[index].qty += delta;
  if (state.cart[index].qty <= 0) {
    state.cart.splice(index, 1);
  }
  saveCart();
  updateCartUI();
  renderCatalog(false);
}

function updateCartUI() {
  const countEl = document.getElementById('cart-count');
  const emptyEl = document.getElementById('cart-empty');
  const populatedEl = document.getElementById('cart-populated');
  const listEl = document.getElementById('cart-items-list');
  const totalEl = document.getElementById('cart-total-sum');

  const totalQty = state.cart.reduce((sum, item) => sum + item.qty, 0);
  if (countEl) countEl.textContent = String(totalQty);

  if (!emptyEl || !populatedEl || !listEl || !totalEl) return;

  if (state.cart.length === 0) {
    emptyEl.hidden = false;
    populatedEl.hidden = true;
    listEl.innerHTML = '';
    totalEl.textContent = formatPrice(0);
    return;
  }

  emptyEl.hidden = true;
  populatedEl.hidden = false;
  listEl.innerHTML = '';

  let totalSum = 0;
  state.cart.forEach((item) => {
    const product = PRODUCTS.find((p) => p.id === item.id);
    if (!product) return;
    const subtotal = product.price * item.qty;
    totalSum += subtotal;

    const li = document.createElement('li');
    li.className = 'cart-item';
    li.innerHTML = `
      <div class="cart-item-info">
        <img src="${product.image}" alt="${product.name}" class="cart-thumb" width="56" height="40">
        <div>
          <p class="title-4">${product.name}</p>
          <p class="caption-4 mono-value" style="color: var(--text-tertiary);">${formatPrice(product.price)} за пару</p>
        </div>
      </div>

      <div class="qty-controls">
        <button type="button" class="icon-btn" data-qty-id="${product.id}" data-delta="-1" aria-label="Уменьшить количество ${product.name}">
          <svg class="icon-sm" viewBox="0 0 256 256" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <path d="M48 128H208"/>
          </svg>
        </button>
        <span class="body-4 mono-value" style="min-width: 24px; text-align: center;">${item.qty}</span>
        <button type="button" class="icon-btn" data-qty-id="${product.id}" data-delta="1" aria-label="Увеличить количество ${product.name}">
          <svg class="icon-sm" viewBox="0 0 256 256" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <path d="M128 48V208M48 128H208"/>
          </svg>
        </button>
      </div>
    `;
    listEl.appendChild(li);
  });

  totalEl.textContent = formatPrice(totalSum);
}

/* ==========================================================================
   Modern Web Guidance: Accordion Commands, Dialog Fallbacks & Form Validation
   ========================================================================== */

function initFaqCommands() {
  const toggleAllBtn = document.querySelector('#faq [command="--toggle-all"]');

  // Invoker Command handler (capture phase as command does not bubble)
  document.addEventListener(
    'command',
    (event) => {
      if (event.command !== '--toggle-all') return;
      const expand = event.source.getAttribute('aria-expanded') !== 'true';
      for (const details of event.target.querySelectorAll(':scope > details')) {
        details.open = expand;
      }
    },
    { capture: true }
  );

  // Fallback for browsers without Invoker Commands support
  if (!('commandForElement' in HTMLButtonElement.prototype) && toggleAllBtn) {
    toggleAllBtn.addEventListener('click', () => {
      const target = document.getElementById(toggleAllBtn.getAttribute('commandfor'));
      if (!target) return;
      const expand = toggleAllBtn.getAttribute('aria-expanded') !== 'true';
      for (const details of target.querySelectorAll(':scope > details')) {
        details.open = expand;
      }
    });
  }

  // Sync Expand/Collapse All button state whenever any details toggles
  document.addEventListener(
    'toggle',
    (event) => {
      if (!event.target.matches('.accordion > details')) return;
      const accordion = event.target.parentElement;
      const button = document.querySelector(`[commandfor="${accordion.id}"][command="--toggle-all"]`);
      if (!button) return;
      const items = accordion.querySelectorAll(':scope > details');
      button.setAttribute('aria-expanded', String(Array.prototype.every.call(items, (d) => d.open)));
    },
    { capture: true }
  );
}

function initDialogsAndLegal() {
  // Fallback for show-modal / close invoker commands where unsupported
  if (!('commandForElement' in HTMLButtonElement.prototype)) {
    document.addEventListener('click', (e) => {
      const trigger = e.target.closest('button[command][commandfor]');
      if (!trigger) return;
      const target = document.getElementById(trigger.getAttribute('commandfor'));
      if (!(target instanceof HTMLDialogElement)) return;
      const cmd = trigger.getAttribute('command');
      if (cmd === 'show-modal' && !target.open) target.showModal();
      if (cmd === 'close' && target.open) target.close();
    });
  }

  // Fallback light-dismiss for browsers without dialog[closedby="any"]
  if (!('closedBy' in HTMLDialogElement.prototype)) {
    const outside = (e, dialog) => {
      const r = dialog.getBoundingClientRect();
      return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
    };
    for (const dialog of document.querySelectorAll('dialog[closedby="any"]')) {
      let pressedOutside = false;
      dialog.addEventListener('pointerdown', (e) => {
        pressedOutside = outside(e, dialog);
      });
      dialog.addEventListener('pointerup', (e) => {
        if (pressedOutside && outside(e, dialog)) dialog.close();
      });
    }
  }

  // Legal modal content
  const legalDialog = document.getElementById('legal-dialog');
  const legalTitle = document.getElementById('legal-title');
  const legalContent = document.getElementById('legal-content');

  document.querySelectorAll('[data-legal]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const key = btn.dataset.legal;
      const data = LEGAL_COPY[key];
      if (!data || !legalDialog || !legalTitle || !legalContent) return;
      legalTitle.textContent = data.title;
      legalContent.innerHTML = data.paragraphs
        .map((p) => `<p style="margin-bottom: var(--spacing-200);">${p}</p>`)
        .join('');
      legalDialog.showModal();
    });
  });

  // Cart interactions inside checkout dialog
  const listEl = document.getElementById('cart-items-list');
  listEl?.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-qty-id]');
    if (!btn) return;
    changeCartQty(btn.dataset.qtyId, Number(btn.dataset.delta));
  });

  document.querySelector('[data-close-to-catalog]')?.addEventListener('click', () => {
    document.getElementById('checkout-dialog')?.close();
    document.getElementById('catalog')?.scrollIntoView({ behavior: 'smooth' });
  });

  const checkoutDialog = document.getElementById('checkout-dialog');
  checkoutDialog?.addEventListener('close', () => {
    const statusBanner = document.getElementById('order-status');
    if (statusBanner && !statusBanner.hidden) {
      statusBanner.hidden = true;
      updateCartUI();
    }
  });
}

function initOrderFormValidation() {
  const form = document.getElementById('order-form');
  const statusBanner = document.getElementById('order-status');
  if (!form) return;

  const linkError = (el, shown) => {
    const errorId = el.dataset.error;
    if (!errorId) return;
    const ids = (el.getAttribute('aria-describedby') || '')
      .split(/\s+/)
      .filter((id) => id && id !== errorId);
    if (shown) ids.push(errorId);
    if (ids.length) el.setAttribute('aria-describedby', ids.join(' '));
    else el.removeAttribute('aria-describedby');
  };

  // Polite live-region announcer (Modern Web Guidance)
  const announcer = document.createElement('div');
  announcer.setAttribute('aria-live', 'polite');
  announcer.classList.add('visually-hidden');
  document.body.append(announcer);
  let announceTimer;
  let announcedField;

  const spokenText = (node) => {
    const copy = node.cloneNode(true);
    copy.querySelectorAll('[aria-hidden="true"]').forEach((n) => n.remove());
    copy.querySelectorAll('[role="img"][aria-label]').forEach((n) => n.replaceWith(`${n.getAttribute('aria-label')}: `));
    return copy.textContent.replace(/\s+/g, ' ').trim();
  };

  const announceError = (el) => {
    const error = document.getElementById(el.dataset.error);
    if (!error) return;
    const label = el.labels?.[0] ? `${spokenText(el.labels[0])}: ` : '';
    clearTimeout(announceTimer);
    announcer.textContent = '';
    announcedField = el;
    announceTimer = setTimeout(() => {
      announcer.textContent = label + spokenText(error);
    }, 500);
  };

  // Fallback for browsers without CSS :user-invalid
  const supportsUserInvalid = CSS.supports('selector(:user-invalid)');
  const dirtyState = new WeakMap();
  const flagged = new WeakSet();
  const announced = new WeakSet();

  const syncAria = (el, shouldAnnounce = false) => {
    if (!el.matches?.('input, select, textarea')) return;
    const invalid =
      (supportsUserInvalid && el.matches(':user-invalid')) ||
      el.classList.contains('user-invalid-fallback');

    if (invalid) {
      if (shouldAnnounce && !announced.has(el)) {
        announceError(el);
        announced.add(el);
      }
      el.setAttribute('aria-invalid', 'true');
      linkError(el, true);
      flagged.add(el);
    } else if (flagged.has(el) || el.getAttribute('aria-invalid') !== 'true') {
      el.setAttribute('aria-invalid', 'false');
      linkError(el, false);
      flagged.delete(el);
      announced.delete(el);
      if (announcedField === el) {
        clearTimeout(announceTimer);
        announcer.textContent = '';
      }
    }
  };

  const updateFallbackClass = (input) => {
    const isValid = input.validity.valid;
    input.classList.toggle('user-invalid-fallback', !isValid);
    input.classList.toggle('user-valid-fallback', isValid);
  };

  form.querySelectorAll('input, select, textarea').forEach((el) => syncAria(el));

  form.addEventListener(
    'blur',
    (e) => {
      const input = e.target;
      if (input.checkValidity) {
        const st = dirtyState.get(input) || { hasInteracted: false, hasBlurred: false };
        st.hasBlurred = true;
        dirtyState.set(input, st);
        if (st.hasInteracted) updateFallbackClass(input);
      }
      syncAria(input, true);
    },
    true
  );

  form.addEventListener('input', (e) => {
    const input = e.target;
    if (input.checkValidity) {
      const st = dirtyState.get(input) || { hasInteracted: false, hasBlurred: false };
      st.hasInteracted = true;
      dirtyState.set(input, st);
      if (st.hasBlurred || input.classList.contains('user-invalid-fallback')) {
        updateFallbackClass(input);
      }
    }
    if (input.hasAttribute('aria-invalid')) syncAria(input);
    if (statusBanner) statusBanner.hidden = true;
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const fields = [...form.querySelectorAll('input, select, textarea')];
    let firstInvalid = null;

    fields.forEach((field) => {
      if (!field.checkValidity()) {
        if (!firstInvalid) firstInvalid = field;
        dirtyState.set(field, { hasInteracted: true, hasBlurred: true });
        updateFallbackClass(field);
        announced.add(field);
        syncAria(field);
      } else {
        updateFallbackClass(field);
        syncAria(field);
      }
    });

    if (firstInvalid) {
      firstInvalid.focus();
      announceError(firstInvalid);
      return;
    }

    const emailVal = form.elements.email.value.trim();
    const orderNumber = Math.floor(100 + Math.random() * 899);
    if (statusBanner) {
      statusBanner.hidden = false;
      statusBanner.innerHTML = `
        <svg class="icon" style="color: var(--text-success);" viewBox="0 0 256 256" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <path d="M200 72L104 168L56 120"/>
        </svg>
        <div>
          <p class="body-4">Заявка KAI ${orderNumber} оформлена</p>
          <p class="caption-2" style="color: var(--text-secondary); margin-top: var(--spacing-25);">
            Подтверждение отправлено на ${emailVal}. Мы свяжемся для согласования времени доставки с проверкой реза.
          </p>
        </div>
      `;
    }

    state.cart = [];
    saveCart();
    form.reset();
    fields.forEach((el) => {
      dirtyState.delete(el);
      el.classList.remove('user-invalid-fallback', 'user-valid-fallback');
      syncAria(el);
    });
    renderCatalog(false);
    const countEl = document.getElementById('cart-count');
    if (countEl) countEl.textContent = '0';
  });
}

function initCookieBanner() {
  const banner = document.getElementById('cookie-banner');
  const acceptBtn = document.getElementById('cookie-accept-btn');
  if (!banner || !acceptBtn) return;

  try {
    if (localStorage.getItem(STORAGE_COOKIE_KEY) !== '1') {
      banner.hidden = false;
    }
  } catch {
    banner.hidden = false;
  }

  acceptBtn.addEventListener('click', () => {
    banner.hidden = true;
    try {
      localStorage.setItem(STORAGE_COOKIE_KEY, '1');
    } catch {
      // Ignore storage restrictions
    }
  });
}

/* ==========================================================================
   Bootstrap
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  initTheme();
  initTaglineReveal();
  initScrollRevealsAndNav();
  initMobileMenu();
  initCatalogControls();
  renderCatalog(false);
  updateCartUI();
  initFaqCommands();
  initDialogsAndLegal();
  initOrderFormValidation();
  initCookieBanner();
});
