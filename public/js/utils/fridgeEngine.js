/**
 * Bộ máy đối chiếu Tủ lạnh Local, lọc nguyên liệu có sẵn / cần đi chợ,
 * đề xuất món ăn từ tủ lạnh và ghép mâm cơm cân bằng trong ngày.
 */

import {
  getDishBalanceInfo,
  scaleAmount,
  calculateCost,
  getUnitPriceDisplay,
  roundSmartAmount,
} from './portionEngine.js';

export function getDaysUntilExpiry(expiresAt) {
  if (!expiresAt) return null;
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const target = new Date(expiresAt);
  if (Number.isNaN(target.getTime())) return null;
  target.setHours(0, 0, 0, 0);
  return Math.round((target.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));
}

export function analyzeRecipeAgainstFridge({
  recipe,
  servings,
  dishCount = 1,
  autoBalance = true,
  fridge = {},
  ingredientMap = {},
  customPrices = {},
}) {
  const targetServings = Math.max(1, Number(servings) || recipe.baseServings || 2);
  const balance = getDishBalanceInfo(dishCount, autoBalance, recipe.mealRole);

  const items = [];
  let totalCost = 0;
  let buyCost = 0;
  let savedCost = 0;

  let mainTotal = 0;
  let mainCoveredScore = 0;
  let expiringMatchCount = 0;

  for (const req of recipe.ingredients) {
    const ing = ingredientMap[req.id];
    if (!ing) continue;

    const requiredAmount = scaleAmount(
      req.amount,
      recipe.baseServings,
      targetServings,
      balance.factor,
      ing.unit
    );
    const fridgeEntry = fridge[ing.id];
    const inFridgeAmount = fridgeEntry ? Math.max(0, Number(fridgeEntry.amount) || 0) : 0;

    const availableAmount = Math.min(inFridgeAmount, requiredAmount);
    const missingAmount = roundSmartAmount(Math.max(0, requiredAmount - inFridgeAmount), ing.unit);

    let status = 'missing';
    if (missingAmount <= 0 || inFridgeAmount >= requiredAmount) {
      status = 'have';
    } else if (availableAmount > 0) {
      status = 'partial';
    }

    const itemTotalCost = calculateCost(ing, requiredAmount, customPrices);
    const itemBuyCost = status === 'have' ? 0 : calculateCost(ing, missingAmount, customPrices);
    const itemSavedCost = Math.max(0, itemTotalCost - itemBuyCost);

    totalCost += itemTotalCost;
    buyCost += itemBuyCost;
    savedCost += itemSavedCost;

    const coverageRatio = requiredAmount > 0 ? Math.min(1, inFridgeAmount / requiredAmount) : 1;
    if (!ing.isStaple) {
      mainTotal += 1;
      mainCoveredScore += coverageRatio;
    }

    const daysLeft = fridgeEntry?.expiresAt ? getDaysUntilExpiry(fridgeEntry.expiresAt) : null;
    const isExpiringSoon = daysLeft !== null && daysLeft <= 3 && availableAmount > 0;
    if (isExpiringSoon) expiringMatchCount += 1;

    items.push({
      id: ing.id,
      name: ing.name,
      category: ing.category,
      unit: ing.unit,
      isStaple: Boolean(ing.isStaple),
      note: req.note || '',
      requiredAmount,
      inFridgeAmount,
      availableAmount,
      missingAmount,
      status, // 'have' | 'partial' | 'missing'
      unitPriceLabel: getUnitPriceDisplay(ing, customPrices),
      totalCost: itemTotalCost,
      buyCost: itemBuyCost,
      savedCost: itemSavedCost,
      isExpiringSoon,
      daysLeft,
    });
  }

  const haveItems = items.filter((i) => i.status === 'have');
  const partialItems = items.filter((i) => i.status === 'partial');
  const buyItems = items.filter((i) => i.status !== 'have');

  const overallMatchPercent = items.length
    ? Math.round(
        (items.reduce(
          (sum, it) => sum + (it.requiredAmount > 0 ? Math.min(1, it.inFridgeAmount / it.requiredAmount) : 1),
          0
        ) /
          items.length) *
          100
      )
    : 0;

  const mainMatchPercent = mainTotal > 0 ? Math.round((mainCoveredScore / mainTotal) * 100) : overallMatchPercent;
  const missingMainCount = items.filter((i) => !i.isStaple && i.status !== 'have').length;

  return {
    recipe,
    servings: targetServings,
    dishCount,
    balance,
    items,
    haveItems,
    partialItems,
    buyItems,
    totalCost,
    buyCost,
    savedCost,
    overallMatchPercent,
    mainMatchPercent,
    missingMainCount,
    canCookNow: buyItems.length === 0,
    expiringMatchCount,
  };
}

