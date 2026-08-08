// تبدیل اعداد انگلیسی به فارسی
export const toPersian = (value) => {
  if (value === null || value === undefined) return value;

  const persianDigits = ['۰', '۱', '۲', '۳', '۴', '۵', '۶', '۷', '۸', '۹'];

  return String(value).replace(/\d/g, (digit) => persianDigits[digit]);
};


// تبدیل قیمت با جداکننده هزار + اعداد فارسی
export const formatPrice = (num) => {
  if (num === null || num === undefined || num === '') {
    return '-';
  }

  const number = Number(num);

  if (Number.isNaN(number)) {
    return '-';
  }

  return number.toLocaleString('fa-IR', {
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  });
};

<<<<<<< HEAD
// تاریخ شمسی
// پیاده‌سازی صحیح تبدیل میلادی به شمسی (بر پایه الگوریتم استاندارد jalaali)
const div = (a, b) => Math.trunc(a / b);
const mod = (a, b) => a - Math.trunc(a / b) * b;

const g2d = (gy, gm, gd) => {
  let d = div((gy + div(gm - 8, 6) + 100100) * 1461, 4)
    + div(153 * mod(gm + 9, 12) + 2, 5)
    + gd - 34840408;
  d = d - div(div(gy + 100100 + div(gm - 8, 6), 100) * 3, 4) + 752;
  return d;
};

const jalCal = (jy) => {
  const breaks = [-61, 9, 38, 199, 426, 686, 756, 818, 1111, 1181, 1210, 1635, 2060, 2097, 2192, 2262, 2324, 2394, 2456, 3178];
  const bl = breaks.length;
  const gy = jy + 621;
  let leapJ = -14;
  let jp = breaks[0];
  let jm, jump, n, leap;

  for (let i = 1; i < bl; i += 1) {
    jm = breaks[i];
    jump = jm - jp;
    if (jy < jm) break;
    leapJ = leapJ + div(jump, 33) * 8 + div(mod(jump, 33), 4);
    jp = jm;
  }
  n = jy - jp;
  leapJ = leapJ + div(n, 33) * 8 + div(mod(n, 33) + 3, 4);
  if (mod(jump, 33) === 4 && jump - n === 4) leapJ += 1;

  const leapG = div(gy, 4) - div((div(gy, 100) + 1) * 3, 4) - 150;
  const march = 20 + leapJ - leapG;

  if (jump - n < 6) n = n - jump + div(jump, 33) * 33;
  leap = mod(mod(n + 1, 33) - 1, 4);
  if (leap === -1) leap = 4;

  return { leap, march };
};

const d2gYear = (jdn) => {
  let j = 4 * jdn + 139361631;
  j = j + div(div(4 * jdn + 183187720, 146097) * 3, 4) * 4 - 3908;
  const i = div(mod(j, 1461), 4) * 5 + 308;
  const gm = mod(div(i, 153), 12) + 1;
  return div(j, 1461) - 100100 + div(8 - gm, 6);
};

export const toJalali = (date = new Date()) => {
  const jdn = g2d(date.getFullYear(), date.getMonth() + 1, date.getDate());
  const gy = d2gYear(jdn);
  const r = jalCal(gy - 621);
  const jdn1f = g2d(gy, 3, r.march);
  let jy = gy - 621;
  let k = jdn - jdn1f;
  let jm, jd;

  if (k >= 0) {
    if (k <= 185) {
      jm = 1 + div(k, 31);
      jd = mod(k, 31) + 1;
      return { year: jy, month: jm, day: jd };
    }
    k -= 186;
  } else {
    jy -= 1;
    k += 179;
    if (r.leap === 1) k += 1;
  }
  jm = 7 + div(k, 30);
  jd = mod(k, 30) + 1;

  return { year: jy, month: jm, day: jd };
=======

// تبدیل تاریخ میلادی به تاریخ شمسی
export const toJalali = (date = new Date()) => {
  if (!(date instanceof Date) || Number.isNaN(date.getTime())) {
    return null;
  }

  const formatter = new Intl.DateTimeFormat('fa-IR-u-ca-persian', {
    year: 'numeric',
    month: 'numeric',
    day: 'numeric',
  });

  const parts = formatter.formatToParts(date);

  const result = {};

  parts.forEach((part) => {
    if (part.type === 'year') result.year = Number(part.value.replace(/\D/g, ''));
    if (part.type === 'month') result.month = Number(part.value.replace(/\D/g, ''));
    if (part.type === 'day') result.day = Number(part.value.replace(/\D/g, ''));
  });

  return result;
>>>>>>> 53ec1f711143b7d20eba899fc4b0bd1d9775190c
};


// فرمت تاریخ شمسی
export const formatJalaliDate = (date = new Date()) => {
<<<<<<< HEAD
  const jalali = toJalali(date);
  const months = ['فروردین', 'اردیبهشت', 'خرداد', 'تیر', 'مرداد', 'شهریور', 'مهر', 'آبان', 'آذر', 'دی', 'بهمن', 'اسفند'];
  const days = ['یکشنبه', 'دوشنبه', 'سه‌شنبه', 'چهارشنبه', 'پنج‌شنبه', 'جمعه', 'شنبه'];
  
  const dayName = days[date.getDay()];
  const monthName = months[jalali.month - 1];
  const formatted = `${dayName} ${toPersian(jalali.day)} ${monthName} ${toPersian(jalali.year)}`;
  
  return formatted;
=======
  if (!(date instanceof Date) || Number.isNaN(date.getTime())) {
    return '-';
  }

  return new Intl.DateTimeFormat('fa-IR-u-ca-persian', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(date);
>>>>>>> 53ec1f711143b7d20eba899fc4b0bd1d9775190c
};


// فرمت کوتاه تاریخ شمسی
export const formatJalaliShortDate = (date = new Date()) => {
  if (!(date instanceof Date) || Number.isNaN(date.getTime())) {
    return '-';
  }

  return new Intl.DateTimeFormat('fa-IR-u-ca-persian', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).format(date);
};


// فرمت ساعت فارسی
export const formatTime = (date = new Date()) => {
  if (!(date instanceof Date) || Number.isNaN(date.getTime())) {
    return '-';
  }

  return new Intl.DateTimeFormat('fa-IR', {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false,
  }).format(date);
};


// تاریخ و ساعت کامل شمسی
export const formatJalaliDateTime = (date = new Date()) => {
  if (!(date instanceof Date) || Number.isNaN(date.getTime())) {
    return '-';
  }

  return new Intl.DateTimeFormat('fa-IR-u-ca-persian', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  }).format(date);
};
