/* Каталог: фильтры, сортировка, отрисовка сетки */

(() => {
  const root = document.getElementById('catalog');
  if (!root) return;

  const kind = root.dataset.kind;                 // 'vinyl' | 'instrument'
  const all = M.products.filter(p => p.kind === kind);
  const grid = document.getElementById('grid');
  const countEl = document.getElementById('count');
  const sortEl = document.getElementById('sort');
  const filtersEl = document.getElementById('filters');

  const params = new URLSearchParams(location.search);

  const groups = kind === 'vinyl'
    ? [
        { key: 'genre', title: 'Жанр', labels: window.MELODIKA_GENRES },
        { key: 'decade', title: 'Десятилетие',
          value: p => Math.floor(p.year / 10) * 10,
          labels: null, format: v => `${v}-е` },
        { key: 'condition', title: 'Состояние', labels: { new: 'Новая', used: 'Б/у' } }
      ]
    : [
        { key: 'type', title: 'Категория', labels: window.MELODIKA_TYPES },
        { key: 'brand', title: 'Бренд', labels: null },
        { key: 'condition', title: 'Состояние', labels: { new: 'Новый', used: 'Б/у' } }
      ];

  const valueOf = (g, p) => (g.value ? g.value(p) : p[g.key]);

  const state = {
    checks: Object.fromEntries(groups.map(g => {
      const preset = params.get(g.key);
      return [g.key, new Set(preset ? [preset] : [])];
    })),
    min: null,
    max: null,
    sort: 'new'
  };

  /* ---------- Отрисовка фильтров ---------- */

  const renderFilters = () => {
    const blocks = groups.map(g => {
      const counts = new Map();
      all.forEach(p => {
        const v = String(valueOf(g, p));
        counts.set(v, (counts.get(v) || 0) + 1);
      });
      const opts = [...counts.keys()].sort((a, b) =>
        g.key === 'decade' ? b - a : a.localeCompare(b, 'ru'));

      return `<div class="filter">
        <div class="filter__title">${g.title}</div>
        <div class="filter__list">
          ${opts.map(v => `
            <label class="check">
              <input type="checkbox" data-group="${g.key}" value="${v}"
                ${state.checks[g.key].has(v) ? 'checked' : ''}>
              <span>${g.labels ? (g.labels[v] || v) : (g.format ? g.format(v) : v)}</span>
              <em>${counts.get(v)}</em>
            </label>`).join('')}
        </div>
      </div>`;
    }).join('');

    filtersEl.innerHTML = blocks + `
      <div class="filter">
        <div class="filter__title">Цена, ₽</div>
        <div class="range">
          <input type="number" id="priceMin" placeholder="от" inputmode="numeric">
          <input type="number" id="priceMax" placeholder="до" inputmode="numeric">
        </div>
      </div>
      <button class="filters__reset" type="button" id="reset">Сбросить фильтры</button>`;
  };

  /* ---------- Выборка ---------- */

  const select = () => {
    let list = all.filter(p => groups.every(g => {
      const set = state.checks[g.key];
      return set.size === 0 || set.has(String(valueOf(g, p)));
    }));

    if (state.min !== null) list = list.filter(p => p.price >= state.min);
    if (state.max !== null) list = list.filter(p => p.price <= state.max);

    const sorters = {
      new: (a, b) => Number(b.hot || 0) - Number(a.hot || 0),
      priceUp: (a, b) => a.price - b.price,
      priceDown: (a, b) => b.price - a.price,
      popular: (a, b) => b.stock - a.stock
    };
    return list.sort(sorters[state.sort]);
  };

  const render = () => {
    const list = select();
    countEl.textContent = `${list.length} ${M.plural(list.length, 'товар', 'товара', 'товаров')}`;
    grid.innerHTML = list.length
      ? list.map(M.card).join('')
      : '<p class="empty">По этим условиям ничего не нашлось. Попробуйте снять часть фильтров.</p>';
    M.observe(grid);
  };

  /* ---------- События ---------- */

  filtersEl.addEventListener('change', e => {
    const box = e.target.closest('input[data-group]');
    if (box) {
      const set = state.checks[box.dataset.group];
      box.checked ? set.add(box.value) : set.delete(box.value);
      render();
    }
  });

  filtersEl.addEventListener('input', e => {
    if (e.target.id === 'priceMin' || e.target.id === 'priceMax') {
      const v = e.target.value === '' ? null : Number(e.target.value);
      if (e.target.id === 'priceMin') state.min = v; else state.max = v;
      render();
    }
  });

  filtersEl.addEventListener('click', e => {
    if (e.target.id !== 'reset') return;
    groups.forEach(g => state.checks[g.key].clear());
    state.min = state.max = null;
    renderFilters();
    render();
  });

  sortEl.addEventListener('change', () => { state.sort = sortEl.value; render(); });

  document.getElementById('filtersToggle')?.addEventListener('click', () => {
    filtersEl.classList.toggle('is-open');
  });

  renderFilters();
  render();
})();
