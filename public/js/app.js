import {
  INGREDIENTS,
  INGREDIENT_CATEGORIES,
  STARTER_FRIDGE_BUNDLE,
} from './data/ingredients.js';
import {
  RECIPES,
  COOKING_METHODS,
  ORIGIN_FILTERS,
  MEAL_ROLE_LABELS,
} from './data/recipes.js';
import { DETAILED_GUIDES } from './data/detailedGuides.js';
import {
  loadFridge,
  saveFridge,
  loadTodayPlan,
  saveTodayPlan,
  loadCustomPrices,
  saveCustomPrices,
  loadCustomIngredients,
  saveCustomIngredients,
  loadCustomRecipes,
  saveCustomRecipes,
  loadBoughtItems,
  saveBoughtItems,
  isOnboarded,
  markOnboarded,
  exportAllLocalData,
  importAllLocalData,
} from './utils/storage.js';
import {
  formatAmount,
  formatVND,
  getDishBalanceInfo,
  getUnitPriceDisplay,
  getEffectivePricePerRef,
} from './utils/portionEngine.js';
import {
  analyzeRecipeAgainstFridge,
  aggregateTodayPlan,
  suggestRecipesFromFridge,
  suggestBalancedMealCombo,
  getDaysUntilExpiry,
} from './utils/fridgeEngine.js';

// ==================== APPLICATION STATE ====================
const state = {
  activeTab: 'recipes',
  searchQuery: '',
  originFilter: 'all',
  methodFilter: 'all',
  sortBy: 'featured',

  fridge: loadFridge(),
  fridgeCategoryFilter: 'all',
  todayPlan: loadTodayPlan(),
  todayFilter: 'all', // 'all' | 'buy' | 'have'
  boughtIds: loadBoughtItems(),

  customPrices: loadCustomPrices(),
  customIngredients: loadCustomIngredients(),
  customRecipes: loadCustomRecipes(),

  // Detail modal state
  openRecipeId: null,
  detailServings: 4,
  detailUseTodayBalance: true,
  detailIngredientFilter: 'all', // 'all' | 'buy' | 'have'
  completedSteps: {},
  completedPreps: {},
  stepTimers: {}, // { `${recipeId}:${idx}`: { remainingSec, running, finished, intervalId } }

  // PWA Install prompt
  deferredInstallPrompt: null,
  isStandalone:
    window.matchMedia('(display-mode: standalone)').matches ||
    window.navigator.standalone === true,
};

// First-visit helpful seed: pre-fill a few basic Vietnamese pantry items so the user immediately sees
// how fridge matching works, while letting them clear/edit freely.
if (!isOnboarded() && Object.keys(state.fridge).length === 0) {
  const initialFridge = {};
  for (const item of STARTER_FRIDGE_BUNDLE.slice(0, 12)) {
    initialFridge[item.id] = {
      id: item.id,
      amount: item.amount,
      updatedAt: new Date().toISOString(),
    };
  }
  state.fridge = initialFridge;
  saveFridge(state.fridge);
  markOnboarded();
}

// ==================== DERIVED CATALOGS ====================
function getAllIngredients() {
  return [...INGREDIENTS, ...state.customIngredients];
}

function getIngredientMap() {
  return Object.fromEntries(getAllIngredients().map((i) => [i.id, i]));
}

function getAllRecipes() {
  return [...state.customRecipes, ...RECIPES];
}

function getRecipeMap() {
  return Object.fromEntries(getAllRecipes().map((r) => [r.id, r]));
}

function esc(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function showToast(message, variant = 'default') {
  const region = document.getElementById('toast-region');
  const el = document.createElement('div');
  el.className = `toast ${variant === 'green' ? 'is-green' : ''}`;
  el.textContent = message;
  region.appendChild(el);
  setTimeout(() => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(8px)';
    el.style.transition = 'all 0.2s ease';
    setTimeout(() => el.remove(), 220);
  }, 2800);
}

// ==================== PWA REGISTRATION & INSTALL ====================
function initPWA() {
  if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('./sw.js', { scope: './' }).catch((err) => {
        console.warn('Service worker registration skipped:', err);
      });
    });
  }

  const installBtn = document.getElementById('btn-install-pwa');
  const installLabel = document.getElementById('btn-install-label');
  const installBanner = document.getElementById('install-banner');

  const updateInstallUI = () => {
    if (state.isStandalone) {
      installBtn.classList.add('is-installed');
      installLabel.textContent = 'Đã cài App';
      installBanner.hidden = true;
    } else {
      installBtn.classList.remove('is-installed');
      installLabel.textContent = 'Cài đặt App';
    }
  };
  updateInstallUI();

  window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    state.deferredInstallPrompt = e;
    if (!state.isStandalone && sessionStorage.getItem('bepnha_banner_dismissed') !== '1') {
      installBanner.hidden = false;
    }
  });

  window.addEventListener('appinstalled', () => {
    state.isStandalone = true;
    state.deferredInstallPrompt = null;
    updateInstallUI();
    showToast('Đã cài đặt Bếp Nhà thành công! Bạn có thể mở từ màn hình chính.', 'green');
  });

  const triggerInstall = async () => {
    if (state.isStandalone) {
      showToast('Bạn đang sử dụng Bếp Nhà ở chế độ ứng dụng cài đặt.', 'green');
      return;
    }
    if (state.deferredInstallPrompt) {
      state.deferredInstallPrompt.prompt();
      const { outcome } = await state.deferredInstallPrompt.userChoice;
      state.deferredInstallPrompt = null;
      installBanner.hidden = true;
      if (outcome === 'accepted') {
        showToast('Đang cài đặt ứng dụng Bếp Nhà vào thiết bị...', 'green');
      }
      return;
    }
    openInstallGuideModal();
  };

  installBtn.addEventListener('click', triggerInstall);
  document.getElementById('banner-install-now').addEventListener('click', triggerInstall);
  document.getElementById('banner-install-dismiss').addEventListener('click', () => {
    installBanner.hidden = true;
    sessionStorage.setItem('bepnha_banner_dismissed', '1');
  });
}

function openInstallGuideModal() {
  const content = document.getElementById('install-modal-content');
  content.innerHTML = `
    <div class="modal-pad">
      <p style="margin-top:0;color:var(--text-secondary)">
        <strong>Bếp Nhà</strong> đã sẵn sàng cài đặt như ứng dụng gốc (PWA) và lưu tủ lạnh offline ngay trên trình duyệt của bạn.
      </p>
      <div class="panel" style="margin-bottom:12px">
        <div style="font-weight:700;margin-bottom:6px">Trên Google Chrome / Edge (Máy tính)</div>
        <ol style="margin:0;padding-left:18px;font-size:13.5px;color:var(--text-secondary)">
          <li>Nhìn phía bên phải thanh địa chỉ URL, bấm biểu tượng <strong>Cài đặt ứng dụng (Install)</strong>.</li>
          <li>Hoặc bấm menu <strong>⋮</strong> → <strong>Truyền, lưu và chia sẻ</strong> → <strong>Cài đặt Bếp Nhà</strong>.</li>
        </ol>
      </div>
      <div class="panel" style="margin-bottom:12px">
        <div style="font-weight:700;margin-bottom:6px">Trên Chrome (Điện thoại Android)</div>
        <ol style="margin:0;padding-left:18px;font-size:13.5px;color:var(--text-secondary)">
          <li>Bấm biểu tượng <strong>⋮</strong> ở góc trên bên phải Chrome.</li>
          <li>Chọn <strong>Cài đặt ứng dụng (Install app)</strong> hoặc <strong>Thêm vào màn hình chính</strong>.</li>
        </ol>
      </div>
      <div class="panel" style="margin-bottom:0">
        <div style="font-weight:700;margin-bottom:6px">Trên Safari (iPhone / iPad)</div>
        <ol style="margin:0;padding-left:18px;font-size:13.5px;color:var(--text-secondary)">
          <li>Bấm nút <strong>Chia sẻ (Share)</strong> ở thanh dưới cùng.</li>
          <li>Chọn <strong>Thêm vào Màn hình chính (Add to Home Screen)</strong>.</li>
        </ol>
      </div>
    </div>
  `;
  openModal('install-modal');
}

