// src/api/scrapers.js
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// سیستم دریافت رایگان قیمت‌های لحظه‌ای از منابع معتبر جهانی
// بدون نیاز به هیچ کلید API — همه سرویس‌ها رایگان و عمومی هستند
//
// منابع اصلی:
//   1. gold-api.com — طلا (XAU), نقره (XAG), پلاتین (XPT), پالادیوم (XPD),
//      بیت‌کوین (BTC), اتریوم (ETH), مس (Copper)
//   2. oilpriceapi.com/v1/demo — نفت خام برنت (Brent), WTI و سایر انرژی‌ها
//   3. coingecko.com — کریپتوهای بیشتر (SOL, BNB, XRP, DOGE, TON)
//   4. open.er-api.com — نرخ برابری ارزهای جهانی
//
// هر تابع با try/catch نوشته شده — در صورت خطا، مقدار null برمی‌گرداند
// تا caller بتواند fallback مناسب را انتخاب کند.
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

const TIMEOUT_MS = 8000;

// ─── ۱. فلزات گران‌بها + مس ────────────────────────────────────────
// gold-api.com: هیچ کلیدی نیاز ندارد، آپدیت لحظه‌ای، ۷ نماد رایگان

const GOLD_API_SYMBOLS = {
  XAU: 'XAU',   // انس طلای جهانی
  XAG: 'XAG',   // انس نقره جهانی
  XPT: 'XPT',   // پلاتین
  XPD: 'XPD',   // پالادیوم
  HG: 'HG',     // مس (Copper)
};

export async function fetchMetalsFromGoldApi() {
  try {
    const results = await Promise.allSettled(
      Object.entries(GOLD_API_SYMBOLS).map(async ([key, symbol]) => {
        const res = await fetch(`https://api.gold-api.com/price/${symbol}`, {
          signal: AbortSignal.timeout(TIMEOUT_MS),
        });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const data = await res.json();
        if (data.error || !data.price) throw new Error(data.error || 'no price');
        return { key, price: Number(data.price), updatedAt: data.updatedAt };
      })
    );

    const metals = {};
    results.forEach((r) => {
      if (r.status === 'fulfilled' && r.value) {
        metals[r.value.key] = r.value.price;
      }
    });

    if (Object.keys(metals).length === 0) return null;

    return {
      metals,
      source: 'gold-api-free',
      timestamp: new Date().toISOString(),
    };
  } catch {
    return null;
  }
}

// ─── ۲. کریپتوکارنسی از gold-api.com ─────────────────────────────
// BTC و ETH رایگان از gold-api.com (سریع‌تر از CoinGecko)

const CRYPTO_GOLD_API = { BTC: 'BTC', ETH: 'ETH' };

export async function fetchCryptoFromGoldApi() {
  try {
    const results = await Promise.allSettled(
      Object.entries(CRYPTO_GOLD_API).map(async ([symbol, apiSymbol]) => {
        const res = await fetch(`https://api.gold-api.com/price/${apiSymbol}`, {
          signal: AbortSignal.timeout(TIMEOUT_MS),
        });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const data = await res.json();
        if (data.error || !data.price) throw new Error(data.error || 'no price');
        return { symbol, priceUsd: Number(data.price) };
      })
    );

    const crypto = {};
    results.forEach((r) => {
      if (r.status === 'fulfilled' && r.value) {
        crypto[r.value.symbol] = r.value.priceUsd;
      }
    });

    if (Object.keys(crypto).length === 0) return null;

    return {
      crypto,
      source: 'gold-api-free',
      timestamp: new Date().toISOString(),
    };
  } catch {
    return null;
  }
}

// ─── ۳. نفت خام برنت و سایر انرژی‌ها ─────────────────────────────
// oilpriceapi.com/v1/demo — دموی رایگان بدون کلید، Brent $91.68

