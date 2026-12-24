/**
 * Bộ máy tính định lượng thông minh theo:
 * 1) Số người ăn từng món (servings)
 * 2) Số món nấu trong ngày (dishCount) → tự động cân đối định lượng vừa đủ, tránh nấu thừa.
 * 3) Tính toán đơn giá & thành tiền VNĐ chính xác.
 */

export function getDishBalanceInfo(dishCount, autoBalance = true, mealRole = 'main') {
  const count = Math.max(1, Number(dishCount) || 1);
  if (!autoBalance || count <= 1) {
    return {
      factor: 1,
      percent: 100,
      label: count <= 1 ? 'Nấu 1 món (100% khẩu phần)' : 'Đang tắt tự cân đối (100%)',
    };
  }

  // Bảng hệ số cân đối thực tế mâm cơm gia đình Việt
  // Khi nấu nhiều món cùng bữa, lượng tiêu thụ trên mỗi món giảm dần để vừa đủ no và không dư thừa.
  const baseTable = {
    1: 1.0,
    2: 0.85,
    3: 0.72,
    4: 0.62,
  };
  let factor = baseTable[count] ?? 0.55;

  // Món canh thường giữ lượng nước & rau ổn định hơn một chút
  if (mealRole === 'soup') {
    factor = Math.max(0.7, Math.min(1, factor + 0.08));
  }
  // Món ăn đơn (Phở, Bún, Mì...) nếu vẫn đi kèm món phụ thì giảm nhẹ hơn
  if (mealRole === 'one_bowl' && count === 2) {
    factor = 0.88;
  }

  const percent = Math.round(factor * 100);
  return {
    factor,
    percent,
    label: `${count} món hôm nay → tự cân đối ${percent}% khẩu phần/món`,
  };
}

export function scaleAmount(baseAmount, baseServings, targetServings, balanceFactor, unit) {
  const raw = (baseAmount / (baseServings || 2)) * targetServings * balanceFactor;
  return roundSmartAmount(raw, unit);
}

export function roundSmartAmount(raw, unit) {
  if (!Number.isFinite(raw) || raw <= 0) return 0;

  if (unit === 'quả' || unit === 'ổ') {
    if (raw < 0.75) return 0.5;
    return Math.round(raw * 2) / 2;
  }
  if (unit === 'gói') {
    if (raw < 0.75) return 0.5;
    return Math.round(raw * 2) / 2;
  }
  // g, ml
  if (raw >= 100) return Math.round(raw / 5) * 5;
  if (raw >= 20) return Math.round(raw / 5) * 5;
  if (raw >= 5) return Math.round(raw);
  return Math.max(1, Math.round(raw));
}

export function formatAmount(amount, unit) {
  if (!Number.isFinite(amount) || amount <= 0) return `0 ${unit}`;
  if ((unit === 'g' || unit === 'ml') && amount >= 1000) {
    const kg = amount / 1000;
    const formatted = Number.isInteger(kg) ? String(kg) : kg.toFixed(2).replace(/\.?0+$/, '');
    return `${formatted} ${unit === 'g' ? 'kg' : 'lít'}`;
  }
  const numStr = Number.isInteger(amount)
    ? amount.toLocaleString('vi-VN')
    : amount.toFixed(1).replace(/\.0$/, '').replace('.', ',');
  return `${numStr} ${unit}`;
}

export function getEffectivePricePerRef(ingredient, customPrices = {}) {
  const custom = customPrices[ingredient.id];
  if (typeof custom === 'number' && custom >= 0) return custom;
  return ingredient.pricePerRef || 0;
}

export function getUnitPriceDisplay(ingredient, customPrices = {}) {
  const price = getEffectivePricePerRef(ingredient, customPrices);
  const ref = ingredient.refAmount || 1;
  let refText = `${ref} ${ingredient.unit}`;
  if (ingredient.unit === 'g' && ref === 1000) refText = 'kg';
  else if (ingredient.unit === 'ml' && ref === 1000) refText = 'lít';
  else if (ref === 1) refText = ingredient.unit;
  return `${formatVND(price)} / ${refText}`;
}

export function calculateCost(ingredient, amount, customPrices = {}) {
  if (!ingredient || !amount || amount <= 0) return 0;
  const price = getEffectivePricePerRef(ingredient, customPrices);
  const raw = (amount / (ingredient.refAmount || 1)) * price;
  if (raw <= 0) return 0;
  if (raw < 500) return Math.max(100, Math.round(raw / 100) * 100);
  return Math.round(raw / 500) * 500;
}

export function formatVND(value) {
  const v = Math.round(Number(value) || 0);
  return `${v.toLocaleString('vi-VN')}đ`;
}
