# Oussama Ettoukti — Portfolio

> **مطوّر ويب وصانع منتجات رقمية** — أبني أدوات عربية هادئة تعمل في المتصفح دون خادم.
> Web developer &amp; digital product maker building calm, offline-first tools.

[![Live](https://img.shields.io/badge/%D8%A7%D9%84%D9%85%D9%88%D9%82%D8%B9-%D9%85%D8%A8%D8%A7%D8%B4%D8%B1-16324F?style=flat-square)](https://ettouktio.github.io/)
[![CI](https://github.com/ettouktio/ettouktio.github.io/actions/workflows/ci.yml/badge.svg)](https://github.com/ettouktio/ettouktio.github.io/actions/workflows/ci.yml)
[![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white)](https://ettouktio.github.io/)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=black)
![License](https://img.shields.io/badge/license-MIT-16324F?style=flat-square)

**[🌐 افتح الموقع](https://ettouktio.github.io/)** · **[🐙 GitHub](https://github.com/ettouktio)**

![Preview](assets/og-cover.png)

---

## ✨ عن الموقع

صفحة شخصية تعرض الأعمال والمنهجية وطريقة التواصل — مبنية بلا أطر عمل، سريعة، متجاوبة، ومتوافقة مع RTL والوصولية، مع صفحات منفصلة لدراسات الحالة وعرض الحركة ومكتبة مخططات UML.

## 🧩 الأقسام

| القسم | المحتوى |
| --- | --- |
| **الواجهة** | الاسم بالعربي والإنجليزي، حالة التوفر، وإحصاءات سريعة |
| **الأعمال** | أربع بطاقات: مركز اليومية، مساحة العمل الرقمية، عدّاد الأذكار، ومكتبة مخططات UML |
| **المنهجية** | ثلاثة مبادئ: الأنظمة، الخصوصية، البساطة |
| **عنّي** | نبذة، مهارات، وما أقدّمه |
| **التواصل** | بريد مباشر وGitHub |

## 🧱 التقنيات

- **HTML5 / CSS3 / JavaScript** — بلا أطر عمل أو أدوات بناء.
- **CSS Custom Properties + Grid/Flexbox** — نظام ألوان فاتح/داكن متسق ومتجاوب.
- **ثلاث لغات** — عربي / إنجليزي / فرنسي مع تبديل فوري واتجاه RTL/LTR.
- **IntersectionObserver** — ظهور تدريجي خفيف مع احترام `prefers-reduced-motion`.
- **SEO** — Open Graph، Twitter Cards، JSON-LD (`Person`)، sitemap، robots.
- **إتاحة** — HTML دلالي، `aria-*`، تنقّل بلوحة المفاتيح، ورابط تجاوز.

## 📁 هيكل المشروع

```text
ettouktio.github.io/
├── index.html            # الصفحة الرئيسية (CSS + JS مضمّنان)
├── i18n.js               # ترجمات AR / EN / FR لكل نص ظاهر ومساعد
├── diagrams.html         # معرض مخططات UML (تسلسل · كلاس · حالة استخدام)
├── case-studies.html     # دراسات الحالة
├── showreel.html         # عرض الحركة
├── 404.html              # صفحة خطأ ثلاثية اللغات
├── sw.js                 # Service Worker (تعمل دون اتصال بعد الزيارة الأولى)
├── site.webmanifest      # PWA manifest
├── favicon.svg           # الأيقونة (كحلي + أزرق)
├── assets/               # لقطات المنتجات + غلاف UML + og-cover.png
├── assets/case-*.css/js  # أنماط وترجمات صفحات الحالة والمخططات
├── assets/icons/         # أيقونات PNG (192 / 512 / apple-touch)
├── robots.txt · sitemap.xml
├── LICENSE · .gitignore
└── .nojekyll
```

## 🏁 التشغيل محلياً

```bash
git clone https://github.com/ettouktio/ettouktio.github.io.git
cd ettouktio.github.io
python3 -m http.server 8080
# ثم افتح http://localhost:8080
```

## 🔗 مشاريع مرتبطة

- [مركز اليومية](https://ettouktio.github.io/oussama-daily-command-center/) — نظام يومي للعبادات والعادات والمهام.
- [مساحة العمل الرقمية](https://ettouktio.github.io/digital-product-workspace/) — من الفكرة إلى أول بيع.
- [عدّاد الأذكار](https://ettouktio.github.io/dhikr-counter/) — عدّاد عربي يعمل دون حسابات أو تتبّع.
- [مخططات UML](https://ettouktio.github.io/diagrams.html) — تسلسل، كلاس، وحالة استخدام.

## 📄 الترخيص

[MIT](LICENSE) © 2026 Oussama Ettoukti

---

<p align="center"><sub>صُمِّم وبُني بعناية — <a href="https://github.com/ettouktio">@ettouktio</a></sub></p>
