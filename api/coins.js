// api/coins.js — تابع سرورلس Vercel
// منبع واقعی: BrsApi.ir (Market/Gold_Currency_Pro.php) — سکه، طلای داخلی، ارز و
// فلزات جهانی را همزمان برمی‌گرداند. سمت سرور فراخوانی می‌شود چون هم برای دور
// زدن CORS لازم است و هم کلید API را از دید مرورگر مخفی نگه می‌دارد.
//
// ⚠️ نکته صداقت فنی: ساختار دقیق JSON این سرویس در این محیط قابل تست زنده نبود
// (بدون دسترسی اینترنتی مستقیم به BrsApi از سندباکس توسعه). پارسر زیر «تدافعی»
// نوشته شده: به‌جای فرض‌کردن یک شکل ثابت، دنبال آرایه‌هایی می‌گردد که ساختار
// «name + price» دارند و با کلیدواژه فارسی مچ می‌کند. برای دیباگ واقعی بعد از
// دیپلوی، آدرس /api/coins?debug=1 را باز کنید تا JSON خام سرویس را ببینید — اگر
// چیزی درست نمایش داده نشد، همان خروجی debug مبنای اصلاح پارسر خواهد بود.

import { fetchBrsApi, toNumber, findRateArrays, isUsingDemoKey } from './lib/brsapi.js';

const COIN_KEYWORDS = [
  { key: 'emami', label: 'سکه امامی', match: ['امامی'] },
  { key: 'azadi', label: 'سکه بهار آزادی', match: ['بهار آزادی', 'بهار ازادی'] },
  { key: 'half', label: 'نیم سکه', match: ['نیم سکه', 'نیم‌سکه'] },
  { key: 'quarter', label: 'ربع سکه', match: ['ربع سکه'] },
  { key: 'gerami', label: 'سکه گرمی', match: ['سکه گرمی', 'سکه یک گرمی', 'گرمی'] },
  { key: 'gold18', label: 'طلای ۱۸ عیار (گرم)', match: ['طلای 18', 'طلای ۱۸', '18 عیار', '۱۸ عیار'] },
  { key: 'gold24', label: 'طلای ۲۴ عیار (گرم)', match: ['طلای 24', 'طلای ۲۴', '24 عیار', '۲۴ عیار'] },
  { key: 'goldMelted', label: 'مظنه طلا (مثقال)', match: ['مثقال', 'آب شده', 'آب‌شده', 'ابشده'] },
];

const CURRENCY_KEYWORDS = [
  { key: 'USD_FREE', label: 'دلار آمریکا (بازار آزاد)', match: ['دلار امریکا', 'دلار آمریکا', 'usd'], exclude: ['نیما', 'سنا', 'حواله'] },
  { key: 'EUR', label: 'یورو', match: ['یورو', 'eur'] },
  { key: 'GBP', label: 'پوند انگلیس', match: ['پوند', 'gbp'] },
  { key: 'AED', label: 'درهم امارات', match: ['درهم', 'aed'] },
  { key: 'TRY', label: 'لیر ترکیه', match: ['لیر ترکیه', 'try'] },
  { key: 'CAD', label: 'دلار کانادا', match: ['دلار کانادا', 'cad'] },
  { key: 'AUD', label: 'دلار استرالیا', match: ['دلار استرالیا', 'aud'] },
  { key: 'CNY', label: 'یوان چین', match: ['یوان', 'cny'] },
  { key: 'IQD', label: 'دینار عراق', match: ['دینار عراق', 'iqd'] },
];

const METAL_KEYWORDS = [
  { key: 'XAU', label: 'انس طلای جهانی', match: ['انس طلا', 'انس جهانی طلا', 'xauusd', 'xau'] },
  { key: 'XAG', label: 'انس نقره جهانی', match: ['انس نقره', 'xagusd', 'xag'] },
];

function toNumberSafe(val) {
  return toNumber(val);
}

function extractName(item) {
  return item.name || item.name_fa || item.title || item.symbol || item.l30 || item.l18 || '';
}

function extractPrice(item) {
  return toNumberSafe(item.price ?? item.value ?? item.p ?? item.pl ?? item.pf);
}

function categorize(items, keywordList) {
  const results = [];
  for (const item of items) {
    const rawName = extractName(item);
    if (!rawName) continue;
    const name = rawName.toLowerCase();
    const match = keywordList.find((k) => {
      const hit = k.match.some((kw) => name.includes(kw.toLowerCase()));
      const excluded = k.exclude?.some((kw) => name.includes(kw.toLowerCase()));
      return hit && !excluded;
    });
    if (!match) continue;
    const price = extractPrice(item);
    if (price === null) continue;
    results.push({ key: match.key, name: match.label, price, unit: 'تومان' });
  }
  const seen = new Set();
  return results.filter((r) => {
    if (seen.has(r.key)) return false;
    seen.add(r.key);
    return true;
  });
}

export default async function handler(req, res) {
  res.setHeader('Cache-Control', 's-maxage=180, stale-while-revalidate=360');

  try {
    const raw = await fetchBrsApi('Market/Gold_Currency_Pro.php');

    if (req.query?.debug === '1') {
      return res.status(200).json({ debug: true, usingDemoKey: isUsingDemoKey(), raw });
    }

    const rateArrays = findRateArrays(raw);
    const allItems = rateArrays.flat();

    const coins = categorize(allItems, COIN_KEYWORDS);
    const currencies = categorize(allItems, CURRENCY_KEYWORDS);
    const metals = categorize(allItems, METAL_KEYWORDS);

    return res.status(200).json({
      coins,
      currencies,
      metals,
      source: 'brsapi-live',
      usingDemoKey: isUsingDemoKey(),
      timestamp: new Date().toISOString(),
      note: coins.length === 0
        ? 'هیچ آیتمی از خروجی BrsApi شناسایی نشد — ساختار JSON احتمالاً تغییر کرده؛ /api/coins?debug=1 را بررسی کنید.'
        : undefined,
    });
  } catch (error) {
    return res.status(200).json({
      coins: [],
      currencies: [],
      metals: [],
      source: 'error',
      error: error.message,
      timestamp: new Date().toISOString(),
    });
  }
}
