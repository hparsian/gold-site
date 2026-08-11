// api/cars.js — تابع سرورلس Vercel
// منبع واقعی: ApiEco.ir → سرویس «قیمت روزانه خودرو» (SourceArena Car)
// مستندات فروشنده: https://apieco.ir/api/car-price/
//
// ⚠️ این سرویس پولی است (شارژ کیف‌پول در apieco.ir). قبل از کار کردن این فایل باید:
//   ۱. توی apieco.ir ثبت‌نام کنی و سرویس «قیمت خودرو» (sourcearena-car) رو فعال کنی
//   ۲. کیف پولت رو شارژ کنی (پرداخت به ازای هر ریکوئست)
//   ۳. مقدار apieco-key رو در Vercel به‌عنوان APIECO_KEY ثبت کنی
//
// ⚠️ نکته‌ی صداقت فنی: صفحه‌ی مستندات دقیق این سرویس
// (apieco.ir/docs/sourcearena-car.html) هم مثل bama.ir توسط robots.txt بسته
// است و من نتونستم مستقیم بخونمش. چیزی که از نتایج جستجو تأیید شده:
//   curl -X POST "https://api.apieco.ir/sourcearena-car/api?token=&car=" \
//        --header 'apieco-key:{YOUR_APIECO_KEY}'
// پارامتر «car» احتمالاً شناسه/اسلاگ هر خودروست (نه اسم فارسی آزاد) و «token»
// احتمالاً یا همون apieco-key دوباره است یا یک توکن جداگانه‌ی سرویس. این‌ها را
// *حدس* نمی‌زنم و برای همین در پاسخ‌ها با source: 'needs-config' علامت‌گذاری
// می‌شوند تا معلوم باشد که کار نکردن‌شان به‌خاطر نبودِ مستندات است، نه باگ.
//
// 👉 قدم بعدی: بعد از فعال‌سازی سرویس در داشبورد apieco، صفحه‌ی مستندات
// (که دیگه لاگین کرده می‌بینیش) رو کپی/اسکرین بگیر و برام بفرست — همون لحظه
// نگاشت car= برای هر ۱۳ خودروی سایت (تارا، دنا پلاس، پژو ۲۰۷، ...) و پارس
// دقیق فیلدهای قیمت رو تکمیل می‌کنم.

const CAR_LIST = [
  { key: 'tara_v4', name: 'تارا اتوماتیک V4 LX', apiecoCarId: null },
  { key: 'dena_turbo_auto', name: 'دنا پلاس توربو اتوماتیک آپشنال', apiecoCarId: null },
  { key: 'peugeot_207_mc', name: 'پژو ۲۰۷ اتوماتیک TU5P سقف شیشه‌ای', apiecoCarId: null },
  { key: 'haima_s7', name: 'هایما S7 پلاس توربو شارژ', apiecoCarId: null },
  { key: 'shahin_auto', name: 'شاهین اتوماتیک CVT G', apiecoCarId: null },
  { key: 'quick_gxr', name: 'کوییک GXR-L دنده‌ای', apiecoCarId: null },
  { key: 'saina_s', name: 'ساینا S استاندارد ۸۵ گانه', apiecoCarId: null },
  { key: 'fidelity_prestige', name: 'فیدلیتی پرستیژ (۷ نفره)', apiecoCarId: null },
  { key: 'dignity_prestige', name: 'دیگنیتی پرستیژ توربو', apiecoCarId: null },
  { key: 'tiggo8_promax', name: 'فونیکس تیگو ۸ پرو مکس IE', apiecoCarId: null },
  { key: 'kmc_t8', name: 'کی ام سی T8 دو دیفرانسیل', apiecoCarId: null },
  { key: 'toyota_corolla', name: 'تویوتا کرولا ۱۲۰۰ توربو (وارداتی)', apiecoCarId: null },
  { key: 'hyundai_elantra', name: 'هیوندای النترا ۱۶۰۰ (وارداتی)', apiecoCarId: null },
];

