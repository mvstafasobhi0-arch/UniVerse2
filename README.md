<div align="center">

<img src="docs/banner.svg" alt="UniVerse" width="100%">

<br>

![HTML5](https://img.shields.io/badge/HTML5-8f1d40?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-8f1d40?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-8f1d40?style=for-the-badge&logo=javascript&logoColor=white)
![Pages](https://img.shields.io/badge/64_pages-AR_%2B_EN-c2335f?style=for-the-badge)
![RTL](https://img.shields.io/badge/RTL_%2F_LTR-supported-5a0f26?style=for-the-badge)
![Backend](https://img.shields.io/badge/backend-none-3d0a1b?style=for-the-badge)
![Data](https://img.shields.io/badge/data-sample_only-c2335f?style=for-the-badge)

<img src="docs/typing.svg" alt="Static, bilingual, responsive, no backend, honest" width="80%">

**A bilingual (Arabic / English) university website. Graduation project.**
**موقع جامعي ثنائي اللغة، مشروع تخرج.**

</div>

<img src="docs/divider.svg" width="100%" alt="">

## 🎓 Overview

UniVerse is a front-end prototype for a fictional university with **one faculty** (engineering and computing), **six programs** and about **7,800 students**. It joins the public site (about, programs, news, research, campus life) with student tools (application form, fee calculator, course planner, dashboard, campus map, assistant).

It is plain HTML, CSS and JavaScript. No build step. No server.

## ✨ Features

| 🌍 Bilingual | 📱 Responsive | 🎓 Programs |
|:--|:--|:--|
| 32 Arabic pages (RTL) and 32 English pages (LTR), with a switch on every page | Checked at 390 px and 1440 px. Tables turn into cards on phones | Programs and courses with filters and search |

| 📝 Application | 🧮 Student tools | 🤖 Assistant |
|:--|:--|:--|
| Step-by-step form with validation and a review step | Fee calculator, course planner, personal dashboard | Rule-based, answers from the site's own data |

| 🗓️ Calendar and events | 🗺️ Campus map | ♿ Keyboard |
|:--|:--|:--|
| Academic calendar, events with a registration form | Simplified diagram, not to scale | Visible focus and keyboard navigation |

## 🖼️ Screenshots

<div align="center">

| Home (Arabic) | Home (English) |
|:--:|:--:|
| <img src="docs/screenshots/home-ar.jpg" width="440" alt="Arabic home page"> | <img src="docs/screenshots/home-en.jpg" width="440" alt="English home page"> |

| Assistant | Fee calculator | Campus map |
|:--:|:--:|:--:|
| <img src="docs/screenshots/assistant.jpg" width="290" alt="Assistant"> | <img src="docs/screenshots/calculator.jpg" width="290" alt="Fee calculator"> | <img src="docs/screenshots/campus-map.jpg" width="290" alt="Campus map"> |

<img src="docs/screenshots/programs-mobile.jpg" width="220" alt="Programs on mobile">

</div>

<img src="docs/divider.svg" width="100%" alt="">

## 🗂️ Structure

<details>
<summary><b>Show the folder tree</b></summary>

```
.
├── index.html, landing.html, ...   Arabic pages (RTL)
├── en/                             English mirror of every page (LTR)
├── 404.html
├── docs/                           README banner, divider, screenshots
└── assets/
    ├── site.css, v10.css, v11.css  Styles (v11 loads last)
    ├── site.js                     Header, menus, language switch
    ├── js/
    │   ├── uv-data.js              Sample data
    │   ├── uv-courses.js           Course catalog
    │   ├── uv-planner.js, uv-dash.js, uv-tools.js, uv-journey.js
    │   ├── uv-assistant.js         Rule-based assistant
    │   └── search.js               Site search
    ├── fonts/, photos/, video/
    └── logo*, favicon*
```

</details>

## 🚀 Run it

```bash
git clone <your-repo-url>
cd <repo-folder>
python3 -m http.server 8000
# open http://localhost:8000
```

No install. You can also open `index.html` directly. It works on GitHub Pages or any static host.

## 🧰 Tech

`HTML5` · `CSS3` · `Vanilla JavaScript` · no framework, no package manager, no build tools. The browser's `localStorage` keeps the planner, dashboard and assistant memory.

## ⚠️ Honest limits

<details open>
<summary><b>Read this before judging the project</b></summary>

- **Sample data.** Programs, numbers, dates, fees, news, research and the staff directory are examples, not real institutional data. The footer says so.
- **No backend.** Forms (application, events, contact, login) send nothing anywhere. What you type stays in your browser and is lost if you clear site data. Login and portal pages are demonstrations, not real authentication.
- **The assistant is not AI.** It matches words against fixed rules and the site data, tolerates small typos, and runs fully in the browser. No language model, no external service.
- **Photos.** All images are stills of one building. Real photos should replace them.
- **Testing.** Automated checks ran on all 64 pages at 390 px and 1440 px: no console errors, no horizontal overflow, no broken links or assets. Language-mixing and keyboard checks ran on a sample. Mobile was emulated, not tested on real devices. Visual review covered a sample of pages. Chromium only. This does not replace human proofreading.

</details>

<details>
<summary><b>🇪🇬 بالعربي</b></summary>

<div dir="rtl">

**UniVerse** نموذج أولي لموقع جامعة افتراضية فيها كلية واحدة (الهندسة والحاسبات) وستة برامج وحوالي 7,800 طالب. فيه الموقع التعريفي وأدوات الطالب (التقديم، حاسبة المصروفات، مخطط المقررات، اللوحة، خريطة الحرم، المساعد).

- 64 صفحة: 32 عربي و32 إنجليزي، وزر تبديل اللغة في كل صفحة.
- متجاوب، اتفحص على 390 و1440.
- التشغيل: `python3 -m http.server 8000` وافتح `http://localhost:8000`.

**حدود صريحة**

- كل البيانات تجريبية وليست بيانات مؤسسية حقيقية.
- مفيش خادم: النماذج لا ترسل أي شيء، وصفحات الدخول عرض توضيحي.
- المساعد بقواعد ثابتة وليس ذكاءً اصطناعيًا.
- الصور كلها لمبنى واحد.
- الفحص الآلي شمل كل الصفحات، والمراجعة بالعين كانت على عينة، والموبايل بمحاكاة، وChromium فقط.

</div>

</details>

<img src="docs/divider.svg" width="100%" alt="">

<div align="center">

UniVerse is a fictional name for a student project. No assets, logos or text from other universities are used.

</div>
