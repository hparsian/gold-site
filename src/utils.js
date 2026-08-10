// تبدیل اعداد انگلیسی به فارسی
export const toPersian = (num) => {
  if (num === null || num === undefined) return '';
  const persianDigits = ['۰', '۱', '۲', '۳', '۴', '۵', '۶', '۷', '۸', '۹'];
  return String(num).replace(/\d/g, (digit) => persianDigits[digit]);
};

// تبدیل اعداد با جدا کننده هزار + فارسی
export const formatPrice = (num, decimals = 0) => {
  if (num === null || num === undefined || isNaN(num)) return '-';
  
  const formatted = Number(num).toLocaleString('fa-IR', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals
  });
  
  return formatted;
};

// فرمت دهی اعداد فارسی با جداکننده
export const formatNumber = (num, decimals = 0) => {
  if (num === null || num === undefined || isNaN(num)) return '۰';
  return Number(num).toLocaleString('fa-IR', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals
  });
};

// فرمت دهی اعداد انگلیسی برای کدهای فنی
export const formatNumberEn = (num, decimals = 2) => {
  if (num === null || num === undefined || isNaN(num)) return '0';
  return Number(num).toLocaleString('en-US', {
    minimumFractionDigits: 0,
    maximumFractionDigits: decimals
  });
};

// فرمت درصد با علامت
export const formatPercent = (percent) => {
  if (percent === null || percent === undefined || isNaN(percent)) return '۰٪';
  const sign = percent > 0 ? '+' : percent < 0 ? '-' : '';
  const absVal = Math.abs(percent).toLocaleString('fa-IR', {
    minimumFractionDigits: 1,
    maximumFractionDigits: 2
  });
  return `${sign}${absVal}٪`;
};

// محاسبات دقیق حباب سکه بر اساس فرمول اتحادیه طلا و جواهر
// انس جهانی بر حسب دلار، دلار آزاد بر حسب تومان
export const COIN_SPECIFICATIONS = {
  emami: {
    key: 'emami',
    name: 'سکه امامی (طرح جدید)',
    weight: 8.133,
    fineness: 0.900, // عیار ۲۱.۶
    mintCost: 35000, // هزینه ضرب تقریبی بانک مرکزی به تومان
  },
  azadi: {
    key: 'azadi',
    name: 'سکه بهار آزادی (طرح قدیم)',
    weight: 8.133,
    fineness: 0.900,
    mintCost: 30000,
  },
  half: {
    key: 'half',
    name: 'نیم سکه بهار آزادی',
    weight: 4.0665,
    fineness: 0.900,
    mintCost: 25000,
  },
  quarter: {
    key: 'quarter',
    name: 'ربع سکه بهار آزادی',
    weight: 2.03325,
    fineness: 0.900,
    mintCost: 20000,
  },
  gerami: {
    key: 'gerami',
    name: 'سکه یک گرمی',
    weight: 1.016,
    fineness: 0.900,
    mintCost: 15000,
  },
};

// محاسبه ارزش ذاتی و حباب سکه
export const calculateCoinBubble = (coinKey, marketPriceToman, goldOunceUsd, freeUsdRateToman) => {
  const spec = COIN_SPECIFICATIONS[coinKey];
  if (!spec || !marketPriceToman || !goldOunceUsd || !freeUsdRateToman) {
    return {
      intrinsicValue: 0,
      bubbleAmount: 0,
      bubblePercent: 0,
      riskLevel: 'unknown',
    };
  }

  const TROY_OUNCE_GRAMS = 31.1034768;
  // ارزش هر گرم طلای ۲۴ عیار به دلار
  const goldPerGramUsd = goldOunceUsd / TROY_OUNCE_GRAMS;
  // ارزش هر گرم طلای ۲۴ عیار به تومان
  const goldPerGramToman = goldPerGramUsd * freeUsdRateToman;
  // ارزش طلای به کار رفته در سکه (با عیار 900)
  const intrinsicGoldValue = spec.weight * spec.fineness * goldPerGramToman;
  // ارزش ذاتی کل سکه با هزینه ضرب
  const intrinsicValue = Math.round(intrinsicGoldValue + spec.mintCost);

  // حباب به تومان و درصد
  const bubbleAmount = Math.round(marketPriceToman - intrinsicValue);
  const bubblePercent = intrinsicValue > 0 ? ((bubbleAmount / intrinsicValue) * 100) : 0;

  let riskLevel = 'normal'; // low, normal, high, extreme
  if (bubblePercent < 5) riskLevel = 'low';
  else if (bubblePercent < 15) riskLevel = 'normal';
  else if (bubblePercent < 25) riskLevel = 'high';
  else riskLevel = 'extreme';

  return {
    intrinsicValue,
    bubbleAmount,
    bubblePercent: parseFloat(bubblePercent.toFixed(2)),
    riskLevel,
    goldPerGramToman: Math.round(goldPerGramToman),
  };
};