// ==================== NAVIGATION & MODALS ====================
function switchTab(tabId) {
  state.activeTab = tabId;
  document.querySelectorAll('.tab-view').forEach((el) => {
    const active = el.id === `view-${tabId}`;
    el.hidden = !active;
    el.classList.toggle('is-active', active);
  });

  document.querySelectorAll('[data-tab]').forEach((btn) => {
    btn.classList.toggle('is-active', btn.dataset.tab === tabId);
  });

  if (window.location.hash !== `#${tabId}`) {
    history.replaceState(null, '', `#${tabId}`);
  }

  renderActiveView();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function openModal(id) {
  const el = document.getElementById(id);
  if (!el) return;
  el.hidden = false;
  document.body.style.overflow = 'hidden';
}

function closeModal(id) {
  const el = document.getElementById(id);
  if (!el) return;
  el.hidden = true;
  if (id === 'recipe-modal') {
    state.openRecipeId = null;
  }
  const anyOpen = [...document.querySelectorAll('.modal-backdrop')].some((m) => !m.hidden);
  if (!anyOpen) {
    document.body.style.overflow = '';
  }
}

// ==================== STATE MUTATIONS ====================
function updateGlobalPeople(delta) {
  const next = Math.max(1, Math.min(20, (state.todayPlan.defaultPeople || 4) + delta));
  state.todayPlan.defaultPeople = next;
  // Đồng bộ khẩu phần các món đang có trong thực đơn hôm nay theo số người mặc định mới
  state.todayPlan.items = state.todayPlan.items.map((item) => ({
    ...item,
    servings: next,
  }));
  saveTodayPlan(state.todayPlan);
  if (state.openRecipeId) {
    state.detailServings = next;
  }
  updateHeaderBadges();
  renderActiveView();
  if (state.openRecipeId) renderRecipeDetailModal();
}

function toggleDishInTodayPlan(recipeId, customServings) {
  const existingIdx = state.todayPlan.items.findIndex((i) => i.recipeId === recipeId);
  const recipe = getRecipeMap()[recipeId];
  if (!recipe) return;

  if (existingIdx >= 0) {
    state.todayPlan.items.splice(existingIdx, 1);
    saveTodayPlan(state.todayPlan);
    showToast(`Đã bỏ "${recipe.name}" khỏi Thực đơn hôm nay.`);
  } else {
    state.todayPlan.items.push({
      recipeId,
      servings: customServings || state.todayPlan.defaultPeople || 4,
    });
    saveTodayPlan(state.todayPlan);
    const count = state.todayPlan.items.length;
    const bal = getDishBalanceInfo(count, state.todayPlan.autoBalance, recipe.mealRole);
    showToast(
      `Đã thêm "${recipe.name}" (${count} món hôm nay · tự cân đối ${bal.percent}%).`,
      'green'
    );
  }
  updateHeaderBadges();
  renderActiveView();
  if (state.openRecipeId) renderRecipeDetailModal();
}

function setDishServingsInTodayPlan(recipeId, delta) {
  const item = state.todayPlan.items.find((i) => i.recipeId === recipeId);
  if (!item) return;
  item.servings = Math.max(1, Math.min(20, (item.servings || 2) + delta));
  saveTodayPlan(state.todayPlan);
  renderTodayView();
}

function addOrUpdateFridgeItem(ingredientId, addAmount, expiresAt = null, replaceMode = false) {
  const ing = getIngredientMap()[ingredientId];
  if (!ing) return;
  const qty = Number(addAmount);
  if (!Number.isFinite(qty) || qty <= 0) return;

  const existing = state.fridge[ingredientId];
  const nextAmount = replaceMode ? qty : (existing ? Number(existing.amount) || 0 : 0) + qty;

  state.fridge[ingredientId] = {
    id: ingredientId,
    amount: Math.round(nextAmount * 10) / 10,
    expiresAt: expiresAt !== null ? expiresAt : existing?.expiresAt || '',
    updatedAt: new Date().toISOString(),
  };
  saveFridge(state.fridge);
  updateHeaderBadges();
}

function adjustFridgeItem(ingredientId, delta) {
  const existing = state.fridge[ingredientId];
  if (!existing) return;
  const next = Math.round(((Number(existing.amount) || 0) + delta) * 10) / 10;
  if (next <= 0) {
    delete state.fridge[ingredientId];
  } else {
    existing.amount = next;
    existing.updatedAt = new Date().toISOString();
  }
  saveFridge(state.fridge);
  updateHeaderBadges();
  renderActiveView();
}

function removeFridgeItem(ingredientId) {
  delete state.fridge[ingredientId];
  saveFridge(state.fridge);
  updateHeaderBadges();
  renderActiveView();
}

function deductIngredientsFromFridge(items) {
  let deductedCount = 0;
  for (const it of items) {
    const entry = state.fridge[it.id];
    if (!entry) continue;
    const remaining = Math.round(((Number(entry.amount) || 0) - it.requiredAmount) * 10) / 10;
    if (remaining <= 0) {
      delete state.fridge[it.id];
    } else {
      entry.amount = remaining;
      entry.updatedAt = new Date().toISOString();
    }
    deductedCount += 1;
  }
  saveFridge(state.fridge);
  updateHeaderBadges();
  renderActiveView();
  if (state.openRecipeId) renderRecipeDetailModal();
  return deductedCount;
}

// ==================== HEADER & BADGES ====================
function updateHeaderBadges() {
  const todayCount = state.todayPlan.items.length;
  const fridgeCount = Object.keys(state.fridge).length;

  document.getElementById('global-people-val').textContent = `${state.todayPlan.defaultPeople} người`;

  const dToday = document.getElementById('badge-desktop-today');
  const mToday = document.getElementById('badge-mobile-today');
  dToday.textContent = todayCount;
  mToday.textContent = todayCount;
  dToday.hidden = todayCount === 0;
  mToday.hidden = todayCount === 0;

  document.getElementById('badge-desktop-fridge').textContent = fridgeCount;
  document.getElementById('badge-mobile-fridge').textContent = fridgeCount;
}

function renderActiveView() {
  if (state.activeTab === 'recipes') renderRecipesView();
  else if (state.activeTab === 'today') renderTodayView();
  else if (state.activeTab === 'suggest') renderSuggestView();
  else if (state.activeTab === 'fridge') renderFridgeView();
}

// ==================== TAB 1: KHÁM PHÁ MÓN ĂN ====================
function renderRecipesView() {
  const allRecipes = getAllRecipes();
  const ingMap = getIngredientMap();
  const dishCount = Math.max(1, state.todayPlan.items.length);
  const defaultPeople = state.todayPlan.defaultPeople || 4;

  // Hero stats
  const vnCount = allRecipes.filter((r) => r.origin === 'vietnam').length;
  const worldCount = allRecipes.filter((r) => r.origin === 'world').length;
  const fridgeCount = Object.keys(state.fridge).length;
  const heroStats = document.getElementById('hero-stats');
  heroStats.innerHTML = `
    <div class="hero-stat">
      <span class="hero-stat-num">${vnCount} món Việt</span>
      <span class="hero-stat-label">Đủ 3 miền Bắc · Trung · Nam</span>
    </div>
    <div class="hero-stat">
      <span class="hero-stat-num">${worldCount} món Thế giới</span>
      <span class="hero-stat-label">Nhật, Hàn, Thái, Hoa, Ý, Pháp</span>
    </div>
    <div class="hero-stat">
      <span class="hero-stat-num">${fridgeCount} nguyên liệu</span>
      <span class="hero-stat-label">Đang có trong tủ lạnh local</span>
    </div>
  `;

  // Origin pills
  const originEl = document.getElementById('origin-filter-pills');
  originEl.innerHTML = ORIGIN_FILTERS.map(
    (f) => `
      <button type="button" class="filter-pill ${state.originFilter === f.id ? 'is-active' : ''}" data-origin="${f.id}">
        ${esc(f.label)}
      </button>
    `
  ).join('');

  // Method pills
  const methodEl = document.getElementById('method-filter-pills');
  methodEl.innerHTML = COOKING_METHODS.map(
    (m) => `
      <button type="button" class="filter-pill ${state.methodFilter === m.id ? 'is-active' : ''}" data-method="${m.id}">
        ${esc(m.label)}
      </button>
    `
  ).join('');

  // Filter recipes
  const q = state.searchQuery.trim().toLowerCase();
  const filtered = allRecipes.filter((r) => {
    if (state.originFilter === 'vietnam' && r.origin !== 'vietnam') return false;
    if (state.originFilter === 'world' && r.origin !== 'world') return false;
    if (['bac', 'trung', 'nam', 'asia', 'western'].includes(state.originFilter) && r.subOrigin !== state.originFilter) {
      return false;
    }
    if (state.methodFilter !== 'all' && r.method !== state.methodFilter) return false;
    if (q) {
      const ingNames = r.ingredients
        .map((i) => ingMap[i.id]?.name || '')
        .join(' ')
        .toLowerCase();
      const hay = `${r.name} ${r.subtitle} ${r.region} ${ingNames}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });

  // Analyze each recipe for current people & today dish count
  const analyzed = filtered.map((recipe) => {
    const inToday = state.todayPlan.items.find((it) => it.recipeId === recipe.id);
    const servings = inToday ? inToday.servings : defaultPeople;
    const effectiveDishCount = inToday ? state.todayPlan.items.length : Math.max(1, state.todayPlan.items.length);
    return {
      inToday: Boolean(inToday),
      ...analyzeRecipeAgainstFridge({
        recipe,
        servings,
        dishCount: effectiveDishCount,
        autoBalance: state.todayPlan.autoBalance,
        fridge: state.fridge,
        ingredientMap: ingMap,
        customPrices: state.customPrices,
      }),
    };
  });

  // Sort
  if (state.sortBy === 'fridge_match') {
    analyzed.sort((a, b) => b.mainMatchPercent - a.mainMatchPercent || a.buyCost - b.buyCost);
  } else if (state.sortBy === 'lowest_buy_cost') {
    analyzed.sort((a, b) => a.buyCost - b.buyCost);
  } else if (state.sortBy === 'quickest') {
    analyzed.sort((a, b) => a.recipe.prepTime + a.recipe.cookTime - (b.recipe.prepTime + b.recipe.cookTime));
  } else if (state.sortBy === 'lowest_total_cost') {
    analyzed.sort((a, b) => a.totalCost - b.totalCost);
  }

  // Results meta
  const metaEl = document.getElementById('recipes-results-meta');
  const balanceNote =
    state.todayPlan.items.length >= 2 && state.todayPlan.autoBalance
      ? `Đang áp dụng tự cân đối cho <strong>${state.todayPlan.items.length} món hôm nay</strong>`
      : `Tính chi phí cho <strong>${defaultPeople} người ăn</strong>`;
  metaEl.innerHTML = `
    <span>Hiển thị <strong>${analyzed.length}</strong> / ${allRecipes.length} công thức</span>
    <span>${balanceNote}</span>
  `;

  // Recipe grid
  const gridEl = document.getElementById('recipe-grid');
  if (analyzed.length === 0) {
    gridEl.innerHTML = `
      <div class="empty-state" style="grid-column:1 / -1">
        <h3>Không tìm thấy món ăn phù hợp</h3>
        <p>Thử xóa bộ lọc hoặc tìm theo tên nguyên liệu khác, hoặc tự thêm công thức yêu thích của bạn.</p>
        <button type="button" class="btn btn-primary" id="btn-reset-recipe-filters">Xem lại tất cả món</button>
      </div>
    `;
    document.getElementById('btn-reset-recipe-filters')?.addEventListener('click', () => {
      state.searchQuery = '';
      state.originFilter = 'all';
      state.methodFilter = 'all';
      document.getElementById('recipe-search-input').value = '';
      document.getElementById('recipe-search-clear').hidden = true;
      renderRecipesView();
    });
    return;
  }

  gridEl.innerHTML = analyzed
    .map((a) => {
      const r = a.recipe;
      const matchClass = a.mainMatchPercent >= 75 ? 'is-high' : a.mainMatchPercent >= 40 ? 'is-mid' : 'is-low';
      const matchText = a.canCookNow
        ? 'Đủ 100% tủ lạnh'
        : `Tủ lạnh có ${a.haveItems.length}/${a.items.length}`;
      const totalMinutes = (r.prepTime || 0) + (r.cookTime || 0);

      return `
        <article class="recipe-card">
          <div class="recipe-card-media" data-open-recipe="${esc(r.id)}">
            <img src="${esc(r.image)}" alt="${esc(r.name)}" loading="lazy" />
            <span class="recipe-origin-tag">${esc(r.region)}</span>
            <span class="recipe-match-tag ${matchClass}">${matchText}</span>
          </div>
          <div class="recipe-card-body">
            <div class="recipe-meta-line">
              <span>${totalMinutes} phút</span>
              <span>·</span>
              <span>${esc(r.difficulty)}</span>
              <span>·</span>
              <span>${esc(MEAL_ROLE_LABELS[r.mealRole] || 'Món ngon')}</span>
            </div>
            <h3 class="recipe-card-title" data-open-recipe="${esc(r.id)}">${esc(r.name)}</h3>
            <p class="recipe-card-sub">${esc(r.subtitle)}</p>

            <div class="recipe-cost-strip">
              <div class="cost-col">
                <span class="cost-label">Tổng món (${a.servings} người)</span>
                <span class="cost-val">${formatVND(a.totalCost)}</span>
              </div>
              <div class="cost-col" style="text-align:right">
                <span class="cost-label">${a.buyItems.length === 0 ? 'Không cần đi chợ' : `Cần mua (${a.buyItems.length} món)`}</span>
                <span class="cost-val ${a.buyItems.length === 0 ? 'is-free' : 'is-buy'}">
                  ${a.buyItems.length === 0 ? '0đ · Nấu ngay' : formatVND(a.buyCost)}
                </span>
              </div>
            </div>

            <div class="recipe-card-actions">
              <button type="button" class="btn btn-secondary btn-sm" data-open-recipe="${esc(r.id)}">
                Xem cách nấu &amp; giá
              </button>
              <button
                type="button"
                class="btn ${a.inToday ? 'btn-green' : 'btn-primary'} btn-sm"
                data-toggle-today="${esc(r.id)}"
              >
                ${a.inToday ? '✓ Đã chọn hôm nay' : '+ Nấu hôm nay'}
              </button>
            </div>
          </div>
        </article>
      `;
    })
    .join('');
}

// ==================== RECIPE DETAIL MODAL ====================
function openRecipeDetail(recipeId) {
  const recipe = getRecipeMap()[recipeId];
  if (!recipe) return;
  state.openRecipeId = recipeId;
  const inToday = state.todayPlan.items.find((i) => i.recipeId === recipeId);
  state.detailServings = inToday ? inToday.servings : state.todayPlan.defaultPeople || 4;
  state.detailUseTodayBalance = state.todayPlan.autoBalance;
  state.detailIngredientFilter = 'all';
  renderRecipeDetailModal();
  openModal('recipe-modal');
}

function renderRecipeDetailModal() {
  const recipe = getRecipeMap()[state.openRecipeId];
  if (!recipe) return;

  const ingMap = getIngredientMap();
  const inToday = state.todayPlan.items.find((i) => i.recipeId === recipe.id);
  const simulatedDishCount = inToday
    ? state.todayPlan.items.length
    : Math.max(1, state.todayPlan.items.length);

  const analysis = analyzeRecipeAgainstFridge({
    recipe,
    servings: state.detailServings,
    dishCount: state.detailUseTodayBalance ? simulatedDishCount : 1,
    autoBalance: state.detailUseTodayBalance,
    fridge: state.fridge,
    ingredientMap: ingMap,
    customPrices: state.customPrices,
  });

  const filteredItems = analysis.items.filter((it) => {
    if (state.detailIngredientFilter === 'buy') return it.status !== 'have';
    if (state.detailIngredientFilter === 'have') return it.status === 'have';
    return true;
  });

  const doneSet = state.completedSteps[recipe.id] || {};
  const content = document.getElementById('recipe-modal-content');

  content.innerHTML = `
    <div class="detail-hero">
      <img src="${esc(recipe.image)}" alt="${esc(recipe.name)}" />
      <div class="detail-hero-overlay">
        <div class="detail-badges">
          <span class="detail-badge">${esc(recipe.region)}</span>
          <span class="detail-badge">${esc(MEAL_ROLE_LABELS[recipe.mealRole] || 'Món ngon')}</span>
          <span class="detail-badge">Chuẩn bị ${recipe.prepTime}p · Nấu ${recipe.cookTime}p</span>
          <span class="detail-badge">${esc(recipe.difficulty)}</span>
        </div>
        <h2 class="detail-title" id="recipe-modal-title">${esc(recipe.name)}</h2>
        <p class="detail-subtitle">${esc(recipe.subtitle)}</p>
      </div>
    </div>

    <div class="detail-content">
      <p style="margin-top:0;color:var(--text-secondary)">${esc(recipe.summary)}</p>

      <!-- Interactive Portion & Multi-dish Balance Box -->
      <div class="detail-portion-box">
        <div>
          <div style="font-weight:700;margin-bottom:4px">Điều chỉnh định lượng theo số người ăn món này</div>
          <div style="font-size:12.5px;color:var(--text-secondary)">
            ${
              simulatedDishCount >= 2 && state.detailUseTodayBalance
                ? `Hôm nay có <strong>${simulatedDishCount} món</strong> → Tự cân đối còn <strong>${analysis.balance.percent}%</strong> định lượng mỗi món để ăn vừa đủ, không dư thừa.`
                : `Đang tính 100% khẩu phần tiêu chuẩn cho <strong>${analysis.servings} người</strong> (công thức gốc: ${recipe.baseServings} người).`
            }
          </div>
        </div>
        <div style="display:flex;align-items:center;gap:14px;flex-wrap:wrap">
          <div class="inline-stepper">
            <button type="button" class="stepper-btn" id="detail-servings-dec" aria-label="Giảm người">−</button>
            <span style="min-width:68px;text-align:center">${analysis.servings} người</span>
            <button type="button" class="stepper-btn" id="detail-servings-inc" aria-label="Tăng người">+</button>
          </div>
          ${
            simulatedDishCount >= 2
              ? `
            <label class="toggle-switch" style="font-size:12.5px">
              <input type="checkbox" id="detail-balance-toggle" ${state.detailUseTodayBalance ? 'checked' : ''} />
              <span>Cân đối ${simulatedDishCount} món (${analysis.balance.percent}%)</span>
            </label>
          `
              : ''
          }
        </div>
      </div>

      <!-- Cost Summary Cards -->
      <div class="detail-cost-cards">
        <div class="summary-card">
          <div class="summary-card-label">Tổng chi phí toàn món</div>
          <div class="summary-card-value">${formatVND(analysis.totalCost)}</div>
          <div class="summary-card-hint">~${formatVND(Math.round(analysis.totalCost / analysis.servings))} / người</div>
        </div>
        <div class="summary-card">
          <div class="summary-card-label">Đã có sẵn trong tủ lạnh</div>
          <div class="summary-card-value is-green">${formatVND(analysis.savedCost)}</div>
          <div class="summary-card-hint">${analysis.haveItems.length} món đủ · ${analysis.partialItems.length} món có 1 phần</div>
        </div>
        <div class="summary-card">
          <div class="summary-card-label">Cần đi chợ mua thêm</div>
          <div class="summary-card-value ${analysis.buyCost > 0 ? 'is-primary' : 'is-green'}">${formatVND(analysis.buyCost)}</div>
          <div class="summary-card-hint">${analysis.buyItems.length === 0 ? 'Đủ nguyên liệu nấu ngay!' : `${analysis.buyItems.length} vật phẩm cần mua`}</div>
        </div>
      </div>

      <!-- Ingredient Breakdown & Filter -->
      <div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:10px">
        <h3 class="detail-section-title" style="margin:0">Vật phẩm cần nấu &amp; đối chiếu Tủ lạnh</h3>
        <div class="seg-tabs" style="margin:0">
          <button type="button" class="seg-tab ${state.detailIngredientFilter === 'all' ? 'is-active' : ''}" data-detail-filter="all">
            Tất cả (${analysis.items.length})
          </button>
          <button type="button" class="seg-tab ${state.detailIngredientFilter === 'buy' ? 'is-active' : ''}" data-detail-filter="buy">
            Cần mua (${analysis.buyItems.length})
          </button>
          <button type="button" class="seg-tab ${state.detailIngredientFilter === 'have' ? 'is-active' : ''}" data-detail-filter="have">
            Có sẵn trong tủ (${analysis.haveItems.length})
          </button>
        </div>
      </div>

      <div class="ing-list" style="margin-top:12px">
        ${
          filteredItems.length === 0
            ? `<div class="panel" style="text-align:center;color:var(--text-secondary);margin:0">
                ${
                  state.detailIngredientFilter === 'buy'
                    ? 'Tuyệt vời! Tất cả nguyên liệu của món này đều đã có đủ trong tủ lạnh local.'
                    : 'Chưa có nguyên liệu nào của món này trong tủ lạnh local.'
                }
              </div>`
            : filteredItems
                .map((it) => {
                  const statusLabel =
                    it.status === 'have'
                      ? `Có sẵn ${formatAmount(it.inFridgeAmount, it.unit)}`
                      : it.status === 'partial'
                      ? `Tủ có ${formatAmount(it.availableAmount, it.unit)} · Cần mua thêm ${formatAmount(it.missingAmount, it.unit)}`
                      : `Cần mua ${formatAmount(it.missingAmount, it.unit)}`;
                  return `
                    <div class="ing-row is-${it.status}">
                      <span class="ing-dot is-${it.status}"></span>
                      <div class="ing-main">
                        <div class="ing-name-line">
                          <span class="ing-name">${esc(it.name)}</span>
                          <span class="ing-qty-pill">Cần ${formatAmount(it.requiredAmount, it.unit)}</span>
                          ${it.note ? `<span style="font-size:12px;color:var(--text-muted)">(${esc(it.note)})</span>` : ''}
                        </div>
                        <div class="ing-sub">
                          <span class="status-chip is-${it.status}">${statusLabel}</span>
                          <span>Đơn giá: <strong>${esc(it.unitPriceLabel)}</strong></span>
                        </div>
                      </div>
                      <div class="ing-price-col">
                        <span class="ing-cost ${it.status === 'have' ? 'is-have' : 'is-buy'}">
                          ${it.status === 'have' ? `0đ mua (${formatVND(it.totalCost)})` : `Mua ${formatVND(it.buyCost)}`}
                        </span>
                        ${
                          it.status !== 'have'
                            ? `<button type="button" class="btn btn-ghost btn-xs" data-quick-stock="${esc(it.id)}" data-quick-qty="${it.missingAmount}">
                                + Đã có trong tủ
                              </button>`
                            : `<span class="ing-unit-price">Tiết kiệm ${formatVND(it.savedCost)}</span>`
                        }
                      </div>
                    </div>
                  `;
                })
                .join('')
        }
      </div>

      ${
        recipe.tips
          ? `<div class="tip-box"><strong>Bí quyết đầu bếp:</strong> ${esc(recipe.tips)}</div>`
          : ''
      }

      ${(() => {
        const guide = DETAILED_GUIDES[recipe.id];
        const prepList = guide?.prepChecklist || [];
        const prepDoneSet = state.completedPreps[recipe.id] || {};
        const prepDoneCount = prepList.filter((_, i) => prepDoneSet[i]).length;
        const richSteps = guide?.steps || recipe.steps;
        const doneStepCount = richSteps.filter((_, i) => doneSet[i]).length;

        const prepHtml = prepList.length
          ? `
            <div class="prep-box">
              <div class="prep-box-title">
                <span>Bước 0 · Chuẩn bị &amp; Sơ chế trước khi bật bếp</span>
                <span style="font-size:12px;color:var(--green);font-weight:700">${prepDoneCount}/${prepList.length} xong</span>
              </div>
              <div class="prep-list">
                ${prepList
                  .map((text, idx) => {
                    const isPrepDone = Boolean(prepDoneSet[idx]);
                    return `
                      <label class="prep-item ${isPrepDone ? 'is-done' : ''}">
                        <input type="checkbox" class="prep-check" data-toggle-prep="${idx}" ${isPrepDone ? 'checked' : ''} />
                        <span>${esc(text)}</span>
                      </label>
                    `;
                  })
                  .join('')}
              </div>
            </div>
          `
          : '';

        const stepsHtml = richSteps
          .map((st, idx) => {
            const isDone = Boolean(doneSet[idx]);
            const timerKey = `${recipe.id}:${idx}`;
            const tObj = state.stepTimers[timerKey];
            const durMin = Number(st.durationMin) || 0;
            let timerLabel = durMin > 0 ? `▶ Hẹn ${durMin}p` : '';
            let timerClass = '';
            if (tObj) {
              const mm = String(Math.floor(tObj.remainingSec / 60)).padStart(2, '0');
              const ss = String(tObj.remainingSec % 60).padStart(2, '0');
              if (tObj.finished) {
                timerLabel = '✓ Hết giờ · Đặt lại';
                timerClass = 'is-finished';
              } else if (tObj.running) {
                timerLabel = `⏸ ${mm}:${ss}`;
                timerClass = 'is-running';
              } else {
                timerLabel = `▶ ${mm}:${ss}`;
              }
            }

            const actionsHtml = Array.isArray(st.actions)
              ? `<ol class="step-actions-list">${st.actions.map((a) => `<li>${esc(a)}</li>`).join('')}</ol>`
              : `<div class="step-detail">${esc(st.detail || '')}</div>`;

            const hasCallouts = st.visualCue || st.caution;

            return `
              <div class="step-card ${isDone ? 'is-done' : ''}">
                <button
                  type="button"
                  class="step-num-btn"
                  data-toggle-step="${idx}"
                  title="Đánh dấu hoàn thành bước ${idx + 1}"
                  aria-label="Đánh dấu bước ${idx + 1}"
                >${isDone ? '✓' : idx + 1}</button>
                <div class="step-body">
                  <div class="step-top-row">
                    <div>
                      <div class="step-meta-row">
                        ${st.phase ? `<span class="step-badge step-badge-phase">${esc(st.phase)}</span>` : ''}
                        ${st.heat ? `<span class="step-badge step-badge-heat">Mức nhiệt: ${esc(st.heat)}</span>` : ''}
                        ${durMin > 0 ? `<span class="step-badge step-badge-time">Khoảng ${durMin} phút</span>` : ''}
                      </div>
                      <div class="step-title" data-toggle-step="${idx}">${esc(st.title)}</div>
                    </div>
                    ${
                      durMin > 0
                        ? `<button type="button" class="timer-btn ${timerClass}" data-step-timer="${idx}" data-timer-min="${durMin}">${timerLabel}</button>`
                        : ''
                    }
                  </div>
                  ${actionsHtml}
                  ${
                    hasCallouts
                      ? `
                    <div class="step-callouts">
                      ${st.visualCue ? `<div class="step-cue"><strong>✓ Dấu hiệu đạt chuẩn:</strong> ${esc(st.visualCue)}</div>` : ''}
                      ${st.caution ? `<div class="step-caution"><strong>⚠ Lưu ý tránh lỗi:</strong> ${esc(st.caution)}</div>` : ''}
                    </div>
                  `
                      : ''
                  }
                </div>
              </div>
            `;
          })
          .join('');

        const servingHtml = guide?.servingGuide
          ? `<div class="serving-guide-box"><strong>Thành phẩm &amp; Cách thưởng thức ngon nhất:</strong> ${esc(guide.servingGuide)}</div>`
          : '';

        return `
          ${prepHtml}
          <div class="steps-header-row">
            <h3 class="detail-section-title" style="margin:0">Hướng dẫn chế biến cầm tay chỉ việc</h3>
            <span class="steps-progress-pill">Đã hoàn thành ${doneStepCount} / ${richSteps.length} bước</span>
          </div>
          <div class="steps-list">${stepsHtml}</div>
          ${servingHtml}
        `;
      })()}
    </div>

    <div class="detail-footer-bar">
      <div style="font-size:13px;color:var(--text-secondary)">
        ${
          analysis.buyItems.length > 0
            ? `Cần mua thêm <strong>${analysis.buyItems.length}</strong> vật phẩm · <strong>${formatVND(analysis.buyCost)}</strong>`
            : `<strong style="color:var(--green)">Đã có đủ nguyên liệu trong tủ lạnh!</strong>`
        }
      </div>
      <div style="display:flex;gap:8px;flex-wrap:wrap">
        <button type="button" class="btn btn-secondary btn-sm" id="detail-mark-cooked">
          Đã nấu xong (Trừ tủ lạnh)
        </button>
        <button type="button" class="btn ${inToday ? 'btn-green' : 'btn-primary'} btn-sm" id="detail-toggle-today">
          ${inToday ? '✓ Đang có trong Thực đơn hôm nay' : '+ Thêm vào Thực đơn hôm nay'}
        </button>
      </div>
    </div>
  `;

  // Bind detail modal controls
  document.getElementById('detail-servings-dec')?.addEventListener('click', () => {
    state.detailServings = Math.max(1, state.detailServings - 1);
    const planItem = state.todayPlan.items.find((i) => i.recipeId === recipe.id);
    if (planItem) {
      planItem.servings = state.detailServings;
      saveTodayPlan(state.todayPlan);
    }
    renderRecipeDetailModal();
    renderActiveView();
  });

  document.getElementById('detail-servings-inc')?.addEventListener('click', () => {
    state.detailServings = Math.min(20, state.detailServings + 1);
    const planItem = state.todayPlan.items.find((i) => i.recipeId === recipe.id);
    if (planItem) {
      planItem.servings = state.detailServings;
      saveTodayPlan(state.todayPlan);
    }
    renderRecipeDetailModal();
    renderActiveView();
  });

  document.getElementById('detail-balance-toggle')?.addEventListener('change', (e) => {
    state.detailUseTodayBalance = e.target.checked;
    renderRecipeDetailModal();
  });

  content.querySelectorAll('[data-detail-filter]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.detailIngredientFilter = btn.dataset.detailFilter;
      renderRecipeDetailModal();
    });
  });

  content.querySelectorAll('[data-quick-stock]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.dataset.quickStock;
      const qty = Number(btn.dataset.quickQty) || 100;
      addOrUpdateFridgeItem(id, qty);
      showToast(`Đã thêm ${ingMap[id]?.name} vào tủ lạnh local!`, 'green');
      renderRecipeDetailModal();
      renderActiveView();
    });
  });

  content.querySelectorAll('[data-toggle-prep]').forEach((chk) => {
    chk.addEventListener('change', () => {
      const idx = Number(chk.dataset.togglePrep);
      if (!state.completedPreps[recipe.id]) state.completedPreps[recipe.id] = {};
      state.completedPreps[recipe.id][idx] = chk.checked;
      renderRecipeDetailModal();
    });
  });

  content.querySelectorAll('[data-toggle-step]').forEach((el) => {
    el.addEventListener('click', () => {
      const idx = Number(el.dataset.toggleStep);
      if (!state.completedSteps[recipe.id]) state.completedSteps[recipe.id] = {};
      state.completedSteps[recipe.id][idx] = !state.completedSteps[recipe.id][idx];
      renderRecipeDetailModal();
    });
  });

  content.querySelectorAll('[data-step-timer]').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const idx = Number(btn.dataset.stepTimer);
      const mins = Number(btn.dataset.timerMin) || 5;
      toggleStepTimer(recipe.id, idx, mins, recipe.name);
    });
  });

  document.getElementById('detail-toggle-today')?.addEventListener('click', () => {
    toggleDishInTodayPlan(recipe.id, state.detailServings);
  });

  document.getElementById('detail-mark-cooked')?.addEventListener('click', () => {
    const deducted = deductIngredientsFromFridge(analysis.items);
    showToast(
      deducted > 0
        ? `Đã trừ ${deducted} nguyên liệu của món "${recipe.name}" khỏi tủ lạnh local!`
        : 'Các nguyên liệu của món này chưa có trong tủ lạnh để trừ.',
      'green'
    );
  });
}

function playKitchenChime() {
  try {
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (!Ctx) return;
    const ctx = new Ctx();
    [0, 0.22, 0.44].forEach((offset, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.value = i === 2 ? 1046.5 : 880;
      gain.gain.setValueAtTime(0.12, ctx.currentTime + offset);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + offset + 0.35);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(ctx.currentTime + offset);
      osc.stop(ctx.currentTime + offset + 0.36);
    });
  } catch {
    // Audio playback optional if blocked
  }
}

function toggleStepTimer(recipeId, stepIdx, durationMin, recipeName) {
  const key = `${recipeId}:${stepIdx}`;
  const existing = state.stepTimers[key];

  if (existing && existing.running) {
    clearInterval(existing.intervalId);
    existing.running = false;
    existing.intervalId = null;
    updateStepTimerButtonUI(recipeId, stepIdx);
    return;
  }

  if (existing && existing.finished) {
    delete state.stepTimers[key];
    updateStepTimerButtonUI(recipeId, stepIdx, durationMin);
    return;
  }

  const timerObj = existing || {
    remainingSec: Math.round(durationMin * 60),
    running: false,
    finished: false,
    intervalId: null,
  };

  timerObj.running = true;
  timerObj.finished = false;
  timerObj.intervalId = setInterval(() => {
    timerObj.remainingSec -= 1;
    if (timerObj.remainingSec <= 0) {
      timerObj.remainingSec = 0;
      timerObj.running = false;
      timerObj.finished = true;
      clearInterval(timerObj.intervalId);
      timerObj.intervalId = null;
      playKitchenChime();
      showToast(`Hết giờ Bước ${stepIdx + 1} (${recipeName})!`, 'green');
    }
    updateStepTimerButtonUI(recipeId, stepIdx, durationMin);
  }, 1000);

  state.stepTimers[key] = timerObj;
  updateStepTimerButtonUI(recipeId, stepIdx, durationMin);
}

function updateStepTimerButtonUI(recipeId, stepIdx, defaultMin = 5) {
  if (state.openRecipeId !== recipeId) return;
  const btn = document.querySelector(`#recipe-modal-content [data-step-timer="${stepIdx}"]`);
  if (!btn) return;
  const key = `${recipeId}:${stepIdx}`;
  const tObj = state.stepTimers[key];
  btn.classList.remove('is-running', 'is-finished');
  if (!tObj) {
    btn.textContent = `▶ Hẹn ${defaultMin}p`;
    return;
  }
  const mm = String(Math.floor(tObj.remainingSec / 60)).padStart(2, '0');
  const ss = String(tObj.remainingSec % 60).padStart(2, '0');
  if (tObj.finished) {
    btn.classList.add('is-finished');
    btn.textContent = '✓ Hết giờ · Đặt lại';
  } else if (tObj.running) {
    btn.classList.add('is-running');
    btn.textContent = `⏸ ${mm}:${ss}`;
  } else {
    btn.textContent = `▶ ${mm}:${ss}`;
  }
}

// ==================== TAB 2: THỰC ĐƠN HÔM NAY & ĐI CHỢ ====================
function renderTodayView() {
  const container = document.getElementById('today-plan-container');
  const recipeMap = getRecipeMap();
  const ingMap = getIngredientMap();

  const agg = aggregateTodayPlan({
    todayPlan: state.todayPlan,
    recipeMap,
    fridge: state.fridge,
    ingredientMap: ingMap,
    customPrices: state.customPrices,
  });

  if (agg.dishCount === 0) {
    container.innerHTML = `
      <div class="empty-state">
        <h3>Chưa có món nào trong Thực đơn hôm nay</h3>
        <p>
          Chọn các món bạn dự định nấu hôm nay (ví dụ: 1 món kho + 1 món canh + 1 món rau). Hệ thống sẽ tự cộng dồn nguyên liệu, cân đối định lượng vừa đủ theo số người &amp; số món, rồi lọc sẵn đồ cần mua.
        </p>
        <div style="display:flex;justify-content:center;gap:10px;flex-wrap:wrap">
          <button type="button" class="btn btn-primary" id="today-empty-combo">Tự gợi ý mâm cơm 3 món từ tủ lạnh</button>
          <button type="button" class="btn btn-secondary" id="today-empty-browse">Chọn món từ kho công thức</button>
        </div>
      </div>
    `;
    document.getElementById('today-empty-combo')?.addEventListener('click', applySuggestedComboToToday);
    document.getElementById('today-empty-browse')?.addEventListener('click', () => switchTab('recipes'));
    return;
  }

  const filteredShopping = agg.allItems.filter((it) => {
    if (state.todayFilter === 'buy') return it.status !== 'have';
    if (state.todayFilter === 'have') return it.status === 'have';
    return true;
  });

  const checkedBuyItems = agg.buyItems.filter((it) => state.boughtIds.includes(it.id));

  container.innerHTML = `
    <!-- Smart Portion Balance Control Panel -->
    <div class="panel panel-warm">
      <div class="balance-bar">
        <div class="balance-explain">
          <span class="balance-badge">${esc(agg.balanceSummary.label)}</span>
          <div style="font-size:13.5px;color:var(--text-secondary)">
            Khi nấu <strong>${agg.dishCount} món</strong> trong hôm nay, định lượng mỗi món sẽ tự động điều chỉnh phù hợp để mâm cơm vừa vặn, không nấu dư thừa. Bạn vẫn có thể tăng/giảm riêng số người ăn từng món bên dưới.
          </div>
        </div>
        <label class="toggle-switch">
          <input type="checkbox" id="today-autobalance-toggle" ${state.todayPlan.autoBalance ? 'checked' : ''} />
          <span>Tự cân đối định lượng theo số món</span>
        </label>
      </div>
    </div>

    <!-- KPI Summary -->
    <div class="summary-grid">
      <div class="summary-card">
        <div class="summary-card-label">Số món nấu hôm nay</div>
        <div class="summary-card-value">${agg.dishCount} món</div>
        <div class="summary-card-hint">Hệ số khẩu phần: ${agg.balanceSummary.percent}%</div>
      </div>
      <div class="summary-card">
        <div class="summary-card-label">Tổng giá trị mâm cơm</div>
        <div class="summary-card-value">${formatVND(agg.totalCost)}</div>
        <div class="summary-card-hint">Gồm ${agg.allItems.length} loại nguyên liệu</div>
      </div>
      <div class="summary-card">
        <div class="summary-card-label">Tiết kiệm nhờ tủ lạnh</div>
        <div class="summary-card-value is-green">${formatVND(agg.savedCost)}</div>
        <div class="summary-card-hint">${agg.haveItems.length} loại đã có đủ</div>
      </div>
      <div class="summary-card">
        <div class="summary-card-label">Thực chi đi chợ hôm nay</div>
        <div class="summary-card-value ${agg.buyCost > 0 ? 'is-primary' : 'is-green'}">${formatVND(agg.buyCost)}</div>
        <div class="summary-card-hint">${agg.buyItems.length} loại cần mua thêm</div>
      </div>
    </div>

    <div class="today-layout">
      <!-- Left: Dishes in Today Plan -->
      <div class="panel">
        <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:14px">
          <h3 style="font-family:var(--font-serif);font-size:20px;margin:0">Các món nấu hôm nay</h3>
          <button type="button" class="btn btn-secondary btn-xs" id="today-add-more-btn">+ Thêm món</button>
        </div>

        ${agg.dishBreakdowns
          .map(
            (d) => `
          <div class="today-dish-row">
            <img src="${esc(d.recipe.image)}" alt="${esc(d.recipe.name)}" class="today-dish-thumb" data-open-recipe="${esc(d.recipe.id)}" />
            <div class="today-dish-info">
              <div class="today-dish-name" data-open-recipe="${esc(d.recipe.id)}">${esc(d.recipe.name)}</div>
              <div class="today-dish-meta">
                ${esc(d.recipe.region)} · Định lượng ${d.balance.percent}% · Tổng ${formatVND(d.totalCost)}
              </div>
              <div class="today-dish-controls">
                <div class="inline-stepper">
                  <button type="button" class="stepper-btn" data-dish-dec="${esc(d.recipe.id)}" aria-label="Giảm số người ăn món này">−</button>
                  <span style="padding:0 6px">${d.servings} người ăn</span>
                  <button type="button" class="stepper-btn" data-dish-inc="${esc(d.recipe.id)}" aria-label="Tăng số người ăn món này">+</button>
                </div>
                <button type="button" class="btn btn-danger-soft btn-xs" data-dish-remove="${esc(d.recipe.id)}">Bỏ món</button>
              </div>
            </div>
          </div>
        `
          )
          .join('')}

        <div style="margin-top:16px;padding-top:14px;border-top:1px solid var(--border);display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap">
          <span style="font-size:12.5px;color:var(--text-secondary)">Nấu xong bữa hôm nay? Tự trừ nguyên liệu đã dùng khỏi tủ lạnh:</span>
          <button type="button" class="btn btn-green btn-sm" id="btn-today-complete-meal">
            Hoàn tất bữa ăn (Trừ tủ lạnh)
          </button>
        </div>
      </div>

      <!-- Right: Aggregated Shopping & Fridge Comparison -->
      <div class="panel">
        <div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:10px;margin-bottom:12px">
          <h3 style="font-family:var(--font-serif);font-size:20px;margin:0">Tổng hợp vật phẩm &amp; Đi chợ</h3>
          <div class="seg-tabs" style="margin:0">
            <button type="button" class="seg-tab ${state.todayFilter === 'all' ? 'is-active' : ''}" data-today-filter="all">
              Tất cả (${agg.allItems.length})
            </button>
            <button type="button" class="seg-tab ${state.todayFilter === 'buy' ? 'is-active' : ''}" data-today-filter="buy">
              Cần mua (${agg.buyItems.length})
            </button>
            <button type="button" class="seg-tab ${state.todayFilter === 'have' ? 'is-active' : ''}" data-today-filter="have">
              Có trong tủ (${agg.haveItems.length})
            </button>
          </div>
        </div>

        ${
          checkedBuyItems.length > 0
            ? `
          <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;padding:10px 14px;border-radius:10px;background:var(--green-soft);margin-bottom:12px;flex-wrap:wrap">
            <span style="font-size:13px;color:var(--green);font-weight:600">Đã tick mua ${checkedBuyItems.length} nguyên liệu</span>
            <button type="button" class="btn btn-green btn-xs" id="btn-move-bought-to-fridge">
              Cất ${checkedBuyItems.length} món đã mua vào Tủ lạnh local
            </button>
          </div>
        `
            : ''
        }

        <div class="ing-list">
          ${
            filteredShopping.length === 0
              ? `<div style="text-align:center;padding:24px;color:var(--text-secondary)">
                  ${
                    state.todayFilter === 'buy'
                      ? 'Mâm cơm hôm nay đã đủ 100% nguyên liệu trong tủ lạnh — không cần đi chợ!'
                      : 'Chưa có nguyên liệu nào trong mục này.'
                  }
                </div>`
              : filteredShopping
                  .map((it) => {
                    const isChecked = state.boughtIds.includes(it.id);
                    const dishUsage = it.usedInDishes
                      .map((u) => `${u.recipeName} (${formatAmount(u.amount, it.unit)})`)
                      .join(', ');
                    const statusText =
                      it.status === 'have'
                        ? `Có đủ ${formatAmount(it.inFridgeAmount, it.unit)} trong tủ`
                        : it.status === 'partial'
                        ? `Tủ có ${formatAmount(it.availableAmount, it.unit)} → Mua thêm ${formatAmount(it.missingAmount, it.unit)}`
                        : `Cần mua ${formatAmount(it.missingAmount, it.unit)}`;

                    return `
                      <div class="ing-row is-${it.status} ${isChecked && it.status !== 'have' ? 'is-bought' : ''}">
                        ${
                          it.status !== 'have'
                            ? `<input type="checkbox" class="ing-check" data-toggle-bought="${esc(it.id)}" ${isChecked ? 'checked' : ''} aria-label="Đánh dấu đã mua ${esc(it.name)}" />`
                            : `<span class="ing-dot is-have"></span>`
                        }
                        <div class="ing-main">
                          <div class="ing-name-line">
                            <span class="ing-name">${esc(it.name)}</span>
                            <span class="ing-qty-pill">Tổng cần ${formatAmount(it.requiredAmount, it.unit)}</span>
                          </div>
                          <div class="ing-sub">
                            <span class="status-chip is-${it.status}">${statusText}</span>
                            <span>Đơn giá: ${esc(it.unitPriceLabel)}</span>
                          </div>
                          <div style="font-size:11.5px;color:var(--text-muted);margin-top:3px">
                            Dùng cho: ${esc(dishUsage)}
                          </div>
                        </div>
                        <div class="ing-price-col">
                          <span class="ing-cost ${it.status === 'have' ? 'is-have' : 'is-buy'}">
                            ${it.status === 'have' ? 'Có sẵn' : formatVND(it.buyCost)}
                          </span>
                          <span class="ing-unit-price">
                            ${it.status === 'have' ? `Trị giá ${formatVND(it.totalCost)}` : `Tổng món ${formatVND(it.totalCost)}`}
                          </span>
                        </div>
                      </div>
                    `;
                  })
                  .join('')
          }
        </div>
      </div>
    </div>
  `;

  // Bind today view events
  document.getElementById('today-autobalance-toggle')?.addEventListener('change', (e) => {
    state.todayPlan.autoBalance = e.target.checked;
    saveTodayPlan(state.todayPlan);
    renderTodayView();
  });

  document.getElementById('today-add-more-btn')?.addEventListener('click', () => switchTab('recipes'));

  container.querySelectorAll('[data-dish-dec]').forEach((btn) => {
    btn.addEventListener('click', () => setDishServingsInTodayPlan(btn.dataset.dishDec, -1));
  });
  container.querySelectorAll('[data-dish-inc]').forEach((btn) => {
    btn.addEventListener('click', () => setDishServingsInTodayPlan(btn.dataset.dishInc, 1));
  });
  container.querySelectorAll('[data-dish-remove]').forEach((btn) => {
    btn.addEventListener('click', () => toggleDishInTodayPlan(btn.dataset.dishRemove));
  });
  container.querySelectorAll('[data-today-filter]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.todayFilter = btn.dataset.todayFilter;
      renderTodayView();
    });
  });
  container.querySelectorAll('[data-toggle-bought]').forEach((chk) => {
    chk.addEventListener('change', () => {
      const id = chk.dataset.toggleBought;
      if (chk.checked) {
        if (!state.boughtIds.includes(id)) state.boughtIds.push(id);
      } else {
        state.boughtIds = state.boughtIds.filter((x) => x !== id);
      }
      saveBoughtItems(state.boughtIds);
      renderTodayView();
    });
  });

  document.getElementById('btn-move-bought-to-fridge')?.addEventListener('click', () => {
    let added = 0;
    for (const it of checkedBuyItems) {
      addOrUpdateFridgeItem(it.id, it.missingAmount);
      added += 1;
    }
    state.boughtIds = state.boughtIds.filter((id) => !checkedBuyItems.some((c) => c.id === id));
    saveBoughtItems(state.boughtIds);
    showToast(`Đã cất ${added} thực phẩm vừa đi chợ vào Tủ lạnh local!`, 'green');
    renderTodayView();
  });

  document.getElementById('btn-today-complete-meal')?.addEventListener('click', () => {
    const deducted = deductIngredientsFromFridge(agg.allItems);
    showToast(
      `Đã trừ ${deducted} nguyên liệu đã nấu khỏi Tủ lạnh local. Chúc gia đình ngon miệng!`,
      'green'
    );
  });
}

function applySuggestedComboToToday() {
  const combo = suggestBalancedMealCombo({
    allRecipes: getAllRecipes(),
    fridge: state.fridge,
    defaultPeople: state.todayPlan.defaultPeople || 4,
    ingredientMap: getIngredientMap(),
    customPrices: state.customPrices,
  });
  state.todayPlan.items = combo.recipes.map((r) => ({
    recipeId: r.id,
    servings: state.todayPlan.defaultPeople || 4,
  }));
  state.todayPlan.autoBalance = true;
  saveTodayPlan(state.todayPlan);
  updateHeaderBadges();
  showToast(`Đã áp dụng mâm cơm ${combo.recipes.length} món tối ưu theo tủ lạnh!`, 'green');
  switchTab('today');
}

// ==================== TAB 3: GỢI Ý TỪ TỦ LẠNH ====================
function renderSuggestView() {
  const container = document.getElementById('suggest-container');
  const allRecipes = getAllRecipes();
  const ingMap = getIngredientMap();
  const people = state.todayPlan.defaultPeople || 4;

  const { fridgeCount, readyToCook, almostReady, ranked } = suggestRecipesFromFridge({
    allRecipes,
    fridge: state.fridge,
    defaultPeople: people,
    ingredientMap: ingMap,
    customPrices: state.customPrices,
  });

  if (fridgeCount === 0) {
    container.innerHTML = `
      <div class="empty-state">
        <h3>Tủ lạnh local hiện đang trống</h3>
        <p>Hãy thêm vài thực phẩm đang có ở nhà (thịt, trứng, rau, cà chua, gia vị...) để Bếp Nhà đề xuất ngay những món nấu được hôm nay.</p>
        <div style="display:flex;justify-content:center;gap:10px;flex-wrap:wrap">
          <button type="button" class="btn btn-primary" id="suggest-go-fridge">Mở Tủ lạnh để thêm đồ</button>
          <button type="button" class="btn btn-secondary" id="suggest-load-starter">+ Nạp nhanh đồ bếp cơ bản</button>
        </div>
      </div>
    `;
    document.getElementById('suggest-go-fridge')?.addEventListener('click', () => switchTab('fridge'));
    document.getElementById('suggest-load-starter')?.addEventListener('click', loadStarterBundle);
    return;
  }

  const combo = suggestBalancedMealCombo({
    allRecipes,
    fridge: state.fridge,
    defaultPeople: people,
    ingredientMap: ingMap,
    customPrices: state.customPrices,
  });

  const renderSuggestionCards = (list) =>
    list
      .slice(0, 9)
      .map((s) => {
        const r = s.recipe;
        const inToday = state.todayPlan.items.some((i) => i.recipeId === r.id);
        const missingList = s.buyItems
          .slice(0, 4)
          .map((i) => i.name)
          .join(', ');
        return `
          <article class="recipe-card">
            <div class="recipe-card-media" data-open-recipe="${esc(r.id)}">
              <img src="${esc(r.image)}" alt="${esc(r.name)}" loading="lazy" />
              <span class="recipe-origin-tag">${esc(r.region)}</span>
              <span class="recipe-match-tag ${s.mainMatchPercent >= 75 ? 'is-high' : 'is-mid'}">
                Khớp ${s.mainMatchPercent}% nguyên liệu chính
              </span>
            </div>
            <div class="recipe-card-body">
              <h3 class="recipe-card-title" data-open-recipe="${esc(r.id)}">${esc(r.name)}</h3>
              <p class="recipe-card-sub">
                ${
                  s.buyItems.length === 0
                    ? 'Đủ 100% nguyên liệu trong tủ lạnh — có thể vào bếp nấu ngay!'
                    : `Còn thiếu ${s.buyItems.length} món: ${esc(missingList)}${s.buyItems.length > 4 ? '...' : ''}`
                }
              </p>
              ${
                s.expiringMatchCount > 0
                  ? `<div style="margin-bottom:10px"><span class="status-chip is-partial">Ưu tiên dùng ${s.expiringMatchCount} thực phẩm sắp hết hạn</span></div>`
                  : ''
              }
              <div class="recipe-cost-strip">
                <div class="cost-col">
                  <span class="cost-label">Tiết kiệm từ tủ lạnh</span>
                  <span class="cost-val is-free">${formatVND(s.savedCost)}</span>
                </div>
                <div class="cost-col" style="text-align:right">
                  <span class="cost-label">Cần mua thêm (${people} người)</span>
                  <span class="cost-val ${s.buyCost === 0 ? 'is-free' : 'is-buy'}">${formatVND(s.buyCost)}</span>
                </div>
              </div>
              <div class="recipe-card-actions">
                <button type="button" class="btn btn-secondary btn-sm" data-open-recipe="${esc(r.id)}">Xem chi tiết</button>
                <button type="button" class="btn ${inToday ? 'btn-green' : 'btn-primary'} btn-sm" data-toggle-today="${esc(r.id)}">
                  ${inToday ? '✓ Đã chọn' : '+ Nấu hôm nay'}
                </button>
              </div>
            </div>
          </article>
        `;
      })
      .join('');

  container.innerHTML = `
    <!-- Auto Balanced 3-Dish Combo Suggestion -->
    <div class="panel panel-warm">
      <div style="display:flex;align-items:flex-start;justify-content:space-between;gap:14px;flex-wrap:wrap">
        <div>
          <span class="balance-badge">Đề xuất mâm cơm gia đình cân bằng (${people} người · 3 món tự cân đối ${combo.aggregated.balanceSummary.percent}%)</span>
          <h3 style="font-family:var(--font-serif);font-size:23px;margin:8px 0 4px">
            Mâm cơm hôm nay tận dụng tối đa tủ lạnh của bạn
          </h3>
          <p style="margin:0;font-size:13.5px;color:var(--text-secondary)">
            Gồm 1 Món mặn + 1 Món canh + 1 Món rau/gỏi. Tiết kiệm được <strong style="color:var(--green)">${formatVND(combo.aggregated.savedCost)}</strong> từ tủ lạnh, chỉ cần mua thêm <strong style="color:var(--primary)">${formatVND(combo.aggregated.buyCost)}</strong>.
          </p>
        </div>
        <button type="button" class="btn btn-primary" id="btn-apply-suggested-combo">
          Chọn mâm cơm này cho hôm nay
        </button>
      </div>

      <div class="combo-grid">
        ${combo.recipes
          .map(
            (r) => `
          <div class="combo-dish-card" data-open-recipe="${esc(r.id)}">
            <img src="${esc(r.image)}" alt="${esc(r.name)}" />
            <div class="combo-dish-body">
              <div class="combo-role">${esc(MEAL_ROLE_LABELS[r.mealRole] || 'Món ngon')} · ${esc(r.region)}</div>
              <div class="combo-name">${esc(r.name)}</div>
              <div style="font-size:12px;color:var(--text-muted)">${r.prepTime + r.cookTime} phút · ${esc(r.difficulty)}</div>
            </div>
          </div>
        `
          )
          .join('')}
      </div>
    </div>

    ${
      readyToCook.length > 0
        ? `
      <h3 class="detail-section-title">Nấu được ngay — Đủ nguyên liệu chính trong tủ lạnh (${readyToCook.length} món)</h3>
      <div class="recipe-grid" style="margin-bottom:28px">${renderSuggestionCards(readyToCook)}</div>
    `
        : ''
    }

    <h3 class="detail-section-title">
      ${almostReady.length > 0 ? `Chỉ cần đi chợ thêm chút ít (${almostReady.length} món)` : 'Xếp hạng phù hợp nhất với tủ lạnh của bạn'}
    </h3>
    <div class="recipe-grid">
      ${renderSuggestionCards(almostReady.length > 0 ? almostReady : ranked)}
    </div>
  `;

  document.getElementById('btn-apply-suggested-combo')?.addEventListener('click', applySuggestedComboToToday);
}

// ==================== TAB 4: TỦ LẠNH LOCAL ====================
function renderFridgeView() {
  const container = document.getElementById('fridge-container');
  const allIngredients = getAllIngredients();
  const ingMap = getIngredientMap();
  const fridgeEntries = Object.values(state.fridge)
    .filter((entry) => ingMap[entry.id] && Number(entry.amount) > 0)
    .map((entry) => {
      const ing = ingMap[entry.id];
      const daysLeft = getDaysUntilExpiry(entry.expiresAt);
      const estValue = Math.round(
        ((Number(entry.amount) || 0) / (ing.refAmount || 1)) * getEffectivePricePerRef(ing, state.customPrices)
      );
      return { ...entry, ing, daysLeft, estValue };
    });

  const totalValue = fridgeEntries.reduce((sum, e) => sum + e.estValue, 0);
  const expiringCount = fridgeEntries.filter((e) => e.daysLeft !== null && e.daysLeft <= 3).length;

  const filteredEntries = fridgeEntries
    .filter((e) => state.fridgeCategoryFilter === 'all' || e.ing.category === state.fridgeCategoryFilter)
    .sort((a, b) => {
      if (a.daysLeft !== null && b.daysLeft !== null) return a.daysLeft - b.daysLeft;
      if (a.daysLeft !== null) return -1;
      if (b.daysLeft !== null) return 1;
      return a.ing.name.localeCompare(b.ing.name, 'vi');
    });

  // Popular quick-add chips not yet in fridge
  const quickPool = [
    'thit_ba_chi',
    'thit_bo_than',
    'thit_ga_ta',
    'suon_non',
    'tom_su',
    'ca_loc',
    'trung_ga',
    'dau_phu',
    'rau_muong',
    'ca_chua',
    'ca_rot',
    'kim_chi',
    'banh_pho',
    'mi_spaghetti',
    'hanh_tay',
    'sa_cay',
  ];

  container.innerHTML = `
    <div class="summary-grid" style="grid-template-columns:repeat(3, minmax(0, 1fr))">
      <div class="summary-card">
        <div class="summary-card-label">Thực phẩm đang lưu trong tủ</div>
        <div class="summary-card-value is-green">${fridgeEntries.length} loại</div>
        <div class="summary-card-hint">Lưu cục bộ ngay trên trình duyệt</div>
      </div>
      <div class="summary-card">
        <div class="summary-card-label">Ước tính giá trị tồn kho</div>
        <div class="summary-card-value">${formatVND(totalValue)}</div>
        <div class="summary-card-hint">Tính theo bảng đơn giá chợ hiện tại</div>
      </div>
      <div class="summary-card">
        <div class="summary-card-label">Sắp hết hạn (≤ 3 ngày)</div>
        <div class="summary-card-value ${expiringCount > 0 ? 'is-amber' : ''}">${expiringCount} loại</div>
        <div class="summary-card-hint">${expiringCount > 0 ? 'Sẽ được ưu tiên đề xuất nấu trước' : 'Tất cả thực phẩm đều đang tươi'}</div>
      </div>
    </div>

    <!-- Add Food to Local Fridge Panel -->
    <div class="panel">
      <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;margin-bottom:14px">
        <h3 style="font-family:var(--font-serif);font-size:20px;margin:0">Thêm thực phẩm vào Tủ lạnh</h3>
        <button type="button" class="btn btn-ghost btn-xs" id="btn-toggle-custom-ing">+ Tạo loại thực phẩm mới ngoài danh sách</button>
      </div>

      <form class="fridge-add-form" id="fridge-add-form">
        <div class="form-field">
          <label class="form-label" for="fridge-ing-select">Chọn thực phẩm (${allIngredients.length} nguyên liệu)</label>
          <select id="fridge-ing-select" class="select-input" required>
            ${Object.values(INGREDIENT_CATEGORIES)
              .map(
                (cat) => `
              <optgroup label="${esc(cat.label)}">
                ${allIngredients
                  .filter((i) => i.category === cat.id)
                  .sort((a, b) => a.name.localeCompare(b.name, 'vi'))
                  .map(
                    (i) =>
                      `<option value="${esc(i.id)}">${esc(i.name)} (${esc(i.unit)} · ${esc(getUnitPriceDisplay(i, state.customPrices))})</option>`
                  )
                  .join('')}
              </optgroup>
            `
              )
              .join('')}
          </select>
        </div>

        <div class="form-field">
          <label class="form-label" for="fridge-qty-input">Số lượng (<span id="fridge-qty-unit">g</span>)</label>
          <input type="number" id="fridge-qty-input" class="text-input" min="1" step="any" value="500" required />
        </div>

        <div class="form-field">
          <label class="form-label" for="fridge-expiry-input">Hạn dùng (tùy chọn)</label>
          <input type="date" id="fridge-expiry-input" class="text-input" />
        </div>

        <button type="submit" class="btn btn-primary" style="height:44px">+ Cất vào tủ</button>
      </form>

      <!-- Hidden Custom Ingredient Creator -->
      <form id="custom-ing-form" hidden style="margin-top:16px;padding-top:16px;border-top:1px solid var(--border)">
        <div style="font-weight:700;font-size:13.5px;margin-bottom:10px">Tạo nguyên liệu mới (kèm đơn giá)</div>
        <div class="form-grid-2" style="margin-bottom:10px">
          <div class="form-field">
            <label class="form-label">Tên thực phẩm</label>
            <input type="text" id="ci-name" class="text-input" placeholder="VD: Bạch tuộc tươi, Phô mai Mozzarella..." required />
          </div>
          <div class="form-field">
            <label class="form-label">Nhóm thực phẩm</label>
            <select id="ci-cat" class="select-input">
              ${Object.values(INGREDIENT_CATEGORIES)
                .map((c) => `<option value="${c.id}">${esc(c.label)}</option>`)
                .join('')}
            </select>
          </div>
          <div class="form-field">
            <label class="form-label">Đơn vị tính</label>
            <select id="ci-unit" class="select-input">
              <option value="g">g (gram)</option>
              <option value="ml">ml</option>
              <option value="quả">quả</option>
              <option value="gói">gói</option>
              <option value="ổ">ổ</option>
            </select>
          </div>
          <div class="form-field">
            <label class="form-label">Đơn giá (VNĐ / 1kg, 1 lít hoặc 1 đơn vị)</label>
            <input type="number" id="ci-price" class="text-input" value="100000" min="0" step="1000" required />
          </div>
        </div>
        <div style="display:flex;gap:8px">
          <button type="submit" class="btn btn-green btn-sm">Lưu thực phẩm &amp; thêm vào tủ</button>
          <button type="button" class="btn btn-ghost btn-sm" id="ci-cancel">Hủy</button>
        </div>
      </form>

      <div style="margin-top:14px">
        <div style="font-size:12px;color:var(--text-muted);font-weight:600">Thêm nhanh thực phẩm phổ biến:</div>
        <div class="quick-add-chips">
          ${quickPool
            .map((id) => {
              const ing = ingMap[id];
              if (!ing) return '';
              return `<button type="button" class="quick-chip" data-fridge-quick="${esc(id)}">+ ${esc(ing.name)} (${formatAmount(ing.defaultAddQty, ing.unit)})</button>`;
            })
            .join('')}
        </div>
      </div>
    </div>

    <!-- Category filter pills -->
    <div class="pill-group" style="margin-bottom:14px">
      <button type="button" class="filter-pill ${state.fridgeCategoryFilter === 'all' ? 'is-active' : ''}" data-fridge-cat="all">
        Tất cả (${fridgeEntries.length})
      </button>
      ${Object.values(INGREDIENT_CATEGORIES)
        .map((cat) => {
          const cnt = fridgeEntries.filter((e) => e.ing.category === cat.id).length;
          return `<button type="button" class="filter-pill ${state.fridgeCategoryFilter === cat.id ? 'is-active' : ''}" data-fridge-cat="${cat.id}">${esc(cat.short)} (${cnt})</button>`;
        })
        .join('')}
    </div>

    <!-- Inventory Grid -->
    ${
      filteredEntries.length === 0
        ? `
      <div class="empty-state">
        <h3>Chưa có thực phẩm nào trong mục này</h3>
        <p>Chọn thực phẩm ở biểu mẫu phía trên hoặc bấm "Nạp nhanh đồ bếp cơ bản" để bắt đầu ngay.</p>
      </div>
    `
        : `
      <div class="fridge-grid">
        ${filteredEntries
          .map((e) => {
            const step = e.ing.unit === 'g' || e.ing.unit === 'ml' ? 50 : 1;
            const expiryBadge =
              e.daysLeft === null
                ? ''
                : e.daysLeft < 0
                ? `<span class="status-chip is-missing">Đã quá hạn ${Math.abs(e.daysLeft)} ngày</span>`
                : e.daysLeft <= 3
                ? `<span class="status-chip is-partial">Còn ${e.daysLeft} ngày hết hạn</span>`
                : `<span class="status-chip is-have">HSD: ${esc(e.expiresAt)}</span>`;

            return `
              <div class="fridge-card ${e.daysLeft !== null && e.daysLeft <= 3 ? 'is-expiring' : ''}">
                <div class="fridge-card-top">
                  <div>
                    <div class="fridge-card-name">${esc(e.ing.name)}</div>
                    <div class="fridge-card-cat">
                      ${esc(INGREDIENT_CATEGORIES[e.ing.category]?.short || '')} · ${esc(getUnitPriceDisplay(e.ing, state.customPrices))}
                    </div>
                  </div>
                  <button type="button" class="btn btn-ghost btn-xs" data-fridge-del="${esc(e.id)}" aria-label="Xóa ${esc(e.ing.name)}">✕</button>
                </div>

                ${expiryBadge ? `<div>${expiryBadge}</div>` : ''}

                <div class="fridge-card-bottom">
                  <div class="inline-stepper">
                    <button type="button" class="stepper-btn" data-fridge-step="${esc(e.id)}" data-delta="-${step}">−</button>
                    <span style="min-width:68px;text-align:center">${formatAmount(e.amount, e.ing.unit)}</span>
                    <button type="button" class="stepper-btn" data-fridge-step="${esc(e.id)}" data-delta="${step}">+</button>
                  </div>
                  <span style="font-size:12.5px;font-weight:700;color:var(--text-secondary)">~${formatVND(e.estValue)}</span>
                </div>
              </div>
            `;
          })
          .join('')}
      </div>
    `
    }
  `;

  // Sync unit label on select change
  const selectEl = document.getElementById('fridge-ing-select');
  const qtyInput = document.getElementById('fridge-qty-input');
  const unitSpan = document.getElementById('fridge-qty-unit');
  const syncUnit = () => {
    const ing = ingMap[selectEl.value];
    if (ing) {
      unitSpan.textContent = ing.unit;
      qtyInput.value = ing.defaultAddQty || 100;
    }
  };
  syncUnit();
  selectEl.addEventListener('change', syncUnit);

  document.getElementById('fridge-add-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const id = selectEl.value;
    const qty = Number(qtyInput.value);
    const exp = document.getElementById('fridge-expiry-input').value || '';
    addOrUpdateFridgeItem(id, qty, exp);
    showToast(`Đã cất ${formatAmount(qty, ingMap[id].unit)} ${ingMap[id].name} vào Tủ lạnh!`, 'green');
    renderFridgeView();
  });

  // Custom ingredient form
  const customForm = document.getElementById('custom-ing-form');
  document.getElementById('btn-toggle-custom-ing').addEventListener('click', () => {
    customForm.hidden = !customForm.hidden;
  });
  document.getElementById('ci-cancel').addEventListener('click', () => {
    customForm.hidden = true;
  });
  customForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('ci-name').value.trim();
    if (!name) return;
    const category = document.getElementById('ci-cat').value;
    const unit = document.getElementById('ci-unit').value;
    const pricePerRef = Number(document.getElementById('ci-price').value) || 0;
    const refAmount = unit === 'g' || unit === 'ml' ? 1000 : 1;
    const id = `custom_${Date.now()}`;
    const newIng = {
      id,
      name,
      category,
      unit,
      pricePerRef,
      refAmount,
      defaultAddQty: unit === 'g' || unit === 'ml' ? 300 : 2,
    };
    state.customIngredients.push(newIng);
    saveCustomIngredients(state.customIngredients);
    addOrUpdateFridgeItem(id, newIng.defaultAddQty);
    showToast(`Đã tạo "${name}" và thêm vào tủ lạnh!`, 'green');
    renderFridgeView();
  });

  container.querySelectorAll('[data-fridge-quick]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.dataset.fridgeQuick;
      const ing = ingMap[id];
      if (!ing) return;
      addOrUpdateFridgeItem(id, ing.defaultAddQty || 200);
      showToast(`Đã thêm ${formatAmount(ing.defaultAddQty, ing.unit)} ${ing.name} vào tủ lạnh!`, 'green');
      renderFridgeView();
    });
  });

  container.querySelectorAll('[data-fridge-cat]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.fridgeCategoryFilter = btn.dataset.fridgeCat;
      renderFridgeView();
    });
  });

  container.querySelectorAll('[data-fridge-step]').forEach((btn) => {
    btn.addEventListener('click', () => {
      adjustFridgeItem(btn.dataset.fridgeStep, Number(btn.dataset.delta));
    });
  });

  container.querySelectorAll('[data-fridge-del]').forEach((btn) => {
    btn.addEventListener('click', () => {
      removeFridgeItem(btn.dataset.fridgeDel);
      showToast('Đã xóa thực phẩm khỏi tủ lạnh.');
    });
  });
}

