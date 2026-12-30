# Hi there, I'm Ammar Al-Banna 👋

**Computer Science and Engineering Graduate**

Computer engineer working where software meets design. I focus on automation, data organization and interface design, building web and desktop apps that are clear and easy to use.

**🌐 [ammar-banna.github.io](https://ammar-banna.github.io)** (English and Arabic)

## 🛠️ Skills

* **Software Development:** Web Development, Desktop Apps, Automation, Arabic Support *(Python, PyQt, HTML/CSS, JavaScript, SQL, PowerShell)*
* **Working with AI:** Prompt Structuring, Task Breakdown, AI-assisted Debugging, Output Review
* **Data:** Data Cleaning, Data Structuring, Import & Export, Database Design, Advanced Excel
* **Design:** Interface Design, Logo Design, App Icons, Artistic Drawing, Adobe Photoshop
* **Systems & Hardware:** PC Assembly, Troubleshooting, Performance Tuning, Networking Basics
* **Documentation & Communication:** Technical Docs, Presentations, Technical Diagrams, Translation

## 🚀 Featured Projects

### 💻 Web Applications
* **[University Classroom Booking System](https://AmmarMBanna.pythonanywhere.com)** ([code](https://github.com/Ammar-Banna/University-Classroom-Booking-System)): A bilingual web app for booking classrooms from interactive floor maps and weekly schedules, with no double bookings. *(Python, Flask, SQLite, HTML, CSS, JS, Docker)*
* **[ASP.NET Survey System](https://surveyasp8.runasp.net/)** ([code](https://github.com/Ammar-Banna/ASP.NET-Survey-System)): A bilingual survey platform: build surveys with branching and 17 question types, share by link or QR, and watch results live. *(C#, ASP.NET Core 10, Razor Pages, SQL Server, Dapper, Docker)*

### ⚙️ Automation Tools
* **[UHB Maintenance Tool](https://github.com/Ammar-Banna/UHB-Maintenance-Tool)**: A portable Windows tool that installs software, applies settings, verifies the result and saves a report per device. The first version, in PowerShell, cut setup time by 50%. *(C#, .NET 10, WPF)*
* **[Auto Reply Typer](https://github.com/Ammar-Banna/Auto-Reply-Typer)**: A Windows side panel that inserts ready-made Arabic and English replies into any program with one click. *(C#, .NET 10, WPF)*

### 🗂️ Desktop Applications
* **[Phone Directory & Business Cards](https://github.com/Ammar-Banna/Contact-Business-Card-Manager)**: A desktop phone directory with forgiving search that turns every contact into a printable business card. *(Python, PyQt6, Excel/CSV/vCard/JSON)*

## 💼 Experience & Education

* **Systems Support Engineer (CO-OP)** | *University of Hafr Al-Batin* (Jan 2025 - Aug 2025)
    * Automated setup tasks via PowerShell GUIs.
    * Developed PyQt applications for data management.
    * Managed hardware inventory and server rack organization.
* **Bachelor of Computer Science and Engineering** | *University of Hafr Al-Batin* (Aug 2020 - Jan 2026)

## 📫 Let's Connect

* **Email:** [ammar.m.banna@gmail.com](mailto:ammar.m.banna@gmail.com)
* **LinkedIn:** [www.linkedin.com/in/ammar-al-banna](https://www.linkedin.com/in/ammar-al-banna)
* **Portfolio:** [Ammar-Banna.github.io](https://Ammar-Banna.github.io)

---

## 🧩 About this website

Plain HTML, CSS and JavaScript, with no framework and no build step. Everything is self-hosted and nothing tracks visitors.

| Path | What it holds |
|---|---|
| `index.html`, `projects.html`, `skills.html`, `cv.html`, `404.html` | The pages, with their English text |
| `js/translations.js` | Every text, in English and Arabic |
| `js/main.js` | Header and footer, language, theme, menu, carousels, image viewer |
| `css/style.css` | All styles; colours and sizes are set at the top |
| `css/fonts.css` | The self-hosted font |
| `assets/` | Images, icons (`icons.svg`), fonts and the CV |
| `tools/` | Checks that also run on GitHub, and the site monitor |

**Changing a text:** edit it in `js/translations.js` (both languages), and the English one in its page too. Then run `python3 tools/check-site.py`.

**Changing the inline script in a page's `<head>`:** run `python3 tools/update-csp.py` afterwards, or browsers will block it.

**Previewing:** `python3 -m http.server`, then open http://localhost:8000