// محاسبه‌گر فاکتور طلا (طبق قانون جدید مالیات بر ارزش افزوده طلا)
export const calculateGoldInvoice = ({
  weightGrams = 1,
  gold18PriceToman = 3650000,
  ojratValue = 10, // می‌تواند درصدی یا تومانی باشد
  ojratType = 'percent', // 'percent' یا 'fixed'
  profitPercent = 7, // ۷ درصد سود استاندارد اتحادیه
  taxPercent = 9, // ۹ درصد مالیات بر ارزش افزوده طبق قانون جدید (فقط روی اجرت و سود)
}) => {
  const weight = Math.max(0, Number(weightGrams) || 0);
  const goldPrice = Math.max(0, Number(gold18PriceToman) || 0);
  
  // ۱. قیمت طلای خام
  const rawGoldCost = Math.round(weight * goldPrice);

  // ۲. مبلغ اجرت ساخت
  let ojratCost = 0;
  if (ojratType === 'percent') {
    ojratCost = Math.round(rawGoldCost * (Number(ojratValue) / 100));
  } else {
    ojratCost = Math.round(weight * Number(ojratValue));
  }

  // ۳. سود طلافروش (روی طلای خام + اجرت)
  const profitCost = Math.round((rawGoldCost + ojratCost) * (Number(profitPercent) / 100));

  // ۴. مالیات بر ارزش افزوده (طبق قانون جدید مجلس، فقط روی اجرت + سود اعمال می‌شود، نه اصل طلا!)
  const taxableBase = ojratCost + profitCost;
  const taxCost = Math.round(taxableBase * (Number(taxPercent) / 100));

  // ۵. قیمت نهایی پرداختی
  const totalPayable = rawGoldCost + ojratCost + profitCost + taxCost;
  const finalPricePerGram = weight > 0 ? Math.round(totalPayable / weight) : 0;

  return {
    rawGoldCost,
    ojratCost,
    profitCost,
    taxCost,
    totalPayable,
    finalPricePerGram,
    taxSavedComparedToOldLaw: Math.round(rawGoldCost * (Number(taxPercent) / 100)), // پس‌انداز مشتری با قانون جدید
  };
};

// تبدیل مظنه / مثقال طلا به گرم طلای ۱۸ عیار و برعکس
export const MESGHAL_GRAMS = 4.6083; // هر مثقال ۴.۶۰۸۳ گرم طلای ۱۷ عیار (مظنه تهران)
export const GOLD_17_TO_18_FACTOR = 750 / 705; // تبدیل عیار ۷۰۵ (مظنه) به ۷۵۰ (۱۸ عیار)

export const mesghalToGram18 = (mesghalPriceToman) => {
  if (!mesghalPriceToman) return 0;
  // یک مثقال طلای ۱۷ عیار / ۴.۶۰۸۳ = یک گرم طلای ۱۷ عیار
  // ضرب در (۷۵۰ / ۷۰۵) = یک گرم طلای ۱۸ عیار
  return Math.round((mesghalPriceToman / MESGHAL_GRAMS) * (750 / 705));
};

