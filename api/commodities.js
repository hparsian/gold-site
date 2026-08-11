// api/commodities.js — تابع سرورلس Vercel
// منبع واقعی: BrsApi.ir (IME/Physical.php) که آمار معاملات فیزیکی بورس کالای
// ایران (ime.co.ir) را برمی‌گرداند — یعنی همان مرجع رسمی برای میلگرد، سیمان،
// قیر و محصولات پتروشیمی.
//
// ⚠️ بورس کالا فقط روزهای کاری معامله دارد و هر کالا هر روز عرضه نمی‌شود؛ اگر
// برای یک ردیف داده‌ای برای «امروز» نبود، طبیعی است — به‌جای حدس زدن قیمت،
// آخرین قیمت معامله‌شده را با تاریخ واقعی آن نمایش بده (این کار را در سمت
// فرانت‌اند هم باید رعایت کرد، نه اینکه با یک عدد ساختگی پر شود).
// ساختار دقیق فیلدها هم مثل بقیه‌ی اندپوینت‌های BrsApi اینجا تست زنده نشده؛
// برای دیباگ /api/commodities?debug=1 را بعد از دیپلوی ببینید.

import { fetchBrsApi, toNumber } from './lib/brsapi.js';

// کلیدواژه‌های فارسی دقیقاً منطبق با ردیف‌های فعلی سایت (marketData.js)
const COMMODITY_KEYWORDS = {
  ironAndSteel: [
    { key: 'rebar_14_esf', match: ['میلگرد', 'ذوب آهن'] },
    { key: 'rebar_16_neysh', match: ['میلگرد', 'نیشابور'] },
    { key: 'beam_16_esf', match: ['تیرآهن', 'ذوب آهن'] },
    { key: 'sheet_black_2mm', match: ['ورق سیاه', 'فولاد مبارکه'] },
  ],
  cement: [
    { key: 'cement_tehran_bag', match: ['سیمان', 'تهران'] },
    { key: 'cement_bulk_tehran', match: ['سیمان فله'] },
  ],
  bitumen: [
    { key: 'bitumen_60_70_bulk', match: ['قیر 60/70', 'قیر ۶۰/۷۰', 'قیر 60'] },
    { key: 'bitumen_85_100_bulk', match: ['قیر 85/100', 'قیر ۸۵/۱۰۰'] },
  ],
  petrochemicals: [
    { key: 'hdpe_film_5110', match: ['پلی اتیلن سنگین', 'HDPE'] },
    { key: 'pp_textile_z30s', match: ['پلی پروپیلن', 'PP'] },
    { key: 'pvc_s65_arvand', match: ['پی وی سی', 'PVC'] },
  ],
};

function findRowArrays(node, found = []) {
  if (Array.isArray(node)) {
    const looksLikeRows = node.length > 0 && node.some(
      (item) => item && typeof item === 'object' &&
        (item.commodity_name || item.name || item.symbol_name || item.title)
    );
    if (looksLikeRows) found.push(node);
    else node.forEach((item) => findRowArrays(item, found));
  } else if (node && typeof node === 'object') {
    Object.values(node).forEach((v) => findRowArrays(v, found));
  }
  return found;
}

function extractName(item) {
  return item.commodity_name || item.name || item.symbol_name || item.title || '';
}

function extractPrice(item) {
  return toNumber(item.price ?? item.weighted_avg_price ?? item.last_price ?? item.value);
}

function extractDate(item) {
  return item.date || item.trade_date || item.contract_date || null;
}

export default async function handler(req, res) {
  res.setHeader('Cache-Control', 's-maxage=600, stale-while-revalidate=1200');

  try {
    const raw = await fetchBrsApi('IME/Physical.php');

    if (req.query?.debug === '1') {
      return res.status(200).json({ debug: true, raw });
    }

    const arrays = findRowArrays(raw);
    const allItems = arrays.flat();

    const result = {};
    for (const [category, keywordList] of Object.entries(COMMODITY_KEYWORDS)) {
      result[category] = [];
      for (const kw of keywordList) {
        const match = allItems.find((item) => {
          const name = extractName(item);
          return kw.match.every((part) => name.includes(part));
        });
        if (!match) continue;
        const price = extractPrice(match);
        if (price === null) continue;
        result[category].push({
          key: kw.key,
          name: extractName(match),
          price,
          unit: 'تومان',
          tradeDate: extractDate(match),
        });
      }
    }

    const totalFound = Object.values(result).reduce((sum, arr) => sum + arr.length, 0);

    return res.status(200).json({
      commodities: result,
      source: 'brsapi-ime-live',
      timestamp: new Date().toISOString(),
      note: totalFound === 0
        ? 'هیچ ردیفی شناسایی نشد — یا بازار امروز تعطیل بوده، یا ساختار خروجی تغییر کرده؛ /api/commodities?debug=1 را بررسی کنید.'
        : undefined,
    });
  } catch (error) {
    return res.status(200).json({
      commodities: {},
      source: 'error',
      error: error.message,
      timestamp: new Date().toISOString(),
    });
  }
}