function loadStarterBundle() {
  for (const item of STARTER_FRIDGE_BUNDLE) {
    if (!state.fridge[item.id]) {
      state.fridge[item.id] = {
        id: item.id,
        amount: item.amount,
        updatedAt: new Date().toISOString(),
      };
    }
  }
  saveFridge(state.fridge);
  updateHeaderBadges();
  renderActiveView();
  showToast('Đã nạp bộ nguyên liệu bếp Việt cơ bản vào Tủ lạnh local!', 'green');
}

// ==================== MODAL: BẢNG ĐƠN GIÁ CHỢ ====================
function openPricesModal() {
  const allIng = getAllIngredients();
  const content = document.getElementById('prices-modal-content');

  const renderRows = (query = '') => {
    const q = query.trim().toLowerCase();
    const list = allIng.filter((i) => !q || i.name.toLowerCase().includes(q));
    return list
      .map((i) => {
        const current = getEffectivePricePerRef(i, state.customPrices);
        const refText =
          i.unit === 'g' && i.refAmount === 1000
            ? 'kg'
            : i.unit === 'ml' && i.refAmount === 1000
            ? 'lít'
            : `${i.refAmount} ${i.unit}`;
        return `
          <div class="price-row">
            <div>
              <div style="font-weight:600;font-size:14px">${esc(i.name)}</div>
              <div style="font-size:12px;color:var(--text-muted)">${esc(INGREDIENT_CATEGORIES[i.category]?.label || '')}</div>
            </div>
            <div class="price-input-wrap">
              <input type="number" class="price-input" data-price-id="${esc(i.id)}" value="${current}" min="0" step="1000" />
              <span style="font-size:12px;color:var(--text-secondary);min-width:60px">đ / ${esc(refText)}</span>
            </div>
          </div>
        `;
      })
      .join('');
  };

  content.innerHTML = `
    <div class="modal-pad">
      <div style="display:flex;gap:10px;margin-bottom:14px;flex-wrap:wrap">
        <input type="search" id="price-search-input" class="text-input" style="flex:1" placeholder="Tìm nhanh tên nguyên liệu..." />
        <button type="button" class="btn btn-ghost btn-sm" id="btn-reset-prices">Khôi phục giá mặc định</button>
      </div>
      <div id="price-rows-wrap">${renderRows('')}</div>
    </div>
  `;

  const wrap = document.getElementById('price-rows-wrap');
  const bindInputs = () => {
    wrap.querySelectorAll('[data-price-id]').forEach((inp) => {
      inp.addEventListener('change', () => {
        const id = inp.dataset.priceId;
        const val = Math.max(0, Number(inp.value) || 0);
        state.customPrices[id] = val;
        saveCustomPrices(state.customPrices);
        renderActiveView();
        showToast('Đã cập nhật đơn giá mới!', 'green');
      });
    });
  };
  bindInputs();

  document.getElementById('price-search-input').addEventListener('input', (e) => {
    wrap.innerHTML = renderRows(e.target.value);
    bindInputs();
  });

  document.getElementById('btn-reset-prices').addEventListener('click', () => {
    state.customPrices = {};
    saveCustomPrices({});
    wrap.innerHTML = renderRows(document.getElementById('price-search-input').value);
    bindInputs();
    renderActiveView();
    showToast('Đã khôi phục toàn bộ đơn giá mặc định.');
  });

  openModal('prices-modal');
}

