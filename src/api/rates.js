// src/api/rates.js
// این فایل دیگر هیچ فرمول ساختگی برای محاسبه‌ی «حباب سکه» ندارد. نسخه‌ی قبلی
// قیمت سکه را با ضرب‌کردن ارزش ذاتی در ضرایب دلبخواهی (۱٫۲۸، ۱٫۱۷ و...) حدس
// می‌زد که دقیقاً همان چیزی است که نباید انجام شود. الان همه‌چیز از /api/coins
// (که خودش از BrsApi.ir زنده می‌خواند) می‌آید — اگر سرویس در دسترس نبود، به‌جای
// یک عدد ساختگی، مقدار مرجع قدیمی با source: 'reference-stale' برمی‌گردد تا در
// UI به‌وضوح «غیر لحظه‌ای» علامت‌گذاری شود.

// مقادیر مرجع فقط برای زمانی که همه‌ی APIها همزمان از کار بیفتند (fallback نهایی)
// تاریخ ثبت این مقادیر: ۱۸ مرداد ۱۴۰۵ / ۹ اوت ۲۰۲۶ — منبع: TGJU.org و Investing.com
const REFERENCE_RATES = {
  metals: { XAU: 4450, XAG: 65.5, XPT: 0, XPD: 0 },
  currencies: {
    USD: 1, EUR: 1.08, GBP: 1.25, IRR: 1864000, AED: 3.6725,
    TRY: 41.5, JPY: 150, CHF: 0.88, CAD: 1.37, AUD: 1.53, CNY: 7.2,
  },
  crypto: { BTC: 65000, ETH: 1910, USDT: 1.0, BNB: 850, SOL: 165, XRP: 2.9, TON: 2.9, DOGE: 0.19 },
  coins: [
    { key: 'emami', name: 'سکه امامی', price: 187040000, unit: 'تومان' },
    { key: 'azadi', name: 'سکه بهار آزادی', price: 183800000, unit: 'تومان' },
    { key: 'half', name: 'نیم سکه', price: 96400000, unit: 'تومان' },
    { key: 'quarter', name: 'ربع سکه', price: 53300000, unit: 'تومان' },
    { key: 'gerami', name: 'سکه گرمی', price: 28200000, unit: 'تومان' },
    { key: 'gold18', name: 'طلای ۱۸ عیار (گرم)', price: 18846000, unit: 'تومان' },
  ],
};

// آدرس نسبی /api/... روی Vercel به تابع سرورلس متناظر می‌رسد (بدون مشکل CORS
// چون هم فرانت و هم API روی یک دامنه سرو می‌شوند)
async function fetchJson(url, timeoutMs = 6000) {
  const res = await fetch(url, { signal: AbortSignal.timeout(timeoutMs) });
  if (!res.ok) throw new Error(`${url} → HTTP ${res.status}`);
  return res.json();
}

// یک بار همه‌ی سکه/ارز/فلز داخلی را از /api/coins می‌گیرد (که خودش BrsApi است)
let cachedCoinsResponse = null;
async function getCoinsEndpoint() {
  if (cachedCoinsResponse) return cachedCoinsResponse;
  cachedCoinsResponse = await fetchJson('/api/coins');
  return cachedCoinsResponse;
}

