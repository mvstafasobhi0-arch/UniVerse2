# UniVerse

**Bilingual (Arabic / English) university website, graduation project.**
**موقع جامعي ثنائي اللغة (عربي / English)، مشروع تخرج.**

> Static front end only. All data is sample data. There is no backend.
> واجهة أمامية ثابتة فقط. كل البيانات تجريبية. لا يوجد خادم.

---

## English

### Overview

UniVerse is a front-end prototype of a university website for a fictional institution made up of one faculty (engineering and computing), six programs and about 7,800 students. It combines the public site (about, programs, news, research, campus life) with student-facing tools (application form, fee calculator, course planner, dashboard, campus map, assistant).

It is a static site: plain HTML, CSS and JavaScript, no build step and no server.

### Features

- 64 pages: 32 in Arabic (RTL, site root) and 32 in English (LTR, `en/`), each with a language switch.
- Responsive layout, checked at 390 px (mobile) and 1440 px (desktop). Program tables turn into cards on small screens.
- Programs and courses with filters and search.
- Online application form with step-by-step validation and a review step.
- Fee calculator, course planner and a personal dashboard (saved in the browser).
- Academic calendar, events with registration form, news, research, alumni, staff directory.
- Campus map (simplified diagram, not to scale).
- Site-wide search.
- Rule-based assistant that answers from the site's own data.
- Keyboard-friendly navigation with visible focus.

### Project structure

```
.
├── index.html, landing.html, ...   Arabic pages (RTL)
├── en/                             English mirror of every page (LTR)
├── 404.html
└── assets/
    ├── site.css, v10.css, v11.css  Styles (v11 loads last)
    ├── site.js                     Shared behavior (header, menus, switch, reveals)
    ├── js/
    │   ├── uv-data.js              Sample data: programs, news, directory
    │   ├── uv-courses.js           Course catalog data
    │   ├── uv-planner.js, uv-dash.js, uv-tools.js, uv-journey.js
    │   ├── uv-assistant.js         Rule-based assistant
    │   └── search.js               Site search
    ├── fonts/, photos/, video/     Static media
    └── logo*, favicon*             Brand files
```

### How to run

No install is needed.

1. Clone or download the repository.
2. Open `index.html` in a browser, or serve the folder:

```bash
python3 -m http.server 8000
# then open http://localhost:8000
```

Serving over HTTP is recommended so that browser storage and relative links behave the same on every machine. The site can be hosted as-is on GitHub Pages or any static host.

### Tech

HTML5, CSS3, vanilla JavaScript. No framework, no package manager, no build tools. Browser `localStorage` is used for the planner, dashboard and assistant memory.

### Honest limits

- **Sample data.** Programs, numbers, dates, fees, news, research items and the staff directory are examples for the project, not real institutional data. The footer carries a note saying so.
- **No backend.** Forms (application, event registration, contact, login) do not send anything anywhere. Data that you enter stays in your own browser and is lost if you clear site storage. The login and portal pages are demonstrations, not real authentication.
- **The assistant is not AI.** It matches words against fixed rules and the site's data, tolerates small typos, and runs fully in the browser. It does not use a language model and sends no questions to any service. It can only answer what the site data covers.
- **Photos.** The images are stills of a single building. They should be replaced with real photos.
- **Testing scope.** Automated checks covered all 64 pages at 390 px and 1440 px (no console errors, no horizontal overflow, no broken links or assets), plus a language-mixing check and a keyboard check on a few pages. Mobile was tested by emulation, not on real devices. Visual review was done on a sample of pages, not every page by eye. This is not a substitute for human proofreading.
- **Browsers.** Tested in a Chromium-based browser only.

### Credits

Design and code: the project author. No third-party university assets, logos or text are used. UniVerse is a fictional name used for a student project.

---

## العربية

### نظرة عامة

UniVerse نموذج أولي لواجهة موقع جامعي لجامعة افتراضية فيها كلية واحدة (الهندسة والحاسبات)، وستة برامج، وحوالي 7,800 طالب. يجمع الموقع التعريفي (عن الجامعة، البرامج، الأخبار، الأبحاث، الحياة الجامعية) مع أدوات الطالب (نموذج التقديم، حاسبة المصروفات، مخطط المقررات، لوحة الطالب، خريطة الحرم، المساعد).