// ==================== MODAL: THÊM CÔNG THỨC MỚI ====================
function openAddRecipeModal() {
  const allIng = getAllIngredients().sort((a, b) => a.name.localeCompare(b.name, 'vi'));
  const content = document.getElementById('add-recipe-modal-content');
  let draftIngredients = [
    { id: 'thit_ba_chi', amount: 300 },
    { id: 'nuoc_mam', amount: 25 },
  ];

  const renderIngDraft = () => {
    const wrap = document.getElementById('ar-ing-list');
    if (!wrap) return;
    wrap.innerHTML = draftIngredients
      .map(
        (row, idx) => `
      <div style="display:grid;grid-template-columns:1.8fr 0.7fr auto;gap:8px;margin-bottom:8px">
        <select class="select-input" data-ar-ing-id="${idx}">
          ${allIng
            .map(
              (i) => `<option value="${esc(i.id)}" ${i.id === row.id ? 'selected' : ''}>${esc(i.name)} (${esc(i.unit)})</option>`
            )
            .join('')}
        </select>
        <input type="number" class="text-input" data-ar-ing-qty="${idx}" value="${row.amount}" min="1" step="any" />
        <button type="button" class="btn btn-danger-soft btn-sm" data-ar-ing-del="${idx}">✕</button>
      </div>
    `
      )
      .join('');

    wrap.querySelectorAll('[data-ar-ing-id]').forEach((s) => {
      s.addEventListener('change', () => {
        draftIngredients[Number(s.dataset.arIngId)].id = s.value;
      });
    });
    wrap.querySelectorAll('[data-ar-ing-qty]').forEach((inp) => {
      inp.addEventListener('input', () => {
        draftIngredients[Number(inp.dataset.arIngQty)].amount = Number(inp.value) || 0;
      });
    });
    wrap.querySelectorAll('[data-ar-ing-del]').forEach((btn) => {
      btn.addEventListener('click', () => {
        draftIngredients.splice(Number(btn.dataset.arIngDel), 1);
        renderIngDraft();
      });
    });
  };

  content.innerHTML = `
    <form class="modal-pad" id="add-recipe-form">
      <div class="form-grid-2" style="margin-bottom:12px">
        <div class="form-field">
          <label class="form-label">Tên món ăn *</label>
          <input type="text" id="ar-name" class="text-input" placeholder="VD: Bò Lúc Lắc Khoai Tây" required />
        </div>
        <div class="form-field">
          <label class="form-label">Vùng miền / Quốc gia</label>
          <select id="ar-region" class="select-input">
            <option value="vietnam|bac|Miền Bắc">Việt Nam · Miền Bắc</option>
            <option value="vietnam|trung|Miền Trung">Việt Nam · Miền Trung</option>
            <option value="vietnam|nam|Miền Nam" selected>Việt Nam · Miền Nam</option>
            <option value="world|asia|Châu Á">Thế giới · Châu Á</option>
            <option value="world|western|Âu - Mỹ">Thế giới · Âu - Mỹ</option>
          </select>
        </div>
        <div class="form-field">
          <label class="form-label">Cách nấu</label>
          <select id="ar-method" class="select-input">
            ${COOKING_METHODS.filter((m) => m.id !== 'all')
              .map((m) => `<option value="${m.id}">${esc(m.label)}</option>`)
              .join('')}
          </select>
        </div>
        <div class="form-field">
          <label class="form-label">Vai trò trong bữa cơm</label>
          <select id="ar-role" class="select-input">
            <option value="main">Món mặn chính</option>
            <option value="soup">Món canh / súp</option>
            <option value="side">Món rau / ăn kèm</option>
            <option value="one_bowl">Món ăn đơn đủ bữa</option>
          </select>
        </div>
        <div class="form-field">
          <label class="form-label">Khẩu phần gốc (số người)</label>
          <input type="number" id="ar-servings" class="text-input" value="2" min="1" max="12" />
        </div>
        <div class="form-field">
          <label class="form-label">Tổng thời gian nấu (phút)</label>
          <input type="number" id="ar-time" class="text-input" value="30" min="5" />
        </div>
      </div>

      <div class="form-field" style="margin-bottom:14px">
        <label class="form-label">Mô tả ngắn</label>
        <input type="text" id="ar-sub" class="text-input" placeholder="VD: Món ăn gia đình đậm vị thơm ngon..." />
      </div>

      <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:8px">
        <label class="form-label" style="margin:0">Danh sách nguyên liệu (cho khẩu phần gốc)</label>
        <button type="button" class="btn btn-secondary btn-xs" id="ar-add-ing-row">+ Thêm nguyên liệu</button>
      </div>
      <div id="ar-ing-list"></div>

      <div class="form-field" style="margin:14px 0">
        <label class="form-label">Các bước thực hiện (mỗi dòng 1 bước)</label>
        <textarea id="ar-steps" class="textarea-input" placeholder="Sơ chế nguyên liệu sạch sẽ&#10;Ướp gia vị 15 phút&#10;Nấu chín và trình bày"></textarea>
      </div>

      <div style="display:flex;justify-content:flex-end;gap:8px">
        <button type="button" class="btn btn-ghost" data-close-modal="add-recipe-modal">Hủy</button>
        <button type="submit" class="btn btn-primary">Lưu công thức</button>
      </div>
    </form>
  `;

  renderIngDraft();
  document.getElementById('ar-add-ing-row').addEventListener('click', () => {
    draftIngredients.push({ id: allIng[0].id, amount: 100 });
    renderIngDraft();
  });

  document.getElementById('add-recipe-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('ar-name').value.trim();
    if (!name) return;
    const [origin, subOrigin, region] = document.getElementById('ar-region').value.split('|');
    const method = document.getElementById('ar-method').value;
    const mealRole = document.getElementById('ar-role').value;
    const baseServings = Math.max(1, Number(document.getElementById('ar-servings').value) || 2);
    const totalTime = Math.max(5, Number(document.getElementById('ar-time').value) || 30);
    const subtitle = document.getElementById('ar-sub').value.trim() || `Công thức ${name} lưu tại Bếp Nhà`;

    const imgByMethod = {
      lau: './assets/cat_lau_hotpot.jpg',
      kho_rim: './assets/cat_braise_kho.jpg',
      mon_nuoc: './assets/cat_noodle_soup.jpg',
      canh_sup: './assets/cat_soup_canh.jpg',
      xao: './assets/cat_stirfry_veg.jpg',
      nuong_chien: './assets/cat_bbq_nuong.jpg',
      goi_salad: './assets/cat_salad_roll.jpg',
      com_mi: origin === 'vietnam' ? './assets/cuisine_vietnam.jpg' : './assets/cuisine_world.jpg',
    };

    const stepLines = document
      .getElementById('ar-steps')
      .value.split('\n')
      .map((s) => s.trim())
      .filter(Boolean);

    const newRecipe = {
      id: `custom_recipe_${Date.now()}`,
      name,
      subtitle,
      origin,
      subOrigin,
      region,
      method,
      mealRole,
      image: imgByMethod[method] || './assets/hero_feast.jpg',
      baseServings,
      prepTime: Math.round(totalTime * 0.35),
      cookTime: Math.round(totalTime * 0.65),
      difficulty: 'Dễ',
      summary: subtitle,
      tips: 'Công thức cá nhân hóa do bạn lưu trữ trên thiết bị.',
      ingredients: draftIngredients.filter((d) => d.id && d.amount > 0),
      steps:
        stepLines.length > 0
          ? stepLines.map((line, i) => ({ title: `Bước ${i + 1}`, detail: line }))
          : [{ title: 'Thực hiện', detail: 'Sơ chế nguyên liệu, nêm nếm vừa khẩu vị gia đình và thưởng thức nóng.' }],
    };

    state.customRecipes.unshift(newRecipe);
    saveCustomRecipes(state.customRecipes);
    closeModal('add-recipe-modal');
    showToast(`Đã lưu công thức "${name}" vào kho món ăn!`, 'green');
    renderActiveView();
  });

  openModal('add-recipe-modal');
}

