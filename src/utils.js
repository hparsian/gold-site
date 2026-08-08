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
};


// فرمت تاریخ شمسی
export const formatJalaliDate = (date = new Date()) => {
  if (!(date instanceof Date) || Number.isNaN(date.getTime())) {
    return '-';
  }

  return new Intl.DateTimeFormat('fa-IR-u-ca-persian', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(date);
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