export const gram18ToMesghal = (gram18PriceToman) => {
  if (!gram18PriceToman) return 0;
  return Math.round((gram18PriceToman * MESGHAL_GRAMS) * (705 / 750));
};

// تاریخ شمسی استاندارد
const div = (a, b) => Math.trunc(a / b);
const mod = (a, b) => a - Math.trunc(a / b) * b;

const g2d = (gy, gm, gd) => {
  let d = div((gy + div(gm - 8, 6) + 100100) * 1461, 4)
    + div(153 * mod(gm + 9, 12) + 2, 5)
    + gd - 34840408;
  d = d - div(div(gy + 100100 + div(gm - 8, 6), 100) * 3, 4) + 752;
  return d;
};

const jalCal = (jy) => {
  const breaks = [-61, 9, 38, 199, 426, 686, 756, 818, 1111, 1181, 1210, 1635, 2060, 2097, 2192, 2262, 2324, 2394, 2456, 3178];
  const bl = breaks.length;
  const gy = jy + 621;
  let leapJ = -14;
  let jp = breaks[0];
  let jm, jump, n, leap;

  for (let i = 1; i < bl; i += 1) {
    jm = breaks[i];
    jump = jm - jp;
    if (jy < jm) break;
    leapJ = leapJ + div(jump, 33) * 8 + div(mod(jump, 33), 4);
    jp = jm;
  }
  n = jy - jp;
  leapJ = leapJ + div(n, 33) * 8 + div(mod(n, 33) + 3, 4);
  if (mod(jump, 33) === 4 && jump - n === 4) leapJ += 1;

  const leapG = div(gy, 4) - div((div(gy, 100) + 1) * 3, 4) - 150;
  const march = 20 + leapJ - leapG;

  if (jump - n < 6) n = n - jump + div(jump, 33) * 33;
  leap = mod(mod(n + 1, 33) - 1, 4);
  if (leap === -1) leap = 4;

  return { leap, march };
};

const d2gYear = (jdn) => {
  let j = 4 * jdn + 139361631;
  j = j + div(div(4 * jdn + 183187720, 146097) * 3, 4) * 4 - 3908;
  const i = div(mod(j, 1461), 4) * 5 + 308;
  const gm = mod(div(i, 153), 12) + 1;
  return div(j, 1461) - 100100 + div(8 - gm, 6);
};

export const toJalali = (date = new Date()) => {
  const jdn = g2d(date.getFullYear(), date.getMonth() + 1, date.getDate());
  const gy = d2gYear(jdn);
  const r = jalCal(gy - 621);
  const jdn1f = g2d(gy, 3, r.march);
  let jy = gy - 621;
  let k = jdn - jdn1f;
  let jm, jd;

  if (k >= 0) {
    if (k <= 185) {
      jm = 1 + div(k, 31);
      jd = mod(k, 31) + 1;
      return { year: jy, month: jm, day: jd };
    }
    k -= 186;
  } else {
    jy -= 1;
    k += 179;
    if (r.leap === 1) k += 1;
  }
  jm = 7 + div(k, 30);
  jd = mod(k, 30) + 1;

  return { year: jy, month: jm, day: jd };
};

export const formatJalaliDate = (date = new Date()) => {
  const jalali = toJalali(date);
  const months = ['فروردین', 'اردیبهشت', 'خرداد', 'تیر', 'مرداد', 'شهریور', 'مهر', 'آبان', 'آذر', 'دی', 'بهمن', 'اسفند'];
  const days = ['یکشنبه', 'دوشنبه', 'سه‌شنبه', 'چهارشنبه', 'پنج‌شنبه', 'جمعه', 'شنبه'];
  
  const dayName = days[date.getDay()];
  const monthName = months[jalali.month - 1];
  return `${dayName}، ${toPersian(jalali.day)} ${monthName} ${toPersian(jalali.year)}`;
};

export const formatTime = (date = new Date()) => {
  return date.toLocaleTimeString('fa-IR', {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit'
  });
};