// دریافت قیمت‌های فلزات گرانبها — اول از BrsApi (که داخل /api/coins برمی‌گردد)،
// در نبود آن از یک منبع جهانی رایگان و در نهایت مقدار مرجع
export const getMetalPrices = async (baseCurrency = 'USD') => {
  try {
    const data = await getCoinsEndpoint();
    const xau = data.metals?.find((m) => m.key === 'XAU');
    const xag = data.metals?.find((m) => m.key === 'XAG');
    if (xau || xag) {
      return {
        XAU: xau?.price ?? REFERENCE_RATES.metals.XAU,
        XAG: xag?.price ?? REFERENCE_RATES.metals.XAG,
        XPT: REFERENCE_RATES.metals.XPT,
        XPD: REFERENCE_RATES.metals.XPD,
        baseCurrency,
        timestamp: data.timestamp,
        source: 'brsapi-live',
      };
    }
  } catch {
    // ادامه به منبع پشتیبان
  }

  try {
    const goldData = await fetchJson('https://api.gold-api.com/price/XAU', 4000);
    return {
      XAU: goldData?.price > 1000 ? Number(goldData.price) : REFERENCE_RATES.metals.XAU,
      XAG: REFERENCE_RATES.metals.XAG,
      XPT: REFERENCE_RATES.metals.XPT,
      XPD: REFERENCE_RATES.metals.XPD,
      baseCurrency,
      timestamp: new Date().toISOString(),
      source: 'gold-api-fallback',
    };
  } catch {
    return { ...REFERENCE_RATES.metals, baseCurrency, timestamp: new Date().toISOString(), source: 'reference-stale' };
  }
};

// دریافت نرخ برابری ارزها — اول BrsApi (ارزهای بازار آزاد تهران)، سپس یک منبع
// جهانی رایگان برای برابری‌های غیر تومانی، در نهایت مقدار مرجع
export const getCurrencyRates = async (baseCurrency = 'USD') => {
  let brsCurrencies = {};
  let usedBrs = false;
  try {
    const data = await getCoinsEndpoint();
    if (data.currencies?.length) {
      usedBrs = true;
      data.currencies.forEach((c) => { brsCurrencies[c.key] = c.price; });
    }
  } catch {
    // ادامه بدون داده BrsApi
  }

  try {
    const fx = await fetchJson('https://open.er-api.com/v6/latest/USD', 5000);
    if (fx?.rates) {
      return {
        USD: 1,
        EUR: fx.rates.EUR ?? REFERENCE_RATES.currencies.EUR,
        GBP: fx.rates.GBP ?? REFERENCE_RATES.currencies.GBP,
        TRY: fx.rates.TRY ?? REFERENCE_RATES.currencies.TRY,
        JPY: fx.rates.JPY ?? REFERENCE_RATES.currencies.JPY,
        CHF: fx.rates.CHF ?? REFERENCE_RATES.currencies.CHF,
        CAD: fx.rates.CAD ?? REFERENCE_RATES.currencies.CAD,
        AUD: fx.rates.AUD ?? REFERENCE_RATES.currencies.AUD,
        CNY: fx.rates.CNY ?? REFERENCE_RATES.currencies.CNY,
        AED: fx.rates.AED ?? REFERENCE_RATES.currencies.AED,
        tomanRates: brsCurrencies, // نرخ‌های واقعی تومانی از BrsApi (اگر موجود بود)
        baseCurrency,
        timestamp: fx.time_last_update_utc || new Date().toISOString(),
        source: usedBrs ? 'brsapi+open-er-api' : 'open-er-api',
      };
    }
  } catch {
    // ادامه به مقدار مرجع
  }

  return { ...REFERENCE_RATES.currencies, tomanRates: brsCurrencies, baseCurrency, timestamp: new Date().toISOString(), source: usedBrs ? 'brsapi-partial' : 'reference-stale' };
};

// دریافت قیمت کریپتو زنده از CoinGecko (رایگان، بدون کلید، مستند)
const COINGECKO_IDS = {
  BTC: 'bitcoin', ETH: 'ethereum', BNB: 'binancecoin', SOL: 'solana',
  XRP: 'ripple', DOGE: 'dogecoin', TON: 'the-open-network', USDT: 'tether',
};

export const getCryptoPrices = async (baseCurrency = 'USD') => {
  try {
    const ids = Object.values(COINGECKO_IDS).join(',');
    const data = await fetchJson(
      `https://api.coingecko.com/api/v3/simple/price?ids=${ids}&vs_currencies=usd`,
      6000
    );
    const map = {};
    Object.entries(COINGECKO_IDS).forEach(([symbol, id]) => {
      if (data[id]?.usd !== undefined) map[symbol] = data[id].usd;
    });
    if (Object.keys(map).length > 0) {
      return { ...map, baseCurrency, timestamp: new Date().toISOString(), source: 'coingecko-live' };
    }
  } catch {
    // ادامه به مقدار مرجع
  }
  return { ...REFERENCE_RATES.crypto, baseCurrency, timestamp: new Date().toISOString(), source: 'reference-stale' };
};

