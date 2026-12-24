# سام (PWA) — راهنمای استقرار و پنهان‌سازی آدرس سرور

ساختار فایل‌ها (پوشه‌ی `api` حتماً با همین نام باشد):
```
index.html   sw.js   manifest.webmanifest   vercel.json
icon-192.png  icon-512.png  icon-maskable.png  apple-touch-icon.png
api/index.js
```

## جایگزینی در GitHub (هر چهار فایل با هم)
- `index.html`، `sw.js`، `vercel.json`: فایل را باز کن، مداد (Edit) را بزن، متن را عوض کن و Commit کن. اگر `vercel.json` هنوز نیست: Add file ← Create new file.
- `api/index.js`: Add file ← Create new file؛ در کادر نام بنویس `api/index.js` (با اسلش، پوشه خودش ساخته می‌شود)، متن را بچسبان و Commit کن.
- اگر فقط `index.html` را عوض کنی برنامه کار نمی‌کند.

## بعد از استقرار
- در تب Network مرورگر فقط آدرس دامنه‌ی خودت (`/api`) دیده می‌شود.
- (اختیاری) در Vercel: Project ← Settings ← Environment Variables، متغیر `SAM_API` را با آدرس کامل تابع اضافه و Redeploy کن تا آدرس پشت‌صحنه حتی در کد مخزن هم نباشد. مخزن را Private نگه دار.

## نکته
این کار آدرس سرور را پنهان می‌کند، نه کد را. کد صفحه همیشه قابل خواندن است؛ امنیت واقعی از ورود با کد و کنترل دسترسی در سرور می‌آید.