/**
 * Tổng hợp toàn bộ nguyên liệu cho Thực đơn hôm nay (nhiều món ăn + mỗi món có thể có số người khác nhau),
 * cộng dồn các nguyên liệu trùng nhau rồi đối chiếu 1 lần với Tủ lạnh local.
 */
export function aggregateTodayPlan({
  todayPlan,
  recipeMap = {},
  fridge = {},
  ingredientMap = {},
  customPrices = {},
}) {
  const planItems = (todayPlan.items || []).filter((it) => recipeMap[it.recipeId]);
  const dishCount = planItems.length;
  const autoBalance = todayPlan.autoBalance !== false;

  const dishBreakdowns = [];
  const combinedMap = new Map();

  for (const entry of planItems) {
    const recipe = recipeMap[entry.recipeId];
    const servings = Math.max(1, Number(entry.servings) || todayPlan.defaultPeople || recipe.baseServings || 2);
    const balance = getDishBalanceInfo(dishCount, autoBalance, recipe.mealRole);

    const singleAnalysis = analyzeRecipeAgainstFridge({
      recipe,
      servings,
      dishCount,
      autoBalance,
      fridge,
      ingredientMap,
      customPrices,
    });
    dishBreakdowns.push(singleAnalysis);

    for (const item of singleAnalysis.items) {
      if (!combinedMap.has(item.id)) {
        combinedMap.set(item.id, {
          id: item.id,
          name: item.name,
          category: item.category,
          unit: item.unit,
          isStaple: item.isStaple,
          unitPriceLabel: item.unitPriceLabel,
          requiredAmount: 0,
          usedInDishes: [],
        });
      }
      const agg = combinedMap.get(item.id);
      agg.requiredAmount += item.requiredAmount;
      agg.usedInDishes.push({
        recipeId: recipe.id,
        recipeName: recipe.name,
        amount: item.requiredAmount,
      });
    }
  }

  const allItems = [];
  let totalCost = 0;
  let buyCost = 0;
  let savedCost = 0;

  for (const agg of combinedMap.values()) {
    const ing = ingredientMap[agg.id];
    const requiredAmount = roundSmartAmount(agg.requiredAmount, agg.unit);
    const fridgeEntry = fridge[agg.id];
    const inFridgeAmount = fridgeEntry ? Math.max(0, Number(fridgeEntry.amount) || 0) : 0;
    const availableAmount = Math.min(inFridgeAmount, requiredAmount);
    const missingAmount = roundSmartAmount(Math.max(0, requiredAmount - inFridgeAmount), agg.unit);

    let status = 'missing';
    if (missingAmount <= 0 || inFridgeAmount >= requiredAmount) {
      status = 'have';
    } else if (availableAmount > 0) {
      status = 'partial';
    }

    const itemTotalCost = calculateCost(ing, requiredAmount, customPrices);
    const itemBuyCost = status === 'have' ? 0 : calculateCost(ing, missingAmount, customPrices);
    const itemSavedCost = Math.max(0, itemTotalCost - itemBuyCost);

    totalCost += itemTotalCost;
    buyCost += itemBuyCost;
    savedCost += itemSavedCost;

    allItems.push({
      ...agg,
      requiredAmount,
      inFridgeAmount,
      availableAmount,
      missingAmount,
      status,
      totalCost: itemTotalCost,
      buyCost: itemBuyCost,
      savedCost: itemSavedCost,
    });
  }

  // Sắp xếp: Cần mua lên trên theo danh mục, có sẵn xuống dưới
  const statusOrder = { missing: 0, partial: 1, have: 2 };
  allItems.sort((a, b) => {
    if (statusOrder[a.status] !== statusOrder[b.status]) {
      return statusOrder[a.status] - statusOrder[b.status];
    }
    return a.category.localeCompare(b.category) || a.name.localeCompare(b.name, 'vi');
  });

  return {
    dishCount,
    autoBalance,
    balanceSummary: getDishBalanceInfo(dishCount, autoBalance, 'main'),
    dishBreakdowns,
    allItems,
    buyItems: allItems.filter((i) => i.status !== 'have'),
    haveItems: allItems.filter((i) => i.status === 'have'),
    totalCost,
    buyCost,
    savedCost,
  };
}

