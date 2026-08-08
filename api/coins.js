// تابع سرورلس Vercel — قیمت سکه و طلای داخلی رو سمت سرور می‌گیره
// (سمت مرورگر به‌خاطر CORS این کار امکان‌پذیر نیست)
//
// ⚠️ نکته مهم: طرح این پارسر «تدافعی» نوشته شده چون ساختار دقیق JSON این
// سرویس در این محیط قابل تست نبود (بدون دسترسی به اینترنت زنده). اگر بعد
// از دیپلوی روی Vercel چیزی درست نمایش داده نشد، خروجی این endpoint رو
// (مثلاً از طریق /api/coins?debug=1) برام بفرست تا پارسر رو دقیق تنظیم کنم.

const SOURCE_URL = 'https://brsapi.ir/FreeTsetmcBourseApi/Api_Free_Gold_Currency_v2.json';

// کلیدواژه‌هایی که برای شناسایی نوع هر آیتم (سکه/طلای داخلی) استفاده می‌شن
const COIN_KEYWORDS = [
  { key: 'emami', label: 'سکه امامی', match: ['امامی'] },
  { key: 'azadi', label: 'سکه بهار آزادی', match: ['بهار آزادی', 'بهار ازادی'] },
  { key: 'half', label: 'نیم سکه', match: ['نیم سکه', 'نیم‌سکه'] },
  { key: 'quarter', label: 'ربع سکه', match: ['ربع سکه'] },
  { key: 'gerami', label: 'سکه گرمی', match: ['سکه گرمی', 'سکه یک گرمی', 'گرمی'] },
  { key: 'gold18', label: 'طلای ۱۸ عیار (گرم)', match: ['طلای 18', 'طلای ۱۸', '18 عیار', '۱۸ عیار'] },
  { key: 'gold24', label: 'طلای ۲۴ عیار (گرم)', match: ['طلای 24', 'طلای ۲۴', '24 عیار', '۲۴ عیار'] },
  { key: 'goldMelted', label: 'طلای آب‌شده نقدی', match: ['آب شده', 'آب‌شده', 'ابشده'] },
];

// داده‌های نمونه برای زمانی که سرویس در دسترس نباشد
const mockCoins = [
  { key: 'emami', name: 'سکه امامی', price: 385000000, unit: 'تومان' },
  { key: 'azadi', name: 'سکه بهار آزادی', price: 370000000, unit: 'تومان' },
  { key: 'half', name: 'نیم سکه', price: 195000000, unit: 'تومان' },
  { key: 'quarter', name: 'ربع سکه', price: 110000000, unit: 'تومان' },
  { key: 'gerami', name: 'سکه گرمی', price: 45000000, unit: 'تومان' },
  { key: 'gold18', name: 'طلای ۱۸ عیار (گرم)', price: 6800000, unit: 'تومان' },
];

// هر مقدار متنی/عددی رو به عدد خالص تبدیل می‌کند (کاما و فاصله رو حذف می‌کند)
function toNumber(val) {
  if (typeof val === 'number') return val;
  if (typeof val === 'string') {
    const n = Number(val.replace(/[,،\s]/g, ''));
    return Number.isFinite(n) ? n : null;
  }
  return null;
}

// به‌صورت بازگشتی در کل ساختار JSON دنبال آرایه‌هایی می‌گردد که شبیه
// «نرخ‌ها» هستند (هر آیتم یک name/title و یک price/value دارد)
function findRateArrays(node, found = []) {
  if (Array.isArray(node)) {
    const looksLikeRates = node.length > 0 && node.every(
      (item) => item && typeof item === 'object' &&
        (item.name || item.name_fa || item.title || item.symbol) &&
        (item.price !== undefined || item.value !== undefined || item.p !== undefined)
    );
    if (looksLikeRates) found.push(node);
    else node.forEach((item) => findRateArrays(item, found));
  } else if (node && typeof node === 'object') {
    Object.values(node).forEach((v) => findRateArrays(v, found));
  }
  return found;
}

function extractName(item) {
  return item.name || item.name_fa || item.title || item.symbol || '';
}

function extractPrice(item) {
  return toNumber(item.price ?? item.value ?? item.p);
}

function categorize(items) {
  const results = [];
  for (const item of items) {
    const name = extractName(item);
    if (!name) continue;
    const match = COIN_KEYWORDS.find((k) => k.match.some((kw) => name.includes(kw)));
    if (!match) continue;
    const price = extractPrice(item);
    if (price === null) continue;
    results.push({ key: match.key, name: match.label, price, unit: 'تومان' });
  }
  // حذف موارد تکراری (اگر یک کلیدواژه چند بار مچ شد، اولین مورد نگه داشته می‌شود)
  const seen = new Set();
  return results.filter((r) => {
    if (seen.has(r.key)) return false;
    seen.add(r.key);
    return true;
  });
}

export default async function handler(req, res) {
  res.setHeader('Cache-Control', 's-maxage=300, stale-while-revalidate=600');

  try {
    const response = await fetch(SOURCE_URL, {
      headers: { 'User-Agent': 'Mozilla/5.0 (compatible; GoldSiteBot/1.0)' },
    });

    if (!response.ok) throw new Error(`منبع بیرونی خطا داد: ${response.status}`);

    const raw = await response.json();

    if (req.query?.debug === '1') {
      // برای دیباگ سریع ساختار واقعی JSON (فقط وقتی صریحاً درخواست بشه)
      return res.status(200).json({ debug: true, raw });
    }

    const rateArrays = findRateArrays(raw);
    const allItems = rateArrays.flat();
    let items = categorize(allItems);

    if (items.length === 0) {
      // اگه پارسر تدافعی چیزی پیدا نکرد، برمی‌گردیم به داده نمونه
      // تا سایت خراب نشه، ولی این وضعیت رو علامت می‌زنیم
      return res.status(200).json({
        items: mockCoins,
        source: 'mock-fallback',
        note: 'ساختار JSON منبع خارجی شناسایی نشد؛ نیاز به تنظیم پارسر دارد.',
        timestamp: new Date().toISOString(),
      });
    }

    return res.status(200).json({
      items,
      source: 'brsapi',
      timestamp: new Date().toISOString(),
    });
  } catch (error) {
    return res.status(200).json({
      items: mockCoins,
      source: 'mock',
      error: error.message,
      timestamp: new Date().toISOString(),
    });
  }
}
