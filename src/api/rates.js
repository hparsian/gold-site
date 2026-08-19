// src/api/rates.js
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// لایه‌بندی منابع داده — هیچ سرویس پولی لازم نیست!
//
// 🔴 لایه ۱ (اولویت اول): سیستم scraping رایگان
//    - gold-api.com → XAU, XAG, XPT, XPD, BTC, ETH, مس
//    - oilpriceapi.com/demo → نفت برنت
//    - open.er-api.com → ارزهای جهانی
//    - coingecko.com → SOL, BNB, XRP, DOGE, TON
//
// 🟡 لایه ۲ (فallback ایرانی): BrsApi.ir (نیاز به کلید رایگان)
//    - سکه، طلای داخلی، ارز تومانی، بورس، کالا
//    - اگر کلید نباشد، از داده‌های پیش‌فرض استفاده می‌شود
//
// 🟢 لایه ۳ (فallback نهایی): داده‌های مرجع (REFERENCE_RATES)
//    - فقط زمانی که همه APIها همزمان از کار بیفتند
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

import {
  fetchAllFreeSources,
  fetchMetalsFromGoldApi,
  fetchCryptoFromGoldApi,
  fetchOilPrices,
  fetchForexRates,
  fetchCryptoFromCoingecko,
} from './scrapers.js';

// مقادیر مرجع فقط برای زمانی که همه‌ی APIها همزمان از کار بیفتند (fallback نهایی)
const REFERENCE_RATES = {
  metals: { XAU: 4361, XAG: 63.3, XPT: 1736, XPD: 1311, OIL_BRENT: 91.7 },
  currencies: {
    USD: 1, EUR: 0.864, GBP: 0.739, IRR: 1864000, AED: 3.6725,
    TRY: 47.9, JPY: 159.7, CHF: 0.813, CAD: 1.387, AUD: 1.406, CNY: 6.742,
  },
  crypto: {
    BTC: 64300, ETH: 1918, USDT: 1.0, BNB: 645, SOL: 195,
    XRP: 2.45, TON: 5.6, DOGE: 0.265,
  },
  coins: [
    { key: 'emami', name: 'سکه امامی', price: 78500000, unit: 'تومان' },
    { key: 'azadi', name: 'سکه بهار آزادی', price: 71800000, unit: 'تومان' },
    { key: 'half', name: 'نیم سکه', price: 42600000, unit: 'تومان' },
    { key: 'quarter', name: 'ربع سکه', price: 24800000, unit: 'تومان' },
    { key: 'gerami', name: 'سکه گرمی', price: 12600000, unit: 'تومان' },
    { key: 'gold18', name: 'طلای ۱۸ عیار (گرم)', price: 19500000, unit: 'تومان' },
  ],
};

// آدرس نسبی /api/... روی Vercel به تابع سرورلس متناظر می‌رسد
async function fetchJson(url, timeoutMs = 6000) {
  const res = await fetch(url, { signal: AbortSignal.timeout(timeoutMs) });
  if (!res.ok) throw new Error(`${url} → HTTP ${res.status}`);
  return res.json();
}

// ─── فلزات گران‌بها ───────────────────────────────────────────────
// اول از gold-api.com (رایگان، لحظه‌ای، بدون کلید)
// سپس از BrsApi (فallback ایرانی)
// در نهایت مقدار مرجع

export const getMetalPrices = async (baseCurrency = 'USD') => {
  // لایه ۱: gold-api.com (رایگان)
  try {
    const goldApiData = await fetchMetalsFromGoldApi();
    if (goldApiData?.metals && Object.keys(goldApiData.metals).length >= 2) {
      return {
        XAU: goldApiData.metals.XAU || REFERENCE_RATES.metals.XAU,
        XAG: goldApiData.metals.XAG || REFERENCE_RATES.metals.XAG,
        XPT: goldApiData.metals.XPT || REFERENCE_RATES.metals.XPT,
        XPD: goldApiData.metals.XPD || REFERENCE_RATES.metals.XPD,
        baseCurrency,
        timestamp: goldApiData.timestamp,
        source: goldApiData.source,
      };
    }
  } catch {
    // ادامه به فallback
  }

  // لایه ۲: BrsApi (فallback ایرانی)
  try {
    const data = await fetchJson('/api/coins');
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
        source: data.usingDemoKey ? 'brsapi-live (demo-key)' : 'brsapi-live',
      };
    }
  } catch {
    // ادامه
  }

  // لایه ۳: مقدار مرجع
  return { ...REFERENCE_RATES.metals, baseCurrency, timestamp: new Date().toISOString(), source: 'reference-stale' };
};

// ─── نرخ برابری ارزها ────────────────────────────────────────────
// اول open.er-api.com (رایگان)
// سپس BrsApi (برای نرخ تومانی)
// در نهایت مقدار مرجع