/**
 * Đề xuất các món ăn phù hợp nhất từ thực phẩm đang có trong Tủ lạnh Local.
 */
export function suggestRecipesFromFridge({
  allRecipes,
  fridge,
  defaultPeople = 4,
  ingredientMap,
  customPrices,
}) {
  const fridgeCount = Object.values(fridge).filter((v) => (v?.amount || 0) > 0).length;

  const scored = allRecipes.map((recipe) => {
    const analysis = analyzeRecipeAgainstFridge({
      recipe,
      servings: defaultPeople,
      dishCount: 1,
      autoBalance: false,
      fridge,
      ingredientMap,
      customPrices,
    });

    // Điểm đề xuất tổng hợp: ưu tiên nguyên liệu chính có sẵn + dùng đồ sắp hết hạn + ít tiền đi chợ thêm
    const score =
      analysis.mainMatchPercent * 1.4 +
      analysis.overallMatchPercent * 0.6 +
      analysis.expiringMatchCount * 22 -
      analysis.missingMainCount * 8 -
      Math.min(25, analysis.buyCost / 10000);

    return {
      ...analysis,
      score,
    };
  });

  scored.sort((a, b) => b.score - a.score);

  return {
    fridgeCount,
    readyToCook: scored.filter((s) => s.canCookNow || s.missingMainCount === 0),
    almostReady: scored.filter((s) => !s.canCookNow && s.missingMainCount > 0 && s.mainMatchPercent >= 40),
    ranked: scored,
  };
}

/**
 * Tự động ghép 1 Mâm cơm gia đình 3 món (Món mặn + Món canh + Món rau/gỏi)
 * tối ưu theo những gì đang có sẵn trong tủ lạnh local.
 */
export function suggestBalancedMealCombo({
  allRecipes,
  fridge,
  defaultPeople = 4,
  ingredientMap,
  customPrices,
}) {
  const { ranked } = suggestRecipesFromFridge({
    allRecipes,
    fridge,
    defaultPeople,
    ingredientMap,
    customPrices,
  });

  const bestMain = ranked.find((r) => r.recipe.mealRole === 'main') || ranked[0];
  const bestSoup = ranked.find((r) => r.recipe.mealRole === 'soup' && r.recipe.id !== bestMain?.recipe.id);
  const bestSide = ranked.find(
    (r) => r.recipe.mealRole === 'side' && r.recipe.id !== bestMain?.recipe.id && r.recipe.id !== bestSoup?.recipe.id
  );

  const comboRecipes = [bestMain, bestSoup, bestSide].filter(Boolean).map((x) => x.recipe);
  const recipeMap = Object.fromEntries(allRecipes.map((r) => [r.id, r]));

  const simulatedPlan = {
    defaultPeople,
    autoBalance: true,
    items: comboRecipes.map((r) => ({ recipeId: r.id, servings: defaultPeople })),
  };

  const aggregated = aggregateTodayPlan({
    todayPlan: simulatedPlan,
    recipeMap,
    fridge,
    ingredientMap,
    customPrices,
  });

  return {
    recipes: comboRecipes,
    aggregated,
  };
}