// دریافت قیمت سکه و طلای داخلی — مستقیماً از BrsApi، بدون هیچ فرمول تخمینی
export const getCoinPrices = async () => {
  try {
    const data = await getCoinsEndpoint();
    const usdToman = data.currencies?.find((c) => c.key === 'USD_FREE')?.price;

    if (data.coins?.length > 0) {
      return {
        usdFreeRate: usdToman ?? null,
        items: data.coins,
        source: data.usingDemoKey ? 'brsapi-live (demo-key)' : 'brsapi-live',
        timestamp: data.timestamp,
      };
    }
    // BrsApi جواب داد ولی هیچ سکه‌ای پارس نشد → به مرجع برمی‌گردیم و صریحاً می‌گوییم چرا
    return {
      items: REFERENCE_RATES.coins,
      source: 'reference-stale',
      note: data.note || 'خروجی BrsApi قابل پارس نبود',
      timestamp: new Date().toISOString(),
    };
  } catch (error) {
    return {
      items: REFERENCE_RATES.coins,
      source: 'reference-stale',
      error: error.message,
      timestamp: new Date().toISOString(),
    };
  }
};

// دریافت نمادهای بورس تهران — از /api/stocks (BrsApi → TSETMC)
export const getStockSymbols = async () => {
  try {
    const data = await fetchJson('/api/stocks');
    return data; // { symbols, source, timestamp, note? }
  } catch (error) {
    return { symbols: [], source: 'error', error: error.message, timestamp: new Date().toISOString() };
  }
};

// دریافت قیمت کالاهای داخلی (میلگرد/سیمان/قیر/پتروشیمی) — از /api/commodities (BrsApi → IME)
export const getCommodityPrices = async () => {
  try {
    const data = await fetchJson('/api/commodities');
    return data; // { commodities, source, timestamp, note? }
  } catch (error) {
    return { commodities: {}, source: 'error', error: error.message, timestamp: new Date().toISOString() };
  }
};

// دریافت قیمت خودرو — از /api/cars (ApiEco → SourceArena Car، سرویس پولی)
export const getCarPrices = async () => {
  try {
    const data = await fetchJson('/api/cars');
    return data; // { cars, source, timestamp, note? }
  } catch (error) {
    return { cars: [], source: 'error', error: error.message, timestamp: new Date().toISOString() };
  }
};

// دریافت همه‌ی نرخ‌ها به‌صورت همزمان
export const getAllRates = async () => {
  cachedCoinsResponse = null; // هر رفرش جدید، کش داخل همین درخواست را پاک کن

  const [metalsRes, currenciesRes, cryptoRes, coinsRes, stocksRes, commoditiesRes, carsRes] = await Promise.allSettled([
    getMetalPrices('USD'),
    getCurrencyRates('USD'),
    getCryptoPrices('USD'),
    getCoinPrices(),
    getStockSymbols(),
    getCommodityPrices(),
    getCarPrices(),
  ]);

  const val = (r, fallback) => (r.status === 'fulfilled' && r.value ? r.value : fallback);

  return {
    metals: val(metalsRes, { ...REFERENCE_RATES.metals, source: 'reference-stale' }),
    currencies: val(currenciesRes, { ...REFERENCE_RATES.currencies, source: 'reference-stale' }),
    crypto: val(cryptoRes, { ...REFERENCE_RATES.crypto, source: 'reference-stale' }),
    coins: val(coinsRes, { items: REFERENCE_RATES.coins, source: 'reference-stale' }),
    stocks: val(stocksRes, { symbols: [], source: 'error' }),
    commodities: val(commoditiesRes, { commodities: {}, source: 'error' }),
    cars: val(carsRes, { cars: [], source: 'error' }),
    timestamp: new Date().toISOString(),
  };
};
