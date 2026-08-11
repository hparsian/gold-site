// api/stocks.js — تابع سرورلس Vercel
// منبع واقعی: BrsApi.ir (Tsetmc/AllSymbols.php) که مستقیماً از سایت رسمی TSETMC
// (بورس اوراق بهادار تهران) دیتا می‌گیرد.
//
// ⚠️ مثل api/coins.js، ساختار دقیق فیلدهای خروجی این اندپوینت در این محیط قابل
// تست زنده نبود. TSETMC معمولاً از نام‌های کوتاه مثل l18 (نماد)، l30 (نام کامل)،
// pdv یا pl (آخرین قیمت)، pf یا pc (قیمت پایانی)، plc/pcc (درصد تغییر)، qtj
// (حجم) استفاده می‌کند و BrsApi هم طبق مستنداتش «نام‌گذاری پارامترها دقیقا
// مشابه فیلترنویسی tsetmc» است. پارسر زیر چند نام محتمل را امتحان می‌کند؛ برای
// دیباگ واقعی، /api/stocks?debug=1 را بعد از دیپلوی باز کنید.

import { fetchBrsApi, toNumber } from './lib/brsapi.js';

// نمادهایی که در سایت نمایش داده می‌شوند (دقیقاً مطابق تیکر رسمی TSETMC)
const TRACKED_SYMBOLS = [
  { key: 'foolad', symbol: 'فولاد', name: 'فولاد مبارکه اصفهان' },
  { key: 'famelli', symbol: 'فملی', name: 'ملی صنایع مس ایران' },
  { key: 'fares', symbol: 'فارس', name: 'صنایع پتروشیمی خلیج فارس' },
  { key: 'shasta', symbol: 'شستا', name: 'سرمایه‌گذاری تامین اجتماعی' },
  { key: 'shepna', symbol: 'شپنا', name: 'پالایش نفت اصفهان' },
  { key: 'vebmellat', symbol: 'وبملت', name: 'بانک ملت' },
  { key: 'khodro', symbol: 'خودرو', name: 'ایران خودرو' },
  { key: 'khasapa', symbol: 'خساپا', name: 'سایپا' },
  { key: 'ahrom', symbol: 'اهرم', name: 'صندوق اهرمی کاریزما' },
  { key: 'palayesh', symbol: 'پالایش', name: 'صندوق پالایشی یکم' },
];

function firstDefined(obj, fields) {
  for (const f of fields) {
    if (obj[f] !== undefined && obj[f] !== null && obj[f] !== '') return obj[f];
  }
  return undefined;
}

function findSymbolArray(node, found = []) {
  if (Array.isArray(node)) {
    const looksLikeSymbols = node.length > 0 && node.some(
      (item) => item && typeof item === 'object' && (item.l18 || item.symbol || item.name)
    );
    if (looksLikeSymbols) found.push(node);
    else node.forEach((item) => findSymbolArray(item, found));
  } else if (node && typeof node === 'object') {
    Object.values(node).forEach((v) => findSymbolArray(v, found));
  }
  return found;
}

export default async function handler(req, res) {
  res.setHeader('Cache-Control', 's-maxage=180, stale-while-revalidate=360');

  try {
    const raw = await fetchBrsApi('Tsetmc/AllSymbols.php');

    if (req.query?.debug === '1') {
      return res.status(200).json({ debug: true, raw });
    }

    const arrays = findSymbolArray(raw);
    const allItems = arrays.flat();

    const symbols = [];
    for (const tracked of TRACKED_SYMBOLS) {
      const match = allItems.find((item) => {
        const ticker = firstDefined(item, ['l18', 'symbol', 'name_short']);
        return ticker && String(ticker).trim() === tracked.symbol;
      });
      if (!match) continue;

      const finalPrice = toNumber(firstDefined(match, ['pf', 'pc', 'finalPrice', 'closingPrice']));
      const lastPrice = toNumber(firstDefined(match, ['pl', 'pdv', 'lastPrice']));
      const changePercent = toNumber(firstDefined(match, ['plc', 'pcc', 'changePercent', 'plp']));
      const volume = toNumber(firstDefined(match, ['qtj', 'tvol', 'volume']));
      const valueToman = toNumber(firstDefined(match, ['qtc', 'tval', 'value']));

      if (finalPrice === null) continue;

      symbols.push({
        key: tracked.key,
        symbol: tracked.symbol,
        name: tracked.name,
        finalPrice,
        lastPrice: lastPrice ?? finalPrice,
        changePercent: changePercent ?? 0,
        volume: volume ?? null,
        valueToman: valueToman ?? null,
      });
    }

    return res.status(200).json({
      symbols,
      source: 'brsapi-tsetmc-live',
      timestamp: new Date().toISOString(),
      note: symbols.length === 0
        ? 'هیچ نمادی شناسایی نشد — ساختار خروجی TSETMC را با /api/stocks?debug=1 بررسی کنید.'
        : undefined,
    });
  } catch (error) {
    return res.status(200).json({
      symbols: [],
      source: 'error',
      error: error.message,
      timestamp: new Date().toISOString(),
    });
  }
}
