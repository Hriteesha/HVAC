(function() {
  const html = document.documentElement;
  const themeToggle = document.getElementById('theme-toggle');
  const globalSearch = document.getElementById('global-search');
  const tableSearch = document.getElementById('table-search');
  const densitySeg = document.getElementById('density');
  const tableEl = document.getElementById('orders-table');
  const tbody = document.getElementById('orders-tbody');
  const selectAll = document.getElementById('select-all');
  const theadSelectAll = document.getElementById('thead-select-all');
  const bulkDelete = document.getElementById('bulk-delete');
  const bulkExport = document.getElementById('bulk-export');
  const drawer = document.getElementById('details-drawer');
  const drawerClose = document.getElementById('drawer-close');
  const drawerCancel = document.getElementById('drawer-cancel');
  const drawerSave = document.getElementById('drawer-save');
  const drawerBody = document.getElementById('drawer-body');
  const pageSizeSelect = document.getElementById('page-size');
  const pageRange = document.getElementById('page-range');
  const prevPageBtn = document.getElementById('prev-page');
  const nextPageBtn = document.getElementById('next-page');
  const toastRegion = document.getElementById('toast-region');
  const cmdOverlay = document.getElementById('cmd-overlay');
  const cmdInput = document.getElementById('cmd-input');
  const cmdList = document.getElementById('cmd-list');
  const openCmdBtn = document.getElementById('open-cmd');
  const sidebar = document.getElementById('sidebar');
  const sidebarCollapse = document.getElementById('sidebar-collapse');
  const saveViewBtn = document.getElementById('save-view');

  // THEME
  const preferred = localStorage.getItem('theme') || (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
  setTheme(preferred);
  themeToggle?.addEventListener('click', () => setTheme(html.getAttribute('data-theme') === 'light' ? 'dark' : 'light'));
  function setTheme(theme) {
    html.setAttribute('data-theme', theme);
    themeToggle?.setAttribute('aria-pressed', theme === 'dark');
    localStorage.setItem('theme', theme);
  }

  // DATA
  const sampleOrders = generateOrders(64);
  let state = {
    orders: sampleOrders,
    filtered: sampleOrders,
    page: 1,
    pageSize: parseInt(pageSizeSelect.value, 10),
    sortKey: 'date',
    sortDir: 'desc', // 'asc' | 'desc'
    selectedIds: new Set(),
    density: localStorage.getItem('density') || 'compact'
  };

  // INIT
  applyDensity(state.density);
  renderTable();
  wireTableSorting();
  updateBulkActions();
  updatePageRange();
  buildCommands();

  // SEARCH (global focuses table search)
  document.addEventListener('keydown', (e) => {
    if (e.key === '/' && !isTypingInInput(e)) {
      e.preventDefault();
      globalSearch?.focus();
      return;
    }
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      openCommandPalette();
      return;
    }
    if (e.key === 'Escape') {
      if (cmdOverlay.getAttribute('aria-hidden') === 'false') closeCommandPalette();
      if (drawer.getAttribute('aria-hidden') === 'false') closeDrawer();
    }
  });

  globalSearch?.addEventListener('input', () => {
    // For demo, mirror into table filter
    tableSearch.value = globalSearch.value;
    filterTable();
  });

  tableSearch?.addEventListener('input', filterTable);

  function filterTable() {
    const q = tableSearch.value.trim().toLowerCase();
    state.filtered = state.orders.filter(o => {
      const hay = `${o.id} ${o.customer} ${o.status} ${o.channel} ${o.total} ${formatDate(o.date)}`.toLowerCase();
      return hay.includes(q);
    });
    state.page = 1;
    renderTable();
    updatePageRange();
  }

  // DENSITY
  densitySeg?.addEventListener('click', (e) => {
    const btn = e.target.closest('.seg');
    if (!btn) return;
    const mode = btn.dataset.mode;
    applyDensity(mode);
  });
  function applyDensity(mode) {
    state.density = mode;
    localStorage.setItem('density', mode);
    tableEl.classList.toggle('compact', mode === 'compact');
    densitySeg?.querySelectorAll('.seg').forEach(s => s.classList.toggle('active', s.dataset.mode === mode));
  }

  // SELECTION
  selectAll?.addEventListener('change', (e) => {
    const checked = e.target.checked;
    state.selectedIds = new Set();
    getCurrentPageRows().forEach(o => { if (checked) state.selectedIds.add(o.id); });
    renderTbody();
    updateBulkActions();
  });
  theadSelectAll?.addEventListener('change', (e) => {
    selectAll.checked = e.target.checked;
    selectAll.dispatchEvent(new Event('change'));
  });

  bulkDelete?.addEventListener('click', () => {
    if (!state.selectedIds.size) return;
    const deletedIds = new Set(state.selectedIds);
    state.orders = state.orders.filter(o => !deletedIds.has(o.id));
    state.filtered = state.filtered.filter(o => !deletedIds.has(o.id));
    state.selectedIds.clear();
    renderTable();
    updateBulkActions();
    showToast(`Deleted ${deletedIds.size} item${deletedIds.size > 1 ? 's' : ''}.`, {
      actionLabel: 'Undo',
      onAction: () => {
        // Recreate deleted rows (demo uses regeneration)
        const restored = generateOrders(deletedIds.size, Array.from(deletedIds));
        state.orders = [...restored, ...state.orders];
        filterTable();
      }
    });
  });

  bulkExport?.addEventListener('click', () => {
    showToast('Export started. You will be notified when ready.');
  });

  // PAGINATION
  pageSizeSelect?.addEventListener('change', () => {
    state.pageSize = parseInt(pageSizeSelect.value, 10);
    state.page = 1;
    renderTable();
    updatePageRange();
  });
  prevPageBtn?.addEventListener('click', () => { if (state.page > 1) { state.page--; renderTable(); updatePageRange(); } });
  nextPageBtn?.addEventListener('click', () => { const maxPage = Math.max(1, Math.ceil(state.filtered.length / state.pageSize)); if (state.page < maxPage) { state.page++; renderTable(); updatePageRange(); } });

  function updatePageRange() {
    const start = (state.page - 1) * state.pageSize + 1;
    const end = Math.min(state.page * state.pageSize, state.filtered.length);
    pageRange.textContent = `${start}–${end} of ${state.filtered.length}`;
    prevPageBtn.disabled = state.page === 1;
    nextPageBtn.disabled = end >= state.filtered.length;
  }

  // TABLE RENDERING
  function renderTable() {
    applySort();
    renderTbody();
  }

  function getCurrentPageRows() {
    const start = (state.page - 1) * state.pageSize;
    const end = start + state.pageSize;
    return state.filtered.slice(start, end);
  }

  function renderTbody() {
    const rows = getCurrentPageRows();
    tbody.innerHTML = rows.map(o => {
      const selected = state.selectedIds.has(o.id);
      const badgeClass = o.status === 'Open' ? 'info' : o.status === 'Pending' ? 'warning' : o.status === 'Cancelled' ? 'danger' : 'success';
      return `
        <tr data-id="${o.id}" class="${selected ? 'selected' : ''}">
          <td class="col-select"><input type="checkbox" class="row-select" ${selected ? 'checked' : ''} aria-label="Select row ${o.id}"></td>
          <th scope="row" class="mono">#${o.id}</th>
          <td>
            <div style="display:flex; align-items:center; gap:10px">
              <span class="avatar" style="width:26px;height:26px;font-size:12px">${initials(o.customer)}</span>
              <div>
                <div>${o.customer}</div>
                <div class="text-subtle" style="font-size:12px">${o.email}</div>
              </div>
            </div>
          </td>
          <td>${formatDate(o.date)}</td>
          <td><span class="badge ${badgeClass}">${o.status}</span></td>
          <td>${o.channel}</td>
          <td class="num">$${o.total.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</td>
          <td class="col-actions" style="text-align:right">
            <button class="icon-btn action-edit" title="Edit"><svg aria-hidden="true"><use href="#i-edit"/></svg></button>
          </td>
        </tr>
      `;
    }).join('');

    // Wire up row interactions
    tbody.querySelectorAll('tr').forEach(tr => {
      tr.addEventListener('click', (e) => {
        const isCheckbox = e.target.closest('input[type="checkbox"]');
        const isAction = e.target.closest('.icon-btn');
        if (isCheckbox) return; // selection handled below
        if (isAction) {
          openDrawer(getOrderById(tr.dataset.id));
          return;
        }
        openDrawer(getOrderById(tr.dataset.id));
      });
    });
    tbody.querySelectorAll('.row-select').forEach((cb, idx) => {
      const tr = cb.closest('tr');
      const id = parseInt(tr.dataset.id, 10);
      cb.addEventListener('change', () => {
        if (cb.checked) state.selectedIds.add(id); else state.selectedIds.delete(id);
        tr.classList.toggle('selected', cb.checked);
        updateBulkActions();
      });
    });
  }

  function updateBulkActions() {
    const hasSel = state.selectedIds.size > 0;
    bulkDelete.disabled = !hasSel;
    bulkExport.disabled = !hasSel;
  }

  function getOrderById(id) { return state.orders.find(o => o.id === Number(id)); }

  // SORTING
  function applySort() {
    const key = state.sortKey;
    const dir = state.sortDir === 'asc' ? 1 : -1;
    state.filtered.sort((a, b) => {
      const va = a[key];
      const vb = b[key];
      if (typeof va === 'number' && typeof vb === 'number') return (va - vb) * dir;
      if (va instanceof Date && vb instanceof Date) return (va.getTime() - vb.getTime()) * dir;
      return String(va).localeCompare(String(vb)) * dir;
    });
  }

  function wireTableSorting() {
    tableEl.querySelectorAll('thead th[data-key]').forEach(th => {
      th.addEventListener('click', (e) => {
        const key = th.dataset.key;
        if (state.sortKey === key) {
          state.sortDir = state.sortDir === 'asc' ? 'desc' : 'asc';
        } else {
          state.sortKey = key; state.sortDir = key === 'customer' ? 'asc' : 'desc';
        }
        tableEl.querySelectorAll('thead th[data-key]').forEach(h => h.setAttribute('aria-sort', 'none'));
        th.setAttribute('aria-sort', state.sortDir === 'asc' ? 'ascending' : 'descending');
        renderTable();
      });
    });
  }

  // DRAWER
  function openDrawer(order) {
    drawer.setAttribute('aria-hidden', 'false');
    drawerBody.innerHTML = `
      <div class="field"><div class="label">Order ID</div><div class="value mono">#${order.id}</div></div>
      <div class="field"><div class="label">Customer</div><div class="value">${order.customer} <span class="text-subtle">(${order.email})</span></div></div>
      <div class="field"><div class="label">Status</div>
        <div class="value">
          <select id="edit-status" class="page-size">
            ${['Open','Pending','Completed','Cancelled'].map(s => `<option ${s===order.status?'selected':''}>${s}</option>`).join('')}
          </select>
        </div>
      </div>
      <div class="field"><div class="label">Channel</div><div class="value">${order.channel}</div></div>
      <div class="field"><div class="label">Date</div><div class="value">${formatDate(order.date)}</div></div>
      <div class="field"><div class="label">Total</div><div class="value mono">$${order.total.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</div></div>
    `;
    drawer.focus();

    const save = () => {
      const newStatus = drawer.querySelector('#edit-status').value;
      const idx = state.orders.findIndex(o => o.id === order.id);
      state.orders[idx] = { ...state.orders[idx], status: newStatus };
      filterTable();
      closeDrawer();
      showToast('Order updated', { actionLabel: 'Undo', onAction: () => { state.orders[idx] = { ...state.orders[idx], status: order.status }; filterTable(); } });
    };

    drawerSave.onclick = save;
    drawerCancel.onclick = closeDrawer;
    drawerClose.onclick = closeDrawer;
  }
  function closeDrawer() { drawer.setAttribute('aria-hidden', 'true'); }

  // COMMAND PALETTE
  const commands = [];
  function buildCommands() {
    const items = [
      { label: 'Go to Dashboard', action: () => showToast('Navigate: Dashboard') },
      { label: 'Go to Orders', action: () => showToast('Navigate: Orders') },
      { label: 'Create Order', action: () => showToast('New Order') },
      { label: 'Open Settings', action: () => showToast('Navigate: Settings') },
      { label: 'Toggle Theme', action: () => themeToggle.click() }
    ];
    commands.splice(0, commands.length, ...items);
  }

  function openCommandPalette() {
    cmdOverlay.setAttribute('aria-hidden', 'false');
    renderCommandList(commands);
    requestAnimationFrame(() => cmdInput.focus());
  }
  function closeCommandPalette() { cmdOverlay.setAttribute('aria-hidden', 'true'); cmdInput.value = ''; cmdList.innerHTML = ''; }
  function renderCommandList(list) {
    cmdList.innerHTML = list.map((c, i) => `<li role="option" data-index="${i}" aria-selected="${i===0}"><span>${c.label}</span><kbd>↵</kbd></li>`).join('');
  }

  cmdInput.addEventListener('input', () => {
    const q = cmdInput.value.trim().toLowerCase();
    const list = commands.filter(c => c.label.toLowerCase().includes(q));
    renderCommandList(list);
  });
  cmdList.addEventListener('click', (e) => {
    const li = e.target.closest('li');
    if (!li) return;
    const idx = parseInt(li.dataset.index, 10);
    const q = cmdInput.value.trim().toLowerCase();
    const list = commands.filter(c => c.label.toLowerCase().includes(q));
    list[idx]?.action?.();
    closeCommandPalette();
  });
  openCmdBtn?.addEventListener('click', openCommandPalette);
  cmdOverlay.addEventListener('click', (e) => { if (e.target === cmdOverlay) closeCommandPalette(); });

  // SIDEBAR COLLAPSE
  sidebarCollapse?.addEventListener('click', () => {
    const collapsed = sidebar.getAttribute('data-collapsed') === 'true';
    sidebar.setAttribute('data-collapsed', String(!collapsed));
  });

  // SAVE VIEW
  saveViewBtn?.addEventListener('click', () => {
    showToast('View saved', { actionLabel: 'Share', onAction: () => showToast('Link copied') });
  });

  // TOASTS
  function showToast(message, options = {}) {
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.innerHTML = `<svg aria-hidden="true"><use href="#i-info"/></svg><div>${message}</div>`;
    if (options.actionLabel) {
      const act = document.createElement('div');
      act.className = 'actions';
      const btn = document.createElement('button');
      btn.className = 'btn subtle';
      btn.textContent = options.actionLabel;
      btn.addEventListener('click', () => { options.onAction?.(); remove(); });
      act.appendChild(btn);
      toast.appendChild(act);
    }
    const remove = () => toast.remove();
    toastRegion.appendChild(toast);
    setTimeout(remove, 4000);
  }

  // HELPERS
  function initials(name) { return name.split(' ').map(n => n[0]).join('').slice(0,2).toUpperCase(); }
  function formatDate(d) { return d.toLocaleDateString(undefined, { year: 'numeric', month: 'short', day: '2-digit' }); }
  function isTypingInInput(e) { const el = e.target; return el && (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA' || el.isContentEditable); }

  function generateOrders(n, preferredIds) {
    const firstNames = ['John','Jane','Alex','Sam','Emily','Chris','Taylor','Jordan','Olivia','Liam','Noah','Emma','Ava','Mia','Ethan','Amelia','Isabella','Lucas','Mason','Sophia'];
    const lastNames = ['Smith','Johnson','Williams','Brown','Jones','Garcia','Miller','Davis','Martinez','Hernandez'];
    const statuses = ['Open','Pending','Completed','Cancelled'];
    const channels = ['Web','iOS','Android','Store','API'];
    const orders = [];
    for (let i = 0; i < n; i++) {
      const id = preferredIds?.[i] || Math.floor(100000 + Math.random() * 900000);
      const customer = `${firstNames[Math.floor(Math.random()*firstNames.length)]} ${lastNames[Math.floor(Math.random()*lastNames.length)]}`;
      const email = `${customer.toLowerCase().replace(/ /g,'.')}@example.com`;
      const status = statuses[Math.floor(Math.random()*statuses.length)];
      const channel = channels[Math.floor(Math.random()*channels.length)];
      const daysAgo = Math.floor(Math.random() * 120);
      const date = new Date(); date.setDate(date.getDate() - daysAgo);
      const total = Math.random() * 1200 + 12;
      orders.push({ id, customer, email, status, channel, date, total });
    }
    return orders;
  }
})();