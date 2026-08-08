#!/bin/bash

echo "🏗️ تنظیم سایت مرجع قیمت‌ها..."
echo ""

# بررسی Node.js
if ! command -v node &> /dev/null; then
    echo "❌ Node.js نصب نیست!"
    echo "برای نصب: https://nodejs.org"
    exit 1
fi

echo "✅ Node.js: $(node --version)"
echo "✅ npm: $(npm --version)"
echo ""

# نصب وابستگی‌ها
echo "📦 نصب وابستگی‌ها..."
npm install

if [ $? -ne 0 ]; then
    echo "❌ خطا در نصب وابستگی‌ها"
    exit 1
fi

echo ""
echo "✅ تمام تنظیمات کامل شد!"
echo ""
echo "🚀 برای شروع سایت اجرا کنید:"
echo "   npm run dev"
echo ""
echo "📖 برنامه در http://localhost:5173 باز می‌شود"
echo ""
echo "💡 نکات:"
echo "   • API key تنظیم شده است"
echo "   • تمام متون فارسی‌اند"
echo "   • تاریخ‌ها شمسی و اعداد فارسی‌اند"