export async function fetchOilPrices() {
  try {
    const res = await fetch('https://api.oilpriceapi.com/v1/demo/prices', {
      signal: AbortSignal.timeout(TIMEOUT_MS),
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = await res.json();
    if (data.status !== 'success') throw new Error('API error');

    const prices = data.data.prices || [];
    const brent = prices.find((p) => p.code === 'BRENT_CRUDE_USD');
    const wti = prices.find((p) => p.code === 'WTI_USD');

    return {
      brent: brent ? Number(brent.price) : null,
      brentChange24h: brent ? Number(brent.change_24h) : null,
      wti: wti ? Number(wti.price) : null,
      source: 'oilpriceapi-demo-free',
      timestamp: new Date().toISOString(),
    };
  } catch {
    return null;
  }
}

// ─── ۴. نرخ برابری ارزهای جهانی ──────────────────────────────────
// open.er-api.com — رایگان، بدون کلید، آپدیت روزانه

export async function fetchForexRates() {
  try {
    const res = await fetch('https://open.er-api.com/v6/latest/USD', {
      signal: AbortSignal.timeout(TIMEOUT_MS),
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = await res.json();
    if (data.result !== 'success') throw new Error('API error');

    return {
      rates: data.rates,
      source: 'open-er-api-free',
      timestamp: data.time_last_update_utc || new Date().toISOString(),
    };
  } catch {
    return null;
  }
}

// ─── ۵. کریپتو از CoinGecko (برای SOL, BNB, XRP, DOGE, TON) ──────
// CoinGecko API v3 — رایگان بدون کلید، محدودیت ~30 req/min

const COINGECKO_IDS = {
  SOL: 'solana',
  BNB: 'binancecoin',
  XRP: 'ripple',
  DOGE: 'dogecoin',
  TON: 'the-open-network',
  USDT: 'tether',
};

export async function fetchCryptoFromCoingecko() {
  try {
    const ids = Object.values(COINGECKO_IDS).join(',');
    const res = await fetch(
      `https://api.coingecko.com/api/v3/simple/price?ids=${ids}&vs_currencies=usd`,
      { signal: AbortSignal.timeout(TIMEOUT_MS) }
    );
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = await res.json();

    const crypto = {};
    Object.entries(COINGECKO_IDS).forEach(([symbol, id]) => {
      if (data[id]?.usd !== undefined) {
        crypto[symbol] = Number(data[id].usd);
      }
    });

    if (Object.keys(crypto).length === 0) return null;

    return {
      crypto,
      source: 'coingecko-free',
      timestamp: new Date().toISOString(),
    };
  } catch {
    return null;
  }
}

// ─── ۶. ترکیب همه منابع رایگان ───────────────────────────────────
// این تابع همه منابع رایگان را همزمان فراخوانی می‌کند و نتیجه ترکیبی برمی‌گرداند

export async function fetchAllFreeSources() {
  const [metalsRes, cryptoGoldApiRes, oilRes, forexRes, cryptoCoingeckoRes] =
    await Promise.allSettled([
      fetchMetalsFromGoldApi(),
      fetchCryptoFromGoldApi(),
      fetchOilPrices(),
      fetchForexRates(),
      fetchCryptoFromCoingecko(),
    ]);

  const val = (r) => (r.status === 'fulfilled' && r.value ? r.value : null);

  const metals = val(metalsRes);
  const cryptoGoldApi = val(cryptoGoldApiRes);
  const oil = val(oilRes);
  const forex = val(forexRes);
  const cryptoCoingecko = val(cryptoCoingeckoRes);

  // ترکیب قیمت‌های کریپتو از دو منبع
  const mergedCrypto = {};
  if (cryptoGoldApi?.crypto) Object.assign(mergedCrypto, cryptoGoldApi.crypto);
  if (cryptoCoingecko?.crypto) Object.assign(mergedCrypto, cryptoCoingecko.crypto);

  return {
    metals: metals?.metals || null,
    crypto: Object.keys(mergedCrypto).length > 0 ? mergedCrypto : null,
    oil: oil || null,
    forex: forex?.rates || null,
    sources: {
      metals: metals?.source || 'unavailable',
      crypto: cryptoGoldApi ? 'gold-api' : (cryptoCoingecko ? 'coingecko' : 'unavailable'),
      oil: oil?.source || 'unavailable',
      forex: forex?.source || 'unavailable',
    },
    timestamp: new Date().toISOString(),
  };
}
