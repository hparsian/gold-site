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

export async function fetchBrsApi(path, params = {}) {
  const key = getBrsApiKey();
  const url = new URL(`https://BrsApi.ir/Api/${path}`);
  url.searchParams.set('key', key);
  Object.entries(params).forEach(([k, v]) => {
    if (v !== undefined && v !== null) url.searchParams.set(k, v);
  });

  const response = await fetch(url.toString(), {
    headers: { 'User-Agent': 'Mozilla/5.0 (compatible; GoldSiteBot/1.0)' },
    signal: AbortSignal.timeout(8000),
  });

  if (!response.ok) {
    throw new Error(`BrsApi ${path} خطا داد: HTTP ${response.status}`);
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
