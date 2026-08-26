(function () {
  const STORAGE_KEY = 'll-selected-cards';

  function loadSelected() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return new Set();
      return new Set(JSON.parse(raw));
    } catch (e) {
      return new Set();
    }
  }

  function saveSelected(set) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify([...set]));
  }

  const selected = loadSelected();

  const cardsById = Object.fromEntries(CARDS.map(c => [c.id, c]));

  const groupsEl = document.getElementById('groups');
  const summaryEl = document.getElementById('summary');

  function valueLabel(v) {
    if (v === 'X') return 'King — 5-player only';
    if (v === 0) return 'Value 0';
    return 'Value ' + v;
  }

  function renderPicker() {
    groupsEl.innerHTML = '';
    VALUE_ORDER.forEach(v => {
      const cards = CARDS.filter(c => c.value === v);
      if (!cards.length) return;

      const group = document.createElement('div');
      group.className = 'value-group';

      const h2 = document.createElement('h2');
      h2.textContent = valueLabel(v);
      group.appendChild(h2);

      const grid = document.createElement('div');
      grid.className = 'card-grid';

      cards.forEach(card => {
        grid.appendChild(renderTile(card));
      });

      group.appendChild(grid);
      groupsEl.appendChild(group);
    });
    updateSummary();
  }

  function renderTile(card) {
    const tile = document.createElement('div');
    tile.className = 'card-tile' + (selected.has(card.id) ? ' selected' : '');
    tile.dataset.id = card.id;

    tile.innerHTML = `
      <span class="value-badge">${card.value}</span>
      <span class="qty-badge">&times;${card.qty}</span>
      <img src="${card.img}" alt="${card.name}" loading="lazy">
      <div class="card-name">${card.name}</div>
      <div class="card-desc-mini">${card.desc}</div>
      <span class="check-badge">&#10003;</span>
    `;

    tile.addEventListener('click', () => {
      if (selected.has(card.id)) {
        selected.delete(card.id);
        tile.classList.remove('selected');
      } else {
        selected.add(card.id);
        tile.classList.add('selected');
      }
      saveSelected(selected);
      updateSummary();
    });

    return tile;
  }

  function totalCardCount() {
    let total = 0;
    selected.forEach(id => {
      const c = cardsById[id];
      if (c) total += c.qty;
    });
    return total;
  }

  function updateSummary() {
    const types = selected.size;
    const total = totalCardCount();
    summaryEl.textContent = types === 0
      ? 'No cards selected'
      : `${types} card type${types === 1 ? '' : 's'} · ${total} total card${total === 1 ? '' : 's'}`;
  }

  document.getElementById('select-all').addEventListener('click', () => {
    CARDS.forEach(c => selected.add(c.id));
    saveSelected(selected);
    renderPicker();
  });

  document.getElementById('clear-all').addEventListener('click', () => {
    selected.clear();
    saveSelected(selected);
    renderPicker();
  });

  // ---- View switching ----

  const pickerView = document.getElementById('picker-view');
  const cheatsheetView = document.getElementById('cheatsheet-view');

  function showPicker() {
    pickerView.classList.add('active');
    cheatsheetView.classList.remove('active');
  }

  function showCheatsheet() {
    renderCheatsheet();
    pickerView.classList.remove('active');
    cheatsheetView.classList.add('active');
    window.scrollTo(0, 0);
  }

  document.getElementById('go-cheatsheet').addEventListener('click', showCheatsheet);
  document.getElementById('back-to-picker').addEventListener('click', showPicker);

  // ---- Cheatsheet rendering ----

  const cheatListEl = document.getElementById('cheat-list');
  const cheatTotalEl = document.getElementById('cheat-total');

  function renderCheatsheet() {
    const chosen = CARDS.filter(c => selected.has(c.id));
    cheatTotalEl.textContent = totalCardCount();

    if (!chosen.length) {
      cheatListEl.innerHTML = `
        <div class="empty-state">
          <p>No cards selected yet.</p>
          <button class="btn-primary" id="empty-back">Choose cards</button>
        </div>
      `;
      document.getElementById('empty-back').addEventListener('click', showPicker);
      return;
    }

    // sort by the same value order as the picker
    chosen.sort((a, b) => VALUE_ORDER.indexOf(a.value) - VALUE_ORDER.indexOf(b.value));

    cheatListEl.innerHTML = chosen.map(card => `
      <div class="cheat-card">
        <img src="${card.img}" alt="${card.name}">
        <div class="info">
          <h3><span class="val">${card.value}</span> ${card.name}</h3>
          <p>${card.desc}</p>
        </div>
        <div class="qty">&times;${card.qty}</div>
      </div>
    `).join('');
  }

  renderPicker();
})();