// ==================== MODAL: SAO LƯU / KHÔI PHỤC ====================
function openBackupModal() {
  const content = document.getElementById('backup-modal-content');
  content.innerHTML = `
    <div class="modal-pad">
      <p style="margin-top:0;font-size:13.5px;color:var(--text-secondary)">
        Toàn bộ <strong>Tủ lạnh local</strong>, Thực đơn hôm nay, Đơn giá tùy chỉnh và Công thức bạn tự thêm đều lưu cục bộ trên máy. Bạn có thể xuất tệp JSON để sao lưu hoặc chuyển sang máy khác.
      </p>
      <div style="display:flex;flex-direction:column;gap:10px">
        <button type="button" class="btn btn-primary" id="btn-export-json">Tải xuống tệp sao lưu (.json)</button>
        <label class="btn btn-secondary" style="cursor:pointer">
          Nhập tệp sao lưu (.json)
          <input type="file" id="input-import-json" accept="application/json" hidden />
        </label>
      </div>
    </div>
  `;

  document.getElementById('btn-export-json').addEventListener('click', () => {
    const blob = new Blob([exportAllLocalData()], { type: 'application/json;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `bep-nha-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    showToast('Đã tải tệp sao lưu thành công!', 'green');
  });

  document.getElementById('input-import-json').addEventListener('change', async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const text = await file.text();
      importAllLocalData(text);
      state.fridge = loadFridge();
      state.todayPlan = loadTodayPlan();
      state.customPrices = loadCustomPrices();
      state.customIngredients = loadCustomIngredients();
      state.customRecipes = loadCustomRecipes();
      updateHeaderBadges();
      renderActiveView();
      closeModal('backup-modal');
      showToast('Đã khôi phục dữ liệu tủ lạnh và công thức thành công!', 'green');
    } catch {
      showToast('Tệp JSON không hợp lệ, vui lòng kiểm tra lại.');
    }
  });

  openModal('backup-modal');
}

