// api/lib/brsapi.js
// هلپر مشترک برای اتصال به BrsApi.ir (منبع واقعی داده‌های طلا/ارز/بورس/کالا)
//
// ⚠️ کلید API:
// BrsApi برای همه‌ی وب‌سرویس‌های خودش (طلا/ارز، بورس TSETMC، بورس کالای IME) از یک
// کلید مشترک استفاده می‌کند. این کلید رایگان است ولی باید شخصاً درخواست بدهید:
//   https://brsapi.ir/tsetmc-exchange-free-bourse-api-key-request/
// کلید را در متغیر محیطی BRSAPI_KEY (روی Vercel: Project Settings → Environment
// Variables) قرار دهید.
//
// اگر BRSAPI_KEY تنظیم نشده باشد، این فایل از کلید نمونه‌ای که خود BrsApi در تمام
// مستندات‌اش به‌عنوان مثال منتشر کرده استفاده می‌کند
// (FreeSV0E1LSgB9RDjuf0QorSLViX8pPG). این کلید مشترک بین همه‌ی سایت‌هایی است که
// آن را کپی کرده‌اند، پس با ترافیک بالا یا بدون هشدار قبلی محدود/غیرفعال می‌شود.
// برای سایت واقعی و پروداکشن، حتماً کلید شخصی خودتان را بگیرید.

const FALLBACK_DEMO_KEY = 'FreeSV0E1LSgB9RDjuf0QorSLViX8pPG';

export function getBrsApiKey() {
  return process.env.BRSAPI_KEY || FALLBACK_DEMO_KEY;
}

export function isUsingDemoKey() {
  return !process.env.BRSAPI_KEY;
}

// ⚠️ آدرس درست ساب‌دامین Api. است، نه مسیر /Api/ بعد از BrsApi.ir — این دو
// کاملاً متفاوتند و اشتباه گرفتن‌شان باعث می‌شود درخواست به هاست/مسیر غلط برود.
export async function fetchBrsApi(path, params = {}) {
  const key = getBrsApiKey();
  const url = new URL(`https://Api.BrsApi.ir/${path}`);
  url.searchParams.set('key', key);
  Object.entries(params).forEach(([k, v]) => {
    if (v !== undefined && v !== null) url.searchParams.set(k, v);
  });

  let response;
  try {
    response = await fetch(url.toString(), {
      // BrsApi صراحتاً در مستنداتش می‌گوید User-Agent غیرمرورگری (مثل نام بات یا
      // کتابخانه‌ی پیش‌فرض requests/fetch) توسط فایروال‌شان مسدود می‌شود؛ برای
      // همین باید دقیقاً شبیه یک مرورگر واقعی باشد.
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36',
        'Accept': 'application/json, text/plain, */*',
      },
      signal: AbortSignal.timeout(20000), // تابع تا ۳۰۰ ثانیه مهلت داره (Fluid Compute)، پس اینجا سخت‌گیرانه قطع نمی‌کنیم
    });
  } catch (err) {
    // تایم‌اوت یا خطای شبکه/DNS را به‌جای پیام مبهم fetch، با جزئیات واقعی برمی‌گردانیم
    throw new Error(`اتصال به BrsApi (${path}) ناموفق بود: ${err.name === 'TimeoutError' ? 'timeout بعد از 20 ثانیه' : err.message}`);
  }

  if (!response.ok) {
    const bodyText = await response.text().catch(() => '');
    throw new Error(`BrsApi ${path} خطا داد: HTTP ${response.status} — ${bodyText.slice(0, 200)}`);
  }

  return response.json();
}

// عدد فارسی/انگلیسی با کاما را به Number خالص تبدیل می‌کند
export function toNumber(val) {
  if (typeof val === 'number') return val;
  if (typeof val === 'string') {
    const n = Number(val.replace(/[,،\s]/g, '').replace(/٬/g, ''));
    return Number.isFinite(n) ? n : null;
  }
  return null;
}

// به‌صورت بازگشتی در ساختار JSON دنبال آرایه‌هایی می‌گردد که شبیه «نرخ‌ها» هستند
export function findRateArrays(node, found = []) {
  if (Array.isArray(node)) {
    const looksLikeRates = node.length > 0 && node.every(
      (item) => item && typeof item === 'object' &&
        (item.name || item.name_fa || item.title || item.symbol || item.l18 || item.l30) &&
        (item.price !== undefined || item.value !== undefined || item.p !== undefined ||
         item.pl !== undefined || item.pf !== undefined)
    );
    if (looksLikeRates) found.push(node);
    else node.forEach((item) => findRateArrays(item, found));
  } else if (node && typeof node === 'object') {
    Object.values(node).forEach((v) => findRateArrays(v, found));
  }
  return found;
}