الموقع ثابت: HTML وCSS وJavaScript فقط، بدون بناء وبدون خادم.

### المزايا

- 64 صفحة: 32 بالعربية (من اليمين لليسار، في الجذر) و32 بالإنجليزية (داخل `en/`)، وفي كل صفحة زر تبديل اللغة.
- تصميم متجاوب، اتفحص على عرض 390 للموبايل و1440 للديسكتوب. جداول البرامج بتتحول لكروت على الشاشات الصغيرة.
- برامج ومقررات مع فلاتر وبحث.
- نموذج تقديم إلكتروني بخطوات وتحقق ومراجعة قبل الإرسال.
- حاسبة مصروفات، ومخطط مقررات، ولوحة شخصية (بتتحفظ في المتصفح).
- تقويم أكاديمي، وفعاليات مع نموذج تسجيل، وأخبار، وأبحاث، وخريجين، ودليل أعضاء.
- خريطة الحرم (مخطط مبسط وليس بمقياس رسم).
- بحث داخل الموقع كله.
- مساعد بقواعد ثابتة يجيب من بيانات الموقع.
- تنقل بالكيبورد مع تمييز واضح للعنصر المحدد.

### هيكل المشروع

نفس الشجرة الموضحة في القسم الإنجليزي أعلاه.

### التشغيل

مفيش تثبيت مطلوب.

1. نزّل المشروع أو اعمل clone.
2. افتح `index.html` في المتصفح، أو شغّل المجلد على خادم محلي:

```bash
python3 -m http.server 8000
# وافتح http://localhost:8000
```

يفضل التشغيل عبر HTTP عشان التخزين في المتصفح والروابط النسبية تشتغل بنفس الشكل على كل الأجهزة. ينفع ينشر زي ما هو على GitHub Pages أو أي استضافة ثابتة.

### التقنيات

HTML5 وCSS3 وJavaScript بدون أطر. مفيش مدير حزم ولا أدوات بناء. بيستخدم `localStorage` في المتصفح للمخطط واللوحة وذاكرة المساعد.

### حدود صريحة

- **بيانات تجريبية.** البرامج والأرقام والمواعيد والمصروفات والأخبار والأبحاث ودليل الأعضاء أمثلة للمشروع وليست بيانات مؤسسية حقيقية. في الفوتر ملاحظة بذلك.
- **لا يوجد خادم.** النماذج (التقديم، تسجيل الفعاليات، التواصل، الدخول) لا ترسل أي شيء لأي جهة. اللي تكتبه بيفضل في متصفحك وبيضيع لو مسحت بيانات الموقع. صفحات الدخول والبوابة عرض توضيحي وليست مصادقة حقيقية.
- **المساعد ليس ذكاءً اصطناعيًا.** بيطابق الكلمات مع قواعد ثابتة وبيانات الموقع، ويتحمل الأخطاء الإملائية البسيطة، ويعمل بالكامل داخل المتصفح. لا يستخدم نموذج لغة ولا يرسل أسئلتك لأي خدمة، ولا يجيب إلا عن اللي تغطيه بيانات الموقع.
- **الصور.** كلها لقطات لمبنى واحد، والأفضل استبدالها بصور حقيقية.
- **نطاق الاختبار.** الفحص الآلي شمل الـ 64 صفحة على 390 و1440 (بدون أخطاء كونسول، أو تمدد أفقي، أو روابط وملفات مكسورة)، مع فحص خلط اللغات وفحص الكيبورد على عدد من الصفحات. الموبايل اتجرب بمحاكاة وليس على أجهزة حقيقية. المراجعة بالعين كانت على عينة من الصفحات وليست كلها. وده لا يغني عن التدقيق اللغوي البشري.
- **المتصفحات.** اتجرب على متصفح مبني على Chromium فقط.

### الملكية

التصميم والكود: صاحب المشروع. لا توجد أي أصول أو شعارات أو نصوص من جامعات أخرى. UniVerse اسم افتراضي لمشروع طلابي.