// ==================== GLOBAL EVENT DELEGATION ====================
function bindGlobalEvents() {
  // Navigation tabs (desktop + mobile + brand)
  document.querySelectorAll('[data-tab]').forEach((btn) => {
    btn.addEventListener('click', () => switchTab(btn.dataset.tab));
  });
  document.getElementById('brand-home').addEventListener('click', (e) => {
    e.preventDefault();
    switchTab('recipes');
  });

  // Global people stepper
  document.getElementById('global-people-dec').addEventListener('click', () => updateGlobalPeople(-1));
  document.getElementById('global-people-inc').addEventListener('click', () => updateGlobalPeople(1));

  // Hero & header actions
  document.getElementById('hero-go-suggest').addEventListener('click', () => switchTab('suggest'));
  document.getElementById('hero-open-add-recipe').addEventListener('click', openAddRecipeModal);
  document.getElementById('hero-open-prices').addEventListener('click', openPricesModal);

  // Search & sort
  const searchInput = document.getElementById('recipe-search-input');
  const searchClear = document.getElementById('recipe-search-clear');
  searchInput.addEventListener('input', () => {
    state.searchQuery = searchInput.value;
    searchClear.hidden = !state.searchQuery;
    renderRecipesView();
  });
  searchClear.addEventListener('click', () => {
    state.searchQuery = '';
    searchInput.value = '';
    searchClear.hidden = true;
    renderRecipesView();
  });

  document.getElementById('recipe-sort-select').addEventListener('change', (e) => {
    state.sortBy = e.target.value;
    renderRecipesView();
  });

  // Delegated clicks inside main content
  document.getElementById('main-content').addEventListener('click', (e) => {
    const originBtn = e.target.closest('[data-origin]');
    if (originBtn) {
      state.originFilter = originBtn.dataset.origin;
      renderRecipesView();
      return;
    }

    const methodBtn = e.target.closest('[data-method]');
    if (methodBtn) {
      state.methodFilter = methodBtn.dataset.method;
      renderRecipesView();
      return;
    }

    const toggleTodayBtn = e.target.closest('[data-toggle-today]');
    if (toggleTodayBtn) {
      e.stopPropagation();
      toggleDishInTodayPlan(toggleTodayBtn.dataset.toggleToday);
      return;
    }

    const openRecipeEl = e.target.closest('[data-open-recipe]');
    if (openRecipeEl) {
      openRecipeDetail(openRecipeEl.dataset.openRecipe);
      return;
    }
  });

  // Section action buttons
  document.getElementById('btn-today-auto-combo').addEventListener('click', applySuggestedComboToToday);
  document.getElementById('btn-today-clear').addEventListener('click', () => {
    state.todayPlan.items = [];
    saveTodayPlan(state.todayPlan);
    updateHeaderBadges();
    renderTodayView();
    showToast('Đã làm mới Thực đơn hôm nay.');
  });
  document.getElementById('btn-suggest-manage-fridge').addEventListener('click', () => switchTab('fridge'));
  document.getElementById('btn-fridge-starter').addEventListener('click', loadStarterBundle);
  document.getElementById('btn-fridge-prices').addEventListener('click', openPricesModal);
  document.getElementById('btn-fridge-backup').addEventListener('click', openBackupModal);

  // Modal close handlers
  document.getElementById('recipe-modal-close').addEventListener('click', () => closeModal('recipe-modal'));
  document.querySelectorAll('[data-close-modal]').forEach((btn) => {
    btn.addEventListener('click', () => closeModal(btn.dataset.closeModal));
  });
  document.querySelectorAll('.modal-backdrop').forEach((backdrop) => {
    backdrop.addEventListener('click', (e) => {
      if (e.target === backdrop) closeModal(backdrop.id);
    });
  });
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      document.querySelectorAll('.modal-backdrop').forEach((m) => {
        if (!m.hidden) closeModal(m.id);
      });
    }
  });
}

// ==================== BOOT ====================
function init() {
  initPWA();
  bindGlobalEvents();
  updateHeaderBadges();

  const initialHash = window.location.hash.replace('#', '');
  if (['recipes', 'today', 'suggest', 'fridge'].includes(initialHash)) {
    switchTab(initialHash);
  } else {
    renderRecipesView();
  }
}

init();
