/**
 * Quản lý lưu trữ cục bộ (Local Storage) cho Tủ lạnh local, Thực đơn hôm nay,
 * đơn giá tùy chỉnh và công thức/nguyên liệu do người dùng thêm.
 */

const KEYS = {
  FRIDGE: 'bepnha_v1_fridge',
  TODAY_PLAN: 'bepnha_v1_today_plan',
  CUSTOM_PRICES: 'bepnha_v1_custom_prices',
  CUSTOM_INGREDIENTS: 'bepnha_v1_custom_ingredients',
  CUSTOM_RECIPES: 'bepnha_v1_custom_recipes',
  BOUGHT_ITEMS: 'bepnha_v1_bought_items',
  ONBOARDED: 'bepnha_v1_onboarded',
};

export function getTodayDateStr() {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function safeParse(raw, fallback) {
  if (!raw) return fallback;
  try {
    return JSON.parse(raw);
  } catch {
    return fallback;
  }
}

export function loadFridge() {
  return safeParse(localStorage.getItem(KEYS.FRIDGE), {});
}

export function saveFridge(fridge) {
  localStorage.setItem(KEYS.FRIDGE, JSON.stringify(fridge));
}

export function loadTodayPlan() {
  const defaultPlan = {
    date: getTodayDateStr(),
    defaultPeople: 4,
    autoBalance: true,
    items: [], // [{ recipeId, servings }]
  };
  const saved = safeParse(localStorage.getItem(KEYS.TODAY_PLAN), null);
  if (!saved) return defaultPlan;
  return {
    ...defaultPlan,
    ...saved,
    items: Array.isArray(saved.items) ? saved.items : [],
  };
}

export function saveTodayPlan(plan) {
  localStorage.setItem(KEYS.TODAY_PLAN, JSON.stringify(plan));
}

export function loadCustomPrices() {
  return safeParse(localStorage.getItem(KEYS.CUSTOM_PRICES), {});
}

export function saveCustomPrices(prices) {
  localStorage.setItem(KEYS.CUSTOM_PRICES, JSON.stringify(prices));
}

export function loadCustomIngredients() {
  return safeParse(localStorage.getItem(KEYS.CUSTOM_INGREDIENTS), []);
}

export function saveCustomIngredients(list) {
  localStorage.setItem(KEYS.CUSTOM_INGREDIENTS, JSON.stringify(list));
}

export function loadCustomRecipes() {
  return safeParse(localStorage.getItem(KEYS.CUSTOM_RECIPES), []);
}

export function saveCustomRecipes(list) {
  localStorage.setItem(KEYS.CUSTOM_RECIPES, JSON.stringify(list));
}

export function loadBoughtItems() {
  const data = safeParse(localStorage.getItem(KEYS.BOUGHT_ITEMS), { date: getTodayDateStr(), ids: [] });
  if (data.date !== getTodayDateStr()) {
    return [];
  }
  return Array.isArray(data.ids) ? data.ids : [];
}

export function saveBoughtItems(ids) {
  localStorage.setItem(
    KEYS.BOUGHT_ITEMS,
    JSON.stringify({ date: getTodayDateStr(), ids: [...new Set(ids)] })
  );
}

export function isOnboarded() {
  return localStorage.getItem(KEYS.ONBOARDED) === '1';
}

export function markOnboarded() {
  localStorage.setItem(KEYS.ONBOARDED, '1');
}

export function exportAllLocalData() {
  return JSON.stringify(
    {
      version: 1,
      exportedAt: new Date().toISOString(),
      fridge: loadFridge(),
      todayPlan: loadTodayPlan(),
      customPrices: loadCustomPrices(),
      customIngredients: loadCustomIngredients(),
      customRecipes: loadCustomRecipes(),
    },
    null,
    2
  );
}

export function importAllLocalData(jsonString) {
  const parsed = JSON.parse(jsonString);
  if (!parsed || typeof parsed !== 'object') {
    throw new Error('Dữ liệu sao lưu không hợp lệ');
  }
  if (parsed.fridge && typeof parsed.fridge === 'object') saveFridge(parsed.fridge);
  if (parsed.todayPlan && typeof parsed.todayPlan === 'object') saveTodayPlan(parsed.todayPlan);
  if (parsed.customPrices && typeof parsed.customPrices === 'object') saveCustomPrices(parsed.customPrices);
  if (Array.isArray(parsed.customIngredients)) saveCustomIngredients(parsed.customIngredients);
  if (Array.isArray(parsed.customRecipes)) saveCustomRecipes(parsed.customRecipes);
}