export const getCurrencyRates = async (baseCurrency = 'USD') => {
  let brsCurrencies = {};
  let usedBrs = false;

  // لایه ۱: open.er-api.com (رایگان، برابری جهانی)
  try {
    const fx = await fetchForexRates();
    if (fx?.rates) {
      // لایه ۲ (همزمان): BrsApi برای نرخ تومانی
      try {
        const data = await fetchJson('/api/coins');
        if (data.currencies?.length) {
          usedBrs = true;
          data.currencies.forEach((c) => { brsCurrencies[c.key] = c.price; });
        }
      } catch {
        // بدون BrsApi هم مشکلی نیست
      }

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
        tomanRates: brsCurrencies,
        baseCurrency,
        timestamp: fx.timestamp || new Date().toISOString(),
        source: usedBrs ? 'open-er-api + brsapi-toman' : fx.source,
      };
    }
  } catch {
    // ادامه
  }

  // فقط BrsApi (فallback)
  try {
    const data = await fetchJson('/api/coins');
    if (data.currencies?.length) {
      data.currencies.forEach((c) => { brsCurrencies[c.key] = c.price; });
      return { ...REFERENCE_RATES.currencies, tomanRates: brsCurrencies, baseCurrency, timestamp: new Date().toISOString(), source: 'brsapi-partial' };
    }
  } catch {
    // ادامه
  }

  return { ...REFERENCE_RATES.currencies, tomanRates: brsCurrencies, baseCurrency, timestamp: new Date().toISOString(), source: 'reference-stale' };
};

// ─── کریپتوکارنسی ────────────────────────────────────────────────
// ترکیب gold-api.com (BTC, ETH) + coingecko (SOL, BNB, XRP, DOGE, TON)

const COINGECKO_IDS = {
  BTC: 'bitcoin', ETH: 'ethereum', BNB: 'binancecoin', SOL: 'solana',
  XRP: 'ripple', DOGE: 'dogecoin', TON: 'the-open-network', USDT: 'tether',
};

export const getCryptoPrices = async (baseCurrency = 'USD') => {
  const merged = {};

  // لایه ۱a: gold-api.com برای BTC و ETH (سریع‌تر)
  try {
    const goldCrypto = await fetchCryptoFromGoldApi();
    if (goldCrypto?.crypto) Object.assign(merged, goldCrypto.crypto);
  } catch { /* ادامه */ }

  // لایه ۱b: CoinGecko برای بقیه کریپتوها
  try {
    const coingeckoCrypto = await fetchCryptoFromCoingecko();
    if (coingeckoCrypto?.crypto) Object.assign(merged, coingeckoCrypto.crypto);
  } catch { /* ادامه */ }

  if (Object.keys(merged).length > 0) {
    return {
      ...merged,
      baseCurrency,
      timestamp: new Date().toISOString(),
      source: 'gold-api + coingecko-free',
    };
  }

  // لایه ۲: CoinGecko قدیمی (فallback)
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
    // ادامه
  }

  return { ...REFERENCE_RATES.crypto, baseCurrency, timestamp: new Date().toISOString(), source: 'reference-stale' };
};

// ─── قیمت سکه و طلای داخلی ───────────────────────────────────────
// از BrsApi (فقط منبع ایرانی)

export const getCoinPrices = async () => {
  try {
    const data = await fetchJson('/api/coins');
    const usdToman = data.currencies?.find((c) => c.key === 'USD_FREE')?.price;

    if (data.coins?.length > 0) {
      return {
        usdFreeRate: usdToman ?? null,
        items: data.coins,
        source: data.usingDemoKey ? 'brsapi-live (demo-key)' : 'brsapi-live',
        timestamp: data.timestamp,
      };
    }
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

// ─── نمادهای بورس تهران ──────────────────────────────────────────

export const getStockSymbols = async () => {
  try {
    const data = await fetchJson('/api/stocks');
    return data;
  } catch (error) {
    return { symbols: [], source: 'error', error: error.message, timestamp: new Date().toISOString() };
  }
};

// ─── کالاهای داخلی ───────────────────────────────────────────────

export const getCommodityPrices = async () => {
  try {
    const data = await fetchJson('/api/commodities');
    return data;
  } catch (error) {
    return { commodities: {}, source: 'error', error: error.message, timestamp: new Date().toISOString() };
  }
};

// ─── قیمت خودرو ─────────────────────────────────────────────────

export const getCarPrices = async () => {
  try {
    const data = await fetchJson('/api/cars');
    return data;
  } catch (error) {
    return { cars: [], source: 'error', error: error.message, timestamp: new Date().toISOString() };
  }
};

// ─── دریافت نفت خام ─────────────────────────────────────────────
// از oilpriceapi.com/demo (رایگان، بدون کلید)

export const getOilPrices = async () => {
  try {
    const data = await fetchOilPrices();
    if (data?.brent) {
      return {
        brent: data.brent,
        brentChange24h: data.brentChange24h,
        wti: data.wti,
        source: data.source,
        timestamp: data.timestamp,
      };
    }
  } catch {
    // ادامه
  }
  return {
    brent: REFERENCE_RATES.metals.OIL_BRENT,
    source: 'reference-stale',
    timestamp: new Date().toISOString(),
  };
};

// ─── دریافت همه‌ی نرخ‌ها به‌صورت همزمان ─────────────────────────
// از تمام منابع رایگان + BrsApi برای داده‌های ایرانی

export const getAllRates = async () => {
  const [metalsRes, currenciesRes, cryptoRes, coinsRes, stocksRes, commoditiesRes, carsRes, oilRes] =
    await Promise.allSettled([
      getMetalPrices('USD'),
      getCurrencyRates('USD'),
      getCryptoPrices('USD'),
      getCoinPrices(),
      getStockSymbols(),
      getCommodityPrices(),
      getCarPrices(),
      getOilPrices(),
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
    oil: val(oilRes, { brent: REFERENCE_RATES.metals.OIL_BRENT, source: 'reference-stale' }),
    timestamp: new Date().toISOString(),
  };
};
