// تبدیل اعداد انگلیسی به فارسی
export const toPersian = (num) => {
  if (typeof num !== 'number') return num;
  
  const persianDigits = ['۰', '۱', '۲', '۳', '۴', '۵', '۶', '۷', '۸', '۹'];
  return String(num).replace(/\d/g, (digit) => persianDigits[digit]);
};

// تبدیل اعداد با جدا کننده هزار + فارسی
export const formatPrice = (num) => {
  if (!num && num !== 0) return '-';
  
  const formatted = Number(num).toLocaleString('fa-IR', {
    minimumFractionDigits: 0,
    maximumFractionDigits: 2
  });
  
  return formatted;
};

// تاریخ شمسی
export const toJalali = (date = new Date()) => {
  const g_d_n = [0, 31, 59, 90, 120, 151, 181, 212, 243, 273, 304, 334];
  
  let gy = date.getFullYear() - 1600;
  let gm = date.getMonth();
  let gd = date.getDate();

  let g_day_no = 365 * gy + ((gy + 3) / 4 | 0) - ((gy + 99) / 100 | 0) + ((gy + 399) / 400 | 0) + gd + g_d_n[gm];

  let j_y = -1595 + 33 * (400 * (g_day_no / 146097 | 0)) + 4 * ((g_day_no % 146097) / 36524 | 0);

  g_day_no %= 36524;

  if (g_day_no >= 366) {
    j_y += 33 * ((g_day_no - 1) / 36524 | 0);
    g_day_no = (g_day_no - 1) % 36524;
  }

  j_y += 4 * ((g_day_no / 1461) | 0);
  g_day_no %= 1461;

  if (g_day_no >= 366) {
    j_y += ((g_day_no - 1) / 365) | 0;
    g_day_no = (g_day_no - 1) % 365;
  }

  let j_d = g_day_no + 1;

  let leap = ((j_y + 1595) % 33 % 4 === 0 && ((j_y + 1595) % 33 % 100 !== 0 || (j_y + 1595) % 33 % 400 === 0)) ? 1 : 0;
  
  let sal_a = [0, 31, 62, 93, 124, 155, 186, 216, 246, 276, 306, 336, 366];
  
  let j_m = 0;
  for (let i = 0; i <= 12; i++) {
   let v = sal_a[i] + (i > 6 ? 30 : 31) * (i - 1);
    if (i > 6 && leap) v += 1;
    if (j_d <= v) {
      j_m = i;
      break;
    }
  }

  if (j_m === 0) j_m = 1;

  j_d = j_d - sal_a[j_m - 1];
  
  if (j_m > 6) j_d -= (j_m - 7) * 30 + 6 + leap;
  else j_d -= (j_m - 1) * 31;

  return {
    year: j_y + 1595,
    month: j_m,
    day: Math.floor(j_d)
  };
};

// فرمت تاریخ شمسی
export const formatJalaliDate = (date = new Date()) => {
  const jalali = toJalali(date);
  const months = ['فروردین', 'اردیبهشت', 'خرداد', 'تیر', 'مرداد', 'شهریور', 'مهر', 'آبان', 'آذر', 'دی', 'بهمن', 'اسفند'];
  const days = ['شنبه', 'یکشنبه', 'دوشنبه', 'سه‌شنبه', 'چهارشنبه', 'پنج‌شنبه', 'جمعه'];
  
  const dayName = days[date.getDay()];
  const monthName = months[jalali.month - 1];
  const formatted = `${dayName} ${toPersian(jalali.day)} ${monthName} ${toPersian(jalali.year)}`;
  
  return formatted;
};

// فرمت ساعت
export const formatTime = (date = new Date()) => {
  return date.toLocaleTimeString('fa-IR', {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit'
  });
};
