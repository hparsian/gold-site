// CurrencyFreaks API wrapper
// سایت: https://currencyfreaks.com

const API_KEY = import.meta.env.VITE_CURRENCYFREAKS_KEY || '';
const BASE_URL = 'https://api.currencyfreaks.com/v2.0';

// داده‌های نمونه برای توسعه (وقتی API key نیست)
const mockRates = {
  'USD_IRR': 42000,
  'EUR_IRR': 45000,
  'GBP_IRR': 52000,
  'XAU_USD': 2450,  // طلا (اونس)
  'XAG_USD': 29.5,  // نقره (اونس)
  'XPT_USD': 1050,  // پلاتین (اونس)
  'XPD_USD': 950,   // پالادیوم (اونس)
  'BTC_USD': 65000,
  'ETH_USD': 3200
};

// دریافت قیمت‌های فیزیکی
export const getMetalPrices = async (baseCurrency = 'USD') => {
  try {
    if (!API_KEY) {
      // حالت نمونه
      return {
        XAU: mockRates['XAU_USD'],
        XAG: mockRates['XAG_USD'],
        XPT: mockRates['XPT_USD'],
        XPD: mockRates['XPD_USD'],
        baseCurrency,
        timestamp: new Date().toISOString(),
        source: 'mock'
      };
    }

    const response = await fetch(
      `${BASE_URL}/latest?apikey=${API_KEY}&base=${baseCurrency}&symbols=XAU,XAG,XPT,XPD`
    );

    if (!response.ok) throw new Error(`API Error: ${response.status}`);

    const data = await response.json();
    
    return {
      XAU: data.rates?.XAU || null,
      XAG: data.rates?.XAG || null,
      XPT: data.rates?.XPT || null,
      XPD: data.rates?.XPD || null,
      baseCurrency,
      timestamp: data.date,
      source: 'currencyfreaks'
    };
  } catch (error) {
    console.error('خطا در دریافت نرخ فلزات:', error);
    return null;
  }
};

// دریافت قیمت‌های ارز
export const getCurrencyRates = async (baseCurrency = 'USD') => {
  try {
    if (!API_KEY) {
      return {
        USD: 1,
        EUR: mockRates['EUR_USD'] || 0.92,
        GBP: mockRates['GBP_USD'] || 1.27,
        IRR: mockRates['USD_IRR'] ? 1 / mockRates['USD_IRR'] : 0.0000238,
        baseCurrency,
        timestamp: new Date().toISOString(),
        source: 'mock'
      };
    }

    const response = await fetch(
      `${BASE_URL}/latest?apikey=${API_KEY}&base=${baseCurrency}&symbols=USD,EUR,GBP,IRR,JPY,CHF,CAD,AUD`
    );

    if (!response.ok) throw new Error(`API Error: ${response.status}`);

    const data = await response.json();
    
    return {
      ...data.rates,
      baseCurrency,
      timestamp: data.date,
      source: 'currencyfreaks'
    };
  } catch (error) {
    console.error('خطا در دریافت نرخ ارزها:', error);
    return null;
  }
};

// دریافت قیمت کریپتو
export const getCryptoPrices = async (baseCurrency = 'USD') => {
  try {
    if (!API_KEY) {
      return {
        BTC: mockRates['BTC_USD'],
        ETH: mockRates['ETH_USD'],
        baseCurrency,
        timestamp: new Date().toISOString(),
        source: 'mock'
      };
    }

    const response = await fetch(
      `${BASE_URL}/latest?apikey=${API_KEY}&base=${baseCurrency}&symbols=BTC,ETH,USDT,BNB,XRP`
    );

    if (!response.ok) throw new Error(`API Error: ${response.status}`);

    const data = await response.json();
    
    return {
      ...data.rates,
      baseCurrency,
      timestamp: data.date,
      source: 'currencyfreaks'
    };
  } catch (error) {
    console.error('خطا در دریافت نرخ کریپتو:', error);
    return null;
  }
};

// دریافت همه‌ی نرخ‌ها
export const getAllRates = async () => {
  const [metals, currencies, crypto] = await Promise.all([
    getMetalPrices('USD'),
    getCurrencyRates('USD'),
    getCryptoPrices('USD')
  ]);

  return {
    metals,
    currencies,
    crypto,
    timestamp: new Date().toISOString()
  };
};
