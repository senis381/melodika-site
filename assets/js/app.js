/* Общая логика: корзина, карточки, анимации появления, меню, формы */

const M = (() => {
  const products = window.MELODIKA_PRODUCTS || [];
  const CART_KEY = 'melodika.cart';

  const byId = id => products.find(p => p.id === id);

  const money = n => new Intl.NumberFormat('ru-RU').format(n) + ' ₽';

  const plural = (n, one, few, many) => {
    const m10 = n % 10, m100 = n % 100;
    if (m10 === 1 && m100 !== 11) return one;
    if (m10 >= 2 && m10 <= 4 && (m100 < 10 || m100 >= 20)) return few;
    return many;
  };

  /* ---------- Изображения ---------- */
  // Обложки альбомов — Cover Art Archive, фото инструментов — Wikimedia Commons.
  // Градиент под фото служит фоном на время загрузки.
  const cover = (p, eager = false) => {
    const h = p.hue ?? 268;
    const alt = p.kind === 'vinyl'
      ? `Обложка альбома ${p.artist} — ${p.title}`
      : `${p.brand} ${p.title}`;
    return `<div class="cover cover--${p.kind === 'vinyl' ? 'vinyl' : 'gear'}" style="--h:${h}">
      <img class="cover__img" src="assets/img/products/${p.id}.jpg" alt="${alt}"
        loading="${eager ? 'eager' : 'lazy'}" decoding="async">
    </div>`;
  };

  /* ---------- Карточка ---------- */
  const card = p => {
    const out = p.stock === 0;
    const badge = out
      ? '<span class="card__badge card__badge--out">Нет в наличии</span>'
      : p.condition === 'used'
        ? '<span class="card__badge card__badge--used">Б/у</span>'
        : p.hot ? '<span class="card__badge">Новинка</span>' : '';
    const top = p.kind === 'vinyl' ? `${p.artist} · ${p.year}` : p.brand;
    const stock = out
      ? '<span class="card__stock card__stock--out">Под заказ</span>'
      : `<span class="card__stock">${p.stock} ${plural(p.stock, 'шт.', 'шт.', 'шт.')} на складе</span>`;

    return `<article class="card reveal">
      <a class="card__media" href="product.html?id=${p.id}" aria-label="${p.title}">
        ${badge}
        <div class="card__cover">${cover(p)}</div>
        <div class="card__quick">
          <button class="btn btn--amber btn--block" type="button"
            data-add="${p.id}" ${out ? 'disabled' : ''}>
            ${out ? 'Сообщить о поступлении' : 'В корзину'}
          </button>
        </div>
      </a>
      <div class="card__body">
        <div class="card__artist">${top}</div>
        <h3 class="card__title"><a href="product.html?id=${p.id}">${p.title}</a></h3>
        <div class="card__meta">
          <span class="card__price">${money(p.price)}</span>
          ${stock}
        </div>
      </div>
    </article>`;
  };

  /* ---------- Корзина ---------- */
  const readCart = () => {
    try { return JSON.parse(localStorage.getItem(CART_KEY)) || {}; }
    catch { return {}; }
  };

  const writeCart = c => {
    localStorage.setItem(CART_KEY, JSON.stringify(c));
    paintCount(true);
    document.dispatchEvent(new CustomEvent('cart:change'));
  };

  const cartCount = () => Object.values(readCart()).reduce((a, b) => a + b, 0);

  const cartTotal = () => Object.entries(readCart())
    .reduce((sum, [id, qty]) => sum + (byId(id)?.price || 0) * qty, 0);

  const add = (id, qty = 1) => {
    const c = readCart();
    c[id] = (c[id] || 0) + qty;
    writeCart(c);
  };

  const setQty = (id, qty) => {
    const c = readCart();
    if (qty <= 0) delete c[id]; else c[id] = qty;
    writeCart(c);
  };

  const paintCount = (bump = false) => {
    const n = cartCount();
    document.querySelectorAll('[data-cart-count]').forEach(el => {
      el.textContent = n;
      if (bump && n > 0) {
        el.classList.remove('is-bump');
        void el.offsetWidth;
        el.classList.add('is-bump');
      }
    });
  };

  /* ---------- Появление при скролле ---------- */
  const io = 'IntersectionObserver' in window
    ? new IntersectionObserver((entries, obs) => {
        entries.forEach(e => {
          if (!e.isIntersecting) return;
          e.target.style.transitionDelay = (e.target.dataset.delay || 0) + 'ms';
          e.target.classList.add('is-in');
          obs.unobserve(e.target);
        });
      }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 })
    : null;

  const observe = (root = document) => {
    root.querySelectorAll('.reveal:not(.is-in)').forEach((el, i) => {
      if (!io) { el.classList.add('is-in'); return; }
      if (!el.dataset.delay) el.dataset.delay = Math.min(i % 6, 5) * 70;
      io.observe(el);
    });
  };

  /* ---------- Инициализация ---------- */
  document.addEventListener('DOMContentLoaded', () => {
    paintCount();
    observe();

    const burger = document.querySelector('[data-burger]');
    const nav = document.querySelector('.nav');
    burger?.addEventListener('click', () => {
      nav.classList.toggle('is-open');
      burger.setAttribute('aria-expanded', nav.classList.contains('is-open'));
    });

    document.addEventListener('click', e => {
      const addBtn = e.target.closest('[data-add]');
      if (addBtn) {
        e.preventDefault();
        if (addBtn.disabled) return;
        add(addBtn.dataset.add, Number(addBtn.dataset.qty) || 1);
        const label = addBtn.textContent;
        addBtn.textContent = 'Добавлено';
        setTimeout(() => { addBtn.textContent = label; }, 1400);
      }
      const railBtn = e.target.closest('[data-rail]');
      if (railBtn) {
        const rail = document.querySelector(railBtn.dataset.rail);
        const step = rail.firstElementChild.getBoundingClientRect().width + 28;
        rail.scrollBy({ left: railBtn.dataset.dir === 'prev' ? -step : step, behavior: 'smooth' });
      }
    });

    document.querySelectorAll('[data-form]').forEach(form => {
      form.addEventListener('submit', e => {
        e.preventDefault();
        const status = form.querySelector('.form-status');
        // Точка интеграции: сюда подключается email-сервис / CRM.
        if (status) status.textContent = form.dataset.done || 'Заявка отправлена. Мы свяжемся с вами.';
        form.reset();
      });
    });
  });

  return { products, byId, money, plural, cover, card, readCart, writeCart,
           cartCount, cartTotal, add, setQty, observe };
})();