async function fetchApiEcoCar(carId, token) {
  const key = process.env.APIECO_KEY;
  const url = new URL('https://api.apieco.ir/sourcearena-car/api');
  url.searchParams.set('token', token || key || '');
  url.searchParams.set('car', carId);

  const response = await fetch(url.toString(), {
    method: 'POST',
    headers: { 'apieco-key': key || '' },
    signal: AbortSignal.timeout(8000),
  });

  if (!response.ok) {
    throw new Error(`ApiEco خطا داد: HTTP ${response.status}`);
  }
  return response.json();
}

// عدد فارسی/کاما‌دار را به Number خالص تبدیل می‌کند
function toNumber(val) {
  if (typeof val === 'number') return val;
  if (typeof val === 'string') {
    const n = Number(val.replace(/[,،\s]/g, ''));
    return Number.isFinite(n) ? n : null;
  }
  return null;
}

// در پاسخ هر خودرو دنبال یک عدد قیمت محتمل می‌گردد (نام فیلد دقیق را
// مستندات واقعی مشخص می‌کند — این‌ها رایج‌ترین نام‌های احتمالی هستند)
function extractPrice(obj) {
  if (!obj || typeof obj !== 'object') return null;
  const candidates = ['price', 'marketPrice', 'market_price', 'sell_price', 'finalPrice', 'value'];
  for (const c of candidates) {
    const n = toNumber(obj[c]);
    if (n !== null) return n;
  }
  // جستجوی بازگشتی سطحی
  for (const v of Object.values(obj)) {
    if (v && typeof v === 'object') {
      const found = extractPrice(v);
      if (found !== null) return found;
    }
  }
  return null;
}

export default async function handler(req, res) {
  res.setHeader('Cache-Control', 's-maxage=3600, stale-while-revalidate=7200');

  if (!process.env.APIECO_KEY) {
    return res.status(200).json({
      cars: [],
      source: 'needs-config',
      note: 'APIECO_KEY تنظیم نشده — ابتدا سرویس قیمت خودرو را در apieco.ir فعال و کیف‌پول را شارژ کنید، سپس کلید را در Vercel ثبت کنید.',
      timestamp: new Date().toISOString(),
    });
  }

  const configuredCars = CAR_LIST.filter((c) => c.apiecoCarId);
  if (configuredCars.length === 0) {
    return res.status(200).json({
      cars: [],
      source: 'needs-config',
      note: 'شناسه‌ی apiecoCarId برای هیچ خودرویی تنظیم نشده — بعد از دریافت مستندات واقعی apieco (که robots.txt این محیط را از خواندنش منع کرد)، این فایل باید با شناسه‌ی درست هر ۱۳ خودرو تکمیل شود.',
      timestamp: new Date().toISOString(),
    });
  }

  try {
    const results = await Promise.allSettled(
      configuredCars.map((c) => fetchApiEcoCar(c.apiecoCarId))
    );

    if (req.query?.debug === '1') {
      return res.status(200).json({
        debug: true,
        raw: results.map((r, i) => ({
          key: configuredCars[i].key,
          status: r.status,
          value: r.status === 'fulfilled' ? r.value : String(r.reason),
        })),
      });
    }

    const cars = [];
    results.forEach((r, i) => {
      if (r.status !== 'fulfilled') return;
      const price = extractPrice(r.value);
      if (price === null) return;
      cars.push({ key: configuredCars[i].key, name: configuredCars[i].name, price, unit: 'تومان' });
    });

    return res.status(200).json({
      cars,
      source: 'apieco-live',
      timestamp: new Date().toISOString(),
      note: cars.length === 0
        ? 'هیچ قیمتی پارس نشد — ساختار پاسخ ApiEco را با /api/cars?debug=1 بررسی کنید.'
        : undefined,
    });
  } catch (error) {
    return res.status(200).json({ cars: [], source: 'error', error: error.message, timestamp: new Date().toISOString() });
  }
}
