/**
 * Professional Portfolio Scripts
 * Author: Ammar Al-Banna
 * Description: Handles dual-language support, interactive UI elements 
 * (lightboxes, carousels), and scroll animations across the portfolio.
 */

// =========================================
// 1. Unified Translations Repository
// =========================================
const translations = {
    en: {
        langBtn: "AR",
        dir: "ltr",
        
        // Common
        projectsBtn: "Projects",
        cvBtn: "CV",
        skillsBtn: "Skills",
        profileBtn: "Home",
        location: "Saudi Arabia, Al-Sharqiya",
        footerText: "© 2026 Ammar Al-Banna. All Rights Reserved.",
        name: "Ammar Mohammed Al-Banna",
        jobTitle: "Computer Science and Engineering",
        
        // Index
        bio: "Computer engineer working where software meets design, building automation tools and web and desktop apps that are clear and easy to use.",
        linkName: "Ammar Al-Banna",

        // Projects
        projectsTitle: "Projects",
        webAppsTitle: "Web Applications",
        bookingTitle: "University Classroom Booking System",
        bookingDesc: "A bilingual (Arabic/English) web app for booking university classrooms: find a room on interactive floor maps, see its weekly schedule, and book up to four hours in a few taps.",
        techUsed: "Technologies Used",
        howLook: "How does it look?",
        howWork: "How it works?",
        surveyTitle: "ASP.NET Survey System",
        surveyDesc: "A bilingual (Arabic/English) survey platform: sign up, build up to 4 surveys with branching and 17 question types, share them by link or QR, and watch results live.",
        whyBuilt: "Why was the project built?",
        bookingWhy: "To replace manual room coordination and end double bookings. My graduation project, since hardened: when hundreds of users race for the same slot, exactly one booking wins, and it held up in tests with 600 concurrent users.",
        surveyWhy: "Started as a course assignment in ASP.NET WebForms, then rebuilt from scratch on ASP.NET Core 10 to production standards: two-step verification, a visual builder with autosave and undo, live results, abuse reporting, and accessibility checked against WCAG 2.2 AA in both languages.",
        surveyTryNote: "Take the <a href=\"https://surveyasp8.runasp.net/demo\" target=\"_blank\" rel=\"noopener\">demo survey</a> without an account, or sign up and build your own.",
        emailLabel: "Email:",
        userLabel: "Username:",
        passLabel: "Password:", 
        tryBtn: "Try",
        autoToolsTitle: "Automation Tools",
        deviceSetupTitle: "Device Setup Tool",
        deviceSetupDesc: "A portable Windows tool that prepares university computers from a USB drive: it recognises each installer and fills in its silent options, installs by device group, verifies the result and saves a report for each device.",
        deviceSetupWhy: "To end the slow, repetitive manual setup of new computers. The first version, a PowerShell tool from my co-op training, cut setup time by 50%; this one is a full rebuild in C# with an Arabic and English interface.",
        autoTypingTitle: "Auto Reply Typer",
        autoTypingDesc: "A Windows side panel that inserts your ready-made Arabic and English replies into any program with one click, with search, favourites and fill-in fields.",
        autoTypingWhy: "To save the time spent retyping or copying the same replies every day. It began as a PowerShell script and is now a C# app: replies arrive whole, the clipboard is restored, and your data stays on your device.",
        desktopAppsTitle: "Desktop Applications",
        contactCardTitle: "Phone Directory & Business Cards",
        contactCardDesc: "A desktop phone directory that sits at the side of the screen, finds any colleague in seconds, and turns every contact into a printable digital business card. Arabic and English.",
        contactCardWhy: "To turn contact spreadsheets into interactive cards that are easy to find, share and print, all on your own computer.",
        keyFeatures: "Key Features:",
        feature1: "Print and export: card or A4 size, PDF or image, or copy and share.",
        feature2: "Many sources: Excel, CSV, vCard and JSON merged into one list, with a preview before import and undo after it.",
        feature3: "Forgiving search: ignores Arabic spelling variants and typos, then one click opens an e-mail or a WhatsApp chat.",
        repoText: "The source code and documentation are on GitHub.",
        repoBtn: "Visit repository",

        // Skills
        pageTitle: "Skills",
        pageHeader: "Professional Skills",
        pageSub: "The tools I work with, and where I've used them.",
        usedIn: "Used in:",
        techTitle: "Software Development",
        techDesc: "I develop software and systems across different languages and frameworks.",
        techC1: "Web Development", techC2: "Desktop Apps", techC3: "Automation", techC4: "Arabic Support",
        techProof: "Classroom booking system, survey system, automation tools, <a href=\"https://github.com/Novalist-Project/novalist-official/releases/tag/v3.8.0\" target=\"_blank\" rel=\"noopener\" translate=\"no\">Novalist</a>",
        aiTitle: "Working with AI",
        aiDesc: "Experienced in using and directing AI models in my daily coding work.",
        aiProof: "Improving and refining this website with Claude Code",
        aiC1: "Prompt Structuring", aiC2: "Task Breakdown", aiC3: "AI-assisted Debugging", aiC4: "Output Review",
        dataTitle: "Data",
        dataDesc: "I turn scattered data into organized tables, ready for calculations, sorting and inventory.",
        dataC1: "Data Cleaning", dataC2: "Data Structuring", dataC3: "Import & Export", dataC4: "Database Design",
        dataProof: "Excel import in the phone directory, databases for the booking and survey systems",
        designTitle: "Design",
        designDesc: "I've been designing and drawing since I was young.",
        designC1: "Interface Design", designC2: "Logo Design", designC3: "App Icons", designC4: "Artistic Drawing",
        designProof: "Classroom booking system interface, icon for the university phone-directory app",
        sysTitle: "Systems & Hardware",
        sysDesc: "Hands-on hardware work, including part replacement, inventory and server racks.",
        sysC1: "PC Assembly", sysC2: "Troubleshooting", sysC3: "Performance Tuning", sysC4: "Networking Basics",
        sysProof: "Co-op training, Deanship of E-Learning and Digital Transformation",
        addTitle: "Documentation & Communication",
        addDesc: "I turn complex technical work into clear reports and presentations anyone can follow.",
        addC1: "Technical Docs", addC2: "Presentations", addC3: "Technical Diagrams", addC4: "Translation",
        addProof: "RTL vs LTR explainer diagram for <a href=\"https://github.com/Novalist-Project/novalist-official/releases/tag/v3.8.0\" target=\"_blank\" rel=\"noopener\" translate=\"no\">Novalist</a>",

        // CV
        cvTitlePage: "Curriculum Vitae",
        summary: "Computer engineer working where software meets design. I focus on <strong>automation</strong>, <strong>data organization</strong> and <strong>interface design</strong>, building web and desktop apps that are clear and easy to use.",
        expTitle: "Work Experience",
        jobTitleExp: "Systems Support Engineer (CO-OP)",
        jobLocation: "Deanship of E-Learning and digital transformation, University of Hafr Al-Batin",
        jobDesc: "<li>Automated computer setup and maintenance tasks via PowerShell GUIs, reducing execution time by 50%.</li><li>Developed a PyQt desktop application for interactive contact and business card management.</li><li>Managed hardware inventory, component replacement, and server rack organization.</li>",
        eduTitle: "Education",
        degreeTitle: "Bachelor of Computer Science and Engineering",
        uniName: "University of Hafr Al-Batin",
        eduDesc: "<li>Graduation project: Designed a conflict-free scheduling system and a visually optimized interface for university hall bookings.</li>",
        skillsTitleCV: "Skills", 
        techSkills: "Technical Skills", techTags: '<span class="tag">Python</span><span class="tag">PyQt</span><span class="tag">HTML/CSS</span><span class="tag">JavaScript</span><span class="tag">SQL</span><span class="tag">PowerShell</span>',
        aiSkills: "AI Interaction", aiTags: '<span class="tag">Prompt Engineering</span><span class="tag">Task Formulation</span><span class="tag">Effective AI Communication</span>',
        dataSkills: "Data & Analysis", dataTags: '<span class="tag">Data Structuring</span><span class="tag">Complex Data Analysis</span><span class="tag">Advanced Excel</span>',
        designSkills: "Design & Creativity", designTags: '<span class="tag">UI/UX Design</span><span class="tag">Adobe Photoshop</span><span class="tag">Sketching & Digital Art</span>',
        sysSkills: "Systems & Hardware", sysTags: '<span class="tag">PC Assembly</span><span class="tag">Hardware Troubleshooting</span><span class="tag">System Optimization</span>',
        addSkills: "Additional Skills", addTags: '<span class="tag">Technical Documentation</span><span class="tag">Presentation Design</span>',
        langSectionTitle: "Languages",
        arabicTitle: "Arabic",
        arabicLevel: "Native",
        arabicDesc: "Mother tongue, fluent in reading, writing, and professional communication.",
        englishTitle: "English",
        englishLevel: "Proficient",
        englishDesc: "Strong ability in technical reading, writing documentation, and seamless professional communication.",
        downloadCvBtn: "Download CV",

        // Page titles, a11y & filter
        skipLink: "Skip to content",
        title_index: "Ammar Al-Banna | Computer Science & Engineering Portfolio",
        title_projects: "Projects | Ammar Al-Banna",
        title_cv: "CV | Ammar Al-Banna",
        title_skills: "Skills | Ammar Al-Banna",
        brandFirst: "Ammar",
        brandLast: "Al-Banna",
        cvFileTitle: "Ammar Al-Banna — CV",
        cvFileMeta: "PDF document · tap the preview to open",
        themeAria: "Toggle dark mode",
        menuAria: "Open menu",
        mainNav: "Main navigation",
        exploreTitle: "Explore",
        exploreProjects: "Web apps, automation tools and desktop applications I have built.",
        exploreSkills: "Engineering, AI, data, design and hardware — in detail.",
        exploreCv: "Experience, education, certificates and a downloadable PDF.",
        contactTitle: "Get in touch",
        projectsSub: "Selected work across web, automation and desktop development.",
        cvSub: "Experience, education, skills and certificates.",
        badgeWeb: "Web App",
        badgePlatform: "Web Platform",
        oldVideoLink: "Video of an earlier version",
        srcAria: "Source code on GitHub",
        altBk1: "Weekly schedule of a room: free slots, my bookings and booked slots",
        altBk2: "Interactive floor map with clickable rooms",
        altBk3: "Room list with search and capacity filter",
        altBk4: "Booking form with duration and purpose",
        altBk5: "The weekly schedule on a phone",
        altBk6: "Home page of the booking system",
        oldVideoNote: "The video shows the first version, built with PowerShell.",
        altDv1: "Task list for a device group, checked before the run starts",
        altDv2: "Setup in progress, with the result of each task",
        altDv3: "Final summary: what succeeded, what failed and why",
        altDv4: "Program editor with the silent install options filled in automatically",
        altTp1: "The reply panel in light and dark themes",
        altPd1: "Digital business card with print, send, share and copy buttons",
        altPd2: "The directory window in English and Arabic",
        altPd3: "Print, export and copy menus open on the card",
        altPd4: "Import preview listing new contacts and rows to check",
        altSv1: "Home page of the survey platform",
        altSv2: "Survey builder with bilingual fields and branching to sections",
        altSv3: "Results overview: responses, average time and responses per day",
        altSv4: "Per-question results with charts and a word cloud",
        altSv5: "Answering a survey: emoji mood scale and a one-choice question",
        altSv6: "The survey in Arabic on a phone",
        altSv7: "My surveys dashboard: 3 of 4 surveys used",
        badgeAuto: "Automation",
        badgeDesktop: "Desktop App",
        credTitle: "Demo login",
        prevImg: "Previous image",
        nextImg: "Next image",
        close: "Close",
        demoVideo: "Project demo video",
        dateWorkFrom: "Jan 2025",
        dateWorkTo: "Aug 2025",
        dateEduFrom: "Aug 2020",
        dateEduTo: "Jan 2026",
        playVideo: "Play demo video",
        videoNote: "Loads from YouTube when you press play",
        watchOnYt: "Watch on YouTube",
        imageViewer: "Image viewer",
        openPdf: "Open PDF",
        langAria: "AR – Switch to Arabic",
        footerNav: "Footer navigation",
        avatarAlt: "Ammar Al-Banna",
        coopAlt: "Experience certificate",
        uniAlt: "Degree certificate",
        behAlt: "Behavior certificate",
        cvPrevAlt: "CV preview"
    },
    ar: {
        langBtn: "EN",
        dir: "rtl",
        
        // Common
        projectsBtn: "المشاريع",
        cvBtn: "السيرة الذاتية",
        skillsBtn: "المهارات",
        profileBtn: "الرئيسية",
        location: "المملكة العربية السعودية، الشرقية",
        footerText: "© 2026 عمار البنا. جميع الحقوق محفوظة.",
        name: "عمار محمد البنا",
        jobTitle: "علوم وهندسة الحاسب",
        
        // Index
        bio: "مهندس حاسوب يجمع بين البرمجة والتصميم، أبني أدوات أتمتة وتطبيقات ويب ومكتبية واضحة وسهلة الاستخدام.",
        linkName: "عمار البنا",

        // Projects
        projectsTitle: "المشاريع",
        webAppsTitle: "تطبيقات الويب",
        bookingTitle: "نظام حجز القاعات الجامعية",
        bookingDesc: "تطبيق ويب ثنائي اللغة (عربي/إنجليزي) لحجز القاعات الجامعية: اختر القاعة من خرائط تفاعلية للطوابق، وشاهد جدولها الأسبوعي، واحجز حتى أربع ساعات بضغطات قليلة.",
        techUsed: "التقنيات المستخدمة",
        howLook: "كيف يبدو النظام؟",
        howWork: "كيف يعمل النظام؟",
        surveyTitle: "نظام الاستبيانات ASP.NET",
        surveyDesc: "منصة استبيانات ثنائية اللغة (عربي/إنجليزي): سجّل، وابنِ حتى 4 استبيانات بأسئلة متفرّعة و17 نوعاً من الأسئلة، وشاركها برابط أو رمز QR، وتابع النتائج مباشرة.",
        whyBuilt: "لماذا تم بناء المشروع؟",
        bookingWhy: "ليحل محل التنسيق اليدوي للقاعات وينهي الحجوزات المزدوجة. بدأ مشروع تخرجي ثم طوّرته: إذا تسابق مئات المستخدمين على الموعد نفسه يُقبل حجز واحد فقط، وصمد في اختبار بـ 600 مستخدم متزامن.",
        surveyWhy: "بدأ تكليفاً في مقرر برمجة باستخدام ASP.NET WebForms، ثم أُعيد بناؤه من الصفر على ASP.NET Core 10 بمعايير الإنتاج: تحقق بخطوتين، ومنشئ مرئي بحفظ تلقائي وتراجع، ونتائج مباشرة، وبلاغات عن الإساءة، وإمكانية وصول مُختبَرة وفق WCAG 2.2 AA باللغتين.",
        surveyTryNote: "جرّب <a href=\"https://surveyasp8.runasp.net/demo\" target=\"_blank\" rel=\"noopener\">الاستبيان التجريبي</a> من دون حساب، أو سجّل وأنشئ استبيانك.",
        emailLabel: "البريد:",
        userLabel: "اسم المستخدم:",
        passLabel: "كلمة المرور:",
        tryBtn: "تجربة",
        autoToolsTitle: "أدوات الأتمتة",
        deviceSetupTitle: "أداة تجهيز الأجهزة",
        deviceSetupDesc: "أداة ويندوز محمولة تجهّز أجهزة الجامعة من الفلاش مباشرة: تتعرف على نوع كل مثبّت وتعبّئ خيارات تثبيته الصامت، وتثبّت البرامج حسب مجموعة الجهاز، وتتحقق من النتيجة، وتحفظ تقريراً لكل جهاز.",
        deviceSetupWhy: "للتخلص من الإعداد اليدوي البطيء والمتكرر للأجهزة الجديدة. النسخة الأولى كانت أداة PowerShell من تدريبي التعاوني وقلّلت وقت الإعداد 50%، وهذه إعادة بناء كاملة بلغة C# وبواجهة عربية وإنجليزية.",
        autoTypingTitle: "الردود التلقائية",
        autoTypingDesc: "لوحة جانبية لويندوز تُدرج ردودك الجاهزة بالعربية والإنجليزية في أي برنامج بضغطة واحدة، مع بحث ومفضلة وحقول متغيرة.",
        autoTypingWhy: "لتوفير الوقت الضائع في كتابة الردود نفسها أو نسخها كل يوم. بدأت سكربت PowerShell وأصبحت تطبيقاً بلغة C#: يُدرج الرد كاملاً، ويعود محتوى الحافظة كما كان، وتبقى بياناتك على جهازك.",
        desktopAppsTitle: "تطبيقات سطح المكتب",
        contactCardTitle: "دليل الهاتف وبطاقات العمل",
        contactCardDesc: "دليل هاتف مكتبي يستقر على جانب الشاشة، ويجد أي زميل خلال ثوانٍ، ويحوّل كل جهة اتصال إلى بطاقة عمل رقمية قابلة للطباعة. بالعربية والإنجليزية.",
        contactCardWhy: "لتحويل جداول جهات الاتصال إلى بطاقات تفاعلية يسهل إيجادها ومشاركتها وطباعتها، وكل ذلك على جهازك.",
        keyFeatures: "أبرز المميزات:",
        feature1: "الطباعة والتصدير: بمقاس البطاقة أو A4، بصيغة PDF أو صورة، مع النسخ والمشاركة.",
        feature2: "مصادر متعددة: Excel وCSV وvCard وJSON في قائمة واحدة، مع معاينة قبل الاستيراد وتراجع بعده.",
        feature3: "بحث متسامح: يتجاهل اختلاف الهمزات والأخطاء الإملائية، وبضغطة تفتح رسالة بريد أو محادثة واتساب.",
        repoText: "الشيفرة المصدرية والتوثيق متاحان على GitHub.",
        repoBtn: "زيارة المستودع",

        // Skills
        pageTitle: "المهارات",
        pageHeader: "المهارات المهنية",
        pageSub: "الأدوات التي أعمل بها، وأين استخدمتها.",
        usedIn: "استُخدمت في:",
        techTitle: "تطوير البرمجيات",
        techDesc: "أعمل على تطوير البرامج والأنظمة بمختلف اللغات والأطر.",
        techC1: "تطوير الويب", techC2: "برامج سطح المكتب", techC3: "الأتمتة", techC4: "دعم اللغة العربية",
        techProof: "نظام حجز القاعات، نظام الاستبيانات، أدوات الأتمتة، <a href=\"https://github.com/Novalist-Project/novalist-official/releases/tag/v3.8.0\" target=\"_blank\" rel=\"noopener\" translate=\"no\">Novalist</a>",
        aiTitle: "العمل مع الذكاء الاصطناعي",
        aiDesc: "متمرس في استخدام نماذج الذكاء الاصطناعي وتوجيهها ضمن عملي اليومي في البرمجة.",
        aiProof: "تحسين هذا الموقع وتطويره باستخدام Claude Code",
        aiC1: "صياغة الأوامر", aiC2: "تقسيم المهام", aiC3: "تصحيح الأخطاء", aiC4: "مراجعة الناتج",
        dataTitle: "البيانات",
        dataDesc: "أحوّل البيانات المبعثرة إلى جداول منظمة، جاهزة للحسابات والفرز والجرد.",
        dataC1: "تنظيف البيانات", dataC2: "هيكلة البيانات", dataC3: "الاستيراد والتصدير", dataC4: "تصميم قواعد البيانات",
        dataProof: "استيراد Excel في دليل الهاتف، وقواعد بيانات نظامي الحجز والاستبيانات",
        designTitle: "التصميم",
        designDesc: "أعمل منذ الصغر على التصميم والرسم الفني.",
        designC1: "تصميم الواجهات", designC2: "تصميم الشعارات", designC3: "أيقونات التطبيقات", designC4: "الرسم الفني",
        designProof: "واجهة نظام حجز القاعات، أيقونة تطبيق دليل هاتف الجامعة",
        sysTitle: "الأنظمة والعتاد",
        sysDesc: "عمل ميداني على العتاد، يشمل استبدال القطع وجرد الأجهزة وتنظيم خزائن الخوادم.",
        sysC1: "تجميع الأجهزة", sysC2: "تشخيص الأعطال", sysC3: "تحسين الأداء", sysC4: "أساسيات الشبكات",
        sysProof: "التدريب التعاوني، عمادة التعلم الإلكتروني والتحول الرقمي",
        addTitle: "التوثيق والتواصل",
        addDesc: "أحوّل العمل التقني المعقد إلى تقارير وعروض تقديمية واضحة يفهمها الجميع.",
        addC1: "التوثيق التقني", addC2: "العروض التقديمية", addC3: "المخططات التقنية", addC4: "الترجمة",
        addProof: "مخطط RTL مقابل LTR لبرنامج <a href=\"https://github.com/Novalist-Project/novalist-official/releases/tag/v3.8.0\" target=\"_blank\" rel=\"noopener\" translate=\"no\">Novalist</a>",

        // CV
        cvTitlePage: "السيرة الذاتية",
        summary: "مهندس حاسوب يجمع بين البرمجة والتصميم. أعمل على <strong>الأتمتة</strong> و<strong>تنظيم البيانات</strong> و<strong>تصميم الواجهات</strong>، وأبني تطبيقات ويب ومكتبية واضحة وسهلة الاستخدام.",
        expTitle: "الخبرة العملية",
        jobTitleExp: "مهندس دعم أنظمة (تدريب تعاوني)",
        jobLocation: "عمادة التعلم الإلكتروني والتحول الرقمي، جامعة حفر الباطن",
        jobDesc: "<li>أتمتة إعداد وصيانة أجهزة الكمبيوتر عبر واجهات PowerShell، مما قلل وقت التنفيذ بنسبة 50%.</li><li>تطوير تطبيق مكتبي تفاعلي (PyQt) لإدارة جهات الاتصال وبطاقات العمل.</li><li>إدارة جرد الأجهزة، استبدال القطع، وتنظيم خوادم الشبكة بدقة.</li>",
        eduTitle: "التعليم",
        degreeTitle: "بكالوريوس علوم وهندسة الحاسب الآلي",
        uniName: "جامعة حفر الباطن",
        eduDesc: "<li>مشروع التخرج: تصميم نظام جدولة خالٍ من التعارضات بواجهة محسنة بصرياً لحجوزات قاعات الجامعة.</li>",
        skillsTitleCV: "المهارات", 
        techSkills: "المهارات التقنية", techTags: '<span class="tag">Python</span><span class="tag">PyQt</span><span class="tag">HTML/CSS</span><span class="tag">JavaScript</span><span class="tag">SQL</span><span class="tag">PowerShell</span>',
        aiSkills: "التفاعل مع الذكاء الاصطناعي", aiTags: '<span class="tag">هندسة الأوامر (Prompting)</span><span class="tag">صياغة المهام</span><span class="tag">التواصل الفعال مع الـ AI</span>',
        dataSkills: "البيانات والتحليل", dataTags: '<span class="tag">هيكلة البيانات</span><span class="tag">تحليل البيانات المعقدة</span><span class="tag">إكسل المتقدم</span>',
        designSkills: "التصميم والإبداع", designTags: '<span class="tag">تصميم UI/UX</span><span class="tag">أدوبي فوتوشوب</span><span class="tag">الرسم والفن الرقمي</span>',
        sysSkills: "الأنظمة والأجهزة", sysTags: '<span class="tag">تجميع الحواسيب</span><span class="tag">اكتشاف الأعطال وإصلاحها</span><span class="tag">تحسين الأنظمة</span>',
        addSkills: "مهارات إضافية", addTags: '<span class="tag">التوثيق التقني</span><span class="tag">تصميم العروض التقديمية</span>',
        langSectionTitle: "اللغات",
        arabicTitle: "العربية",
        arabicLevel: "اللغة الأم",
        arabicDesc: "اللغة الأم، طلاقة تامة في القراءة والكتابة والتواصل المهني.",
        englishTitle: "الإنجليزية",
        englishLevel: "متقن",
        englishDesc: "قدرة قوية على القراءة التقنية، كتابة التوثيقات، والتواصل المهني السلس.",
        downloadCvBtn: "تنزيل السيرة الذاتية",

        // Page titles, a11y & filter
        skipLink: "تخطَّ إلى المحتوى",
        title_index: "عمار البنا | بورتفوليو علوم وهندسة الحاسب",
        title_projects: "المشاريع | عمار البنا",
        title_cv: "السيرة الذاتية | عمار البنا",
        title_skills: "المهارات | عمار البنا",
        brandFirst: "عمار",
        brandLast: "البنا",
        cvFileTitle: "عمار البنا — السيرة الذاتية",
        cvFileMeta: "ملف PDF · اضغط على المعاينة لفتحه",
        themeAria: "تبديل الوضع الداكن",
        menuAria: "فتح القائمة",
        mainNav: "التنقل الرئيسي",
        exploreTitle: "استكشف",
        exploreProjects: "تطبيقات ويب وأدوات أتمتة وتطبيقات سطح مكتب قمت ببنائها.",
        exploreSkills: "الهندسة والذكاء الاصطناعي والبيانات والتصميم والعتاد بالتفصيل.",
        exploreCv: "الخبرات والتعليم والشهادات مع ملف PDF للتنزيل.",
        contactTitle: "تواصل معي",
        projectsSub: "أعمال مختارة في تطوير الويب والأتمتة وتطبيقات سطح المكتب.",
        cvSub: "الخبرات والتعليم والمهارات والشهادات.",
        badgeWeb: "تطبيق ويب",
        badgePlatform: "منصة ويب",
        oldVideoLink: "فيديو لنسخة سابقة",
        srcAria: "الشيفرة المصدرية على GitHub",
        altBk1: "الجدول الأسبوعي لقاعة: المواعيد المتاحة وحجوزاتي والمواعيد المحجوزة",
        altBk2: "خريطة تفاعلية للطابق بقاعات قابلة للضغط",
        altBk3: "قائمة القاعات مع البحث والتصفية حسب السعة",
        altBk4: "نموذج الحجز بالمدة والغرض",
        altBk5: "الجدول الأسبوعي على الجوال",
        altBk6: "الصفحة الرئيسية لنظام الحجز",
        oldVideoNote: "الفيديو للنسخة الأولى المبنية بـ PowerShell.",
        altDv1: "قائمة مهام مجموعة الأجهزة للمراجعة قبل البدء",
        altDv2: "التجهيز أثناء التنفيذ مع نتيجة كل مهمة",
        altDv3: "الملخص النهائي: ما نجح وما فشل وسبب الفشل",
        altDv4: "محرر البرامج وخيارات التثبيت الصامت معبّأة تلقائياً",
        altTp1: "لوحة الردود بالمظهرين الفاتح والداكن",
        altPd1: "بطاقة عمل رقمية بأزرار الطباعة والإرسال والمشاركة والنسخ",
        altPd2: "نافذة الدليل بالإنجليزية والعربية",
        altPd3: "قوائم الطباعة والتصدير والنسخ مفتوحة على البطاقة",
        altPd4: "معاينة الاستيراد: جهات الاتصال الجديدة والصفوف التي تحتاج مراجعة",
        altSv1: "الصفحة الرئيسية لمنصة الاستبيانات",
        altSv2: "منشئ الاستبيانات بحقول باللغتين وتفرّع إلى الأقسام",
        altSv3: "ملخص النتائج: عدد الردود ومتوسط الوقت والردود اليومية",
        altSv4: "نتائج كل سؤال برسوم بيانية وسحابة كلمات",
        altSv5: "الإجابة عن استبيان: مقياس مزاج بالوجوه التعبيرية وسؤال باختيار واحد",
        altSv6: "الاستبيان بالعربية على الجوال",
        altSv7: "لوحة «استبياناتي»: 3 من 4 استبيانات مستخدمة",
        badgeAuto: "أتمتة",
        badgeDesktop: "تطبيق سطح مكتب",
        credTitle: "حساب تجريبي",
        prevImg: "الصورة السابقة",
        nextImg: "الصورة التالية",
        close: "إغلاق",
        demoVideo: "فيديو توضيحي للمشروع",
        dateWorkFrom: "يناير 2025",
        dateWorkTo: "أغسطس 2025",
        dateEduFrom: "أغسطس 2020",
        dateEduTo: "يناير 2026",
        playVideo: "تشغيل الفيديو التوضيحي",
        videoNote: "يُحمَّل من YouTube عند الضغط على التشغيل",
        watchOnYt: "المشاهدة على YouTube",
        imageViewer: "عارض الصور",
        openPdf: "فتح ملف PDF",
        langAria: "EN – التبديل إلى الإنجليزية",
        footerNav: "روابط التذييل",
        avatarAlt: "عمار البنا",
        coopAlt: "شهادة الخبرة",
        uniAlt: "شهادة التخرج",
        behAlt: "شهادة حسن السيرة والسلوك",
        cvPrevAlt: "معاينة السيرة الذاتية"
    }
};

// =========================================
// 2a. Shared layout (header + footer on every page)
// To add a page: add an entry to SITE.pages (and a translation key).
// =========================================
const SITE = {
    pages: [
        { id: 'index',    href: 'index.html',    key: 'profileBtn',  icon: 'projects', header: false }, // the brand already links home
        { id: 'projects', href: 'projects.html', key: 'projectsBtn', icon: 'projects', w: 576 },
        { id: 'skills',   href: 'skills.html',   key: 'skillsBtn',   icon: 'skills', w: 576 },
        { id: 'cv',       href: 'cv.html',       key: 'cvBtn',       icon: 'cv', w: 384 }
    ],
    socials: [
        { label: 'Email',    href: 'mailto:ammar.m.banna@gmail.com',     icon: 'mail' },
        { label: 'WhatsApp', href: 'https://wa.me/966551794244',         icon: 'whatsapp', brand: true, w: 448 },
        { label: 'LinkedIn', href: 'https://linkedin.com/in/ammar-al-banna', icon: 'linkedin', brand: true, w: 448 },
        { label: 'GitHub',   href: 'https://github.com/Ammar-Banna',     icon: 'github', brand: true, w: 496 }
    ]
};

// Inline SVG icon from the site sprite (assets/icons.svg). Decorative: the
// surrounding link or button carries the accessible name.
function icon(name, extraClass = '') {
    return `<svg class="ic${extraClass ? ' ' + extraClass : ''}" aria-hidden="true" focusable="false"><use href="assets/icons.svg#i-${name}"></use></svg>`;
}

function buildLayout() {
    const page = document.body.dataset.page;

    const navLinks = SITE.pages.filter(p => p.header !== false).map(p =>
        `<a href="${p.href}"${p.id === page ? ' aria-current="page"' : ''}>${icon(p.icon, p.w ? 'ic-w' + p.w : '')}<span data-i18n="${p.key}"></span></a>`
    ).join('');

    const header = document.getElementById('site-header');
    if (header) {
        header.innerHTML = `
        <div class="container header-inner">
            <a class="brand" href="index.html">
                <img src="assets/images/avatar.jpg" width="36" height="36" alt="">
                <span class="brand-name"><span class="brand-first" data-i18n="brandFirst">Ammar</span><span class="brand-last" data-i18n="brandLast">Al-Banna</span></span>
            </a>
            <nav class="site-nav" id="site-nav" data-i18n-aria="mainNav" aria-label="Main navigation">${navLinks}</nav>
            <div class="header-actions">
                <button type="button" class="icon-btn" id="theme-toggle" data-i18n-aria="themeAria" aria-label="Toggle dark mode">${icon('moon')}</button>
                <button type="button" class="lang-btn" id="lang-toggle" aria-label="AR – Switch to Arabic">AR</button>
                <button type="button" class="icon-btn menu-toggle" id="menu-toggle" data-i18n-aria="menuAria" aria-label="Open menu" aria-expanded="false" aria-controls="site-nav">${icon('menu')}</button>
            </div>
        </div>`;
    }

    const footer = document.getElementById('site-footer');
    if (footer) {
        const footerLinks = SITE.pages.map(p => `<a href="${p.href}" data-i18n="${p.key}"></a>`).join('');
        const social = SITE.socials.map(s =>
            `<a href="${s.href}" aria-label="${s.label}"${s.href.startsWith('http') ? ' target="_blank" rel="noopener"' : ''}>${icon(s.icon, [s.brand ? 'ic-' + s.icon : '', s.w ? 'ic-w' + s.w : ''].join(' ').trim())}</a>`
        ).join('');
        footer.innerHTML = `
        <div class="container footer-inner">
            <div class="footer-brand"><strong data-i18n="name">Ammar Mohammed Al-Banna</strong><span data-i18n="jobTitle">Computer Science and Engineering</span></div>
            <nav class="footer-nav" data-i18n-aria="footerNav" aria-label="Footer navigation">${footerLinks}</nav>
            <div class="footer-social">${social}</div>
        </div>
        <div class="container footer-bottom"><p data-i18n="footerText"></p></div>`;
    }

    syncThemeIcon();

    // Header behaviour
    document.getElementById('lang-toggle')?.addEventListener('click', toggleLanguage);
    document.getElementById('theme-toggle')?.addEventListener('click', toggleTheme);
    const menuBtn = document.getElementById('menu-toggle');
    const nav = document.getElementById('site-nav');
    menuBtn?.addEventListener('click', () => {
        const open = nav.classList.toggle('open');
        menuBtn.setAttribute('aria-expanded', open);
        if (open) {
            // Let the menu grow from the button that opened it (works in RTL too)
            // offsetLeft ignores the running scale animation, so the origin is exact
            const b = menuBtn.getBoundingClientRect();
            const navLeft = (nav.offsetParent ? nav.offsetParent.getBoundingClientRect().left : 0) + nav.offsetLeft;
            nav.style.setProperty('--menu-ox', (b.left + b.width / 2 - navLeft) + 'px');
        }
    });
    nav?.addEventListener('click', (e) => {
        if (e.target.closest('a')) { nav.classList.remove('open'); menuBtn.setAttribute('aria-expanded', 'false'); }
    });
}

function isDarkTheme() {
    const t = document.documentElement.dataset.theme;
    return t ? t === 'dark' : window.matchMedia('(prefers-color-scheme: dark)').matches;
}

function syncThemeIcon() {
    const use = document.querySelector('#theme-toggle use');
    if (use) use.setAttribute('href', 'assets/icons.svg#i-' + (isDarkTheme() ? 'sun' : 'moon'));
    // Browser UI colour follows the page background
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', getComputedStyle(document.documentElement).getPropertyValue('--bg').trim() || '#090040');
}

function toggleTheme() {
    const root = document.documentElement;
    const next = isDarkTheme() ? 'light' : 'dark';
    const apply = () => {
        root.dataset.theme = next;
        localStorage.setItem('site_theme', next);
        syncThemeIcon();
    };

    // Smooth colour cross-fade (used as a fallback, and for people who asked
    // their system to reduce motion: no movement, only a fade)
    const crossFade = () => {
        root.classList.add('theme-anim');
        apply();
        setTimeout(() => root.classList.remove('theme-anim'), 600);
    };

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce || !document.startViewTransition) { crossFade(); return; }

    // Circular reveal from the button (View Transitions API):
    //  - to dark  -> a circle EXPANDS over the page
    //  - to light -> the dark page SHRINKS into the button
    const rect = document.getElementById('theme-toggle').getBoundingClientRect();
    const x = rect.left + rect.width / 2;
    const y = rect.top + rect.height / 2;
    const radius = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
    const full = `circle(${radius}px at ${x}px ${y}px)`;
    const none = `circle(0px at ${x}px ${y}px)`;
    const expand = next === 'dark';

    root.classList.add(expand ? 'vt-expand' : 'vt-shrink');
    const transition = document.startViewTransition(apply);
    transition.ready.then(() => {
        root.animate(
            { clipPath: expand ? [none, full] : [full, none] },
            {
                duration: 650,
                easing: 'ease-in-out',
                pseudoElement: expand ? '::view-transition-new(root)' : '::view-transition-old(root)'
            }
        );
    }).catch(() => {});
    transition.finished.finally(() => root.classList.remove('vt-expand', 'vt-shrink'));
}

// =========================================
// 2. Language Management (Persistent via localStorage)
// =========================================
let currentLang = localStorage.getItem('site_lang') || 'en';

function applyLanguage() {
    const t = translations[currentLang];
    
    // Update HTML dir attribute
    const htmlTag = document.getElementById('html-tag');
    if (htmlTag) htmlTag.setAttribute('dir', t.dir);
    
    // Update Toggle Button text
    const langBtn = document.getElementById('lang-toggle');
    if (langBtn) langBtn.innerText = t.langBtn;
    
    // Update normal text [data-i18n]
    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        if (t[key]) el.innerText = t[key];
    });

    // Update HTML text [data-i18n-html]
    document.querySelectorAll('[data-i18n-html]').forEach(el => {
        const key = el.getAttribute('data-i18n-html');
        if (t[key]) el.innerHTML = t[key];
    });
    
    // Update titles [data-i18n-title] (also used as the accessible name)
    document.querySelectorAll('[data-i18n-title]').forEach(el => {
        const key = el.getAttribute('data-i18n-title');
        if (t[key]) {
            el.title = t[key];
            el.setAttribute('aria-label', t[key]);
        }
    });

    // Update aria-labels [data-i18n-aria] and image alts [data-i18n-alt]
    document.querySelectorAll('[data-i18n-aria]').forEach(el => {
        const key = el.getAttribute('data-i18n-aria');
        if (t[key]) el.setAttribute('aria-label', t[key]);
    });
    document.querySelectorAll('[data-i18n-alt]').forEach(el => {
        const key = el.getAttribute('data-i18n-alt');
        if (t[key]) el.alt = t[key];
    });
    if (langBtn) langBtn.setAttribute('aria-label', t.langAria);

    // Document language + title
    document.documentElement.lang = currentLang;
    // Page was held hidden until the stored language was applied (see inline head script)
    document.documentElement.classList.remove('i18n-pending');
    const page = document.body.dataset.page;
    if (page && t['title_' + page]) document.title = t['title_' + page];

    // Screenshots that exist in both languages follow the page language
    document.querySelectorAll('img[data-src-ar]').forEach(img => {
        if (!img.dataset.srcEn) img.dataset.srcEn = img.getAttribute('src');
        const src = currentLang === 'ar' ? img.dataset.srcAr : img.dataset.srcEn;
        if (img.getAttribute('src') !== src) img.setAttribute('src', src);
    });

    // Carousel image alts follow the project title
    document.querySelectorAll('.project-card').forEach(card => {
        const heading = card.querySelector('.card-header h2, .card-header h3');
        card.querySelectorAll('.carousel-img:not([data-i18n-alt])').forEach((img, i) => {
            if (heading) img.alt = heading.textContent.trim() + ' – ' + (i + 1);
        });
    });

    // Adjust specific element directions (e.g. index cards)
    document.querySelectorAll('.card').forEach(card => {
        card.setAttribute('dir', t.dir);
    });
}

function toggleLanguage() {
    currentLang = currentLang === 'en' ? 'ar' : 'en';
    localStorage.setItem('site_lang', currentLang);
    applyLanguage();
}

// =========================================
// 3. UI Interactions & Animations
// =========================================
document.addEventListener('DOMContentLoaded', () => {
    // 3.1 Shared header/footer, then persistent language
    buildLayout();
    applyLanguage();

    // 3.3 Scroll reveal
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.08, rootMargin: "0px 0px -40px 0px" });

    document.querySelectorAll('.card').forEach(card => {
        card.classList.add('reveal');
        observer.observe(card);
    });

    // 3.4 Carousel Logic (Projects)
    document.querySelectorAll('.carousel-wrapper').forEach(wrapper => {
        const carousel = wrapper.querySelector('.carousel');
        const dotsContainer = wrapper.querySelector('.dots');
        const images = carousel.querySelectorAll('.carousel-img');
        const prevBtn = wrapper.querySelector('.carousel-btn.prev');
        const nextBtn = wrapper.querySelector('.carousel-btn.next');
        
        // Viewer shows the full-size file when there is one, in the current language
        const fullUrl = img => (currentLang === 'ar' && img.dataset.fullAr) || img.dataset.full || img.src;
        const open = index => openLightbox(Array.from(images).map(fullUrl), index);

        images.forEach((img, index) => {
            img.onclick = () => open(index);
            makeKeyboardActivatable(img, () => open(index));

            const dot = document.createElement('button');
            dot.type = 'button';
            dot.className = 'dot';
            if (index === 0) dot.classList.add('active');
            
            const goToSlide = () => {
                carousel.scrollTo({ left: carousel.clientWidth * index, behavior: 'smooth' });
            };
            dot.onclick = goToSlide;
            dot.setAttribute('aria-label', (index + 1) + ' / ' + images.length);
            if (index === 0) dot.setAttribute('aria-current', 'true');
            dotsContainer.appendChild(dot);
        });

        const dots = dotsContainer.querySelectorAll('.dot');
        
        carousel.addEventListener('scroll', () => {
            let index = Math.round(Math.abs(carousel.scrollLeft) / carousel.clientWidth);
            dots.forEach((d, i) => {
                d.classList.toggle('active', i === index);
                if (i === index) d.setAttribute('aria-current', 'true'); else d.removeAttribute('aria-current');
            });
        });

        if(prevBtn && nextBtn) {
            prevBtn.onclick = () => carousel.scrollBy({ left: -carousel.clientWidth, behavior: 'smooth' });
            nextBtn.onclick = () => carousel.scrollBy({ left: carousel.clientWidth, behavior: 'smooth' });
        }
    });

    // Fade images in once loaded, over their reserved placeholder box
    document.querySelectorAll('.carousel-img, .cert-thumb, .cv-preview-img').forEach(img => {
        const done = () => img.classList.add('is-loaded');
        img.classList.add('img-fade');
        if (img.complete) done();
        else { img.addEventListener('load', done, { once: true }); img.addEventListener('error', done, { once: true }); }
    });

    // 3.5 Certificates / CV preview lightbox (keyboard accessible)
    document.querySelectorAll('.cert-thumb').forEach(img => {
        // thumbnails show a small file; the viewer opens the full-size image
        const open = () => openLightbox(img.dataset.full || img.src);
        img.addEventListener('click', open);
        makeKeyboardActivatable(img, open);
    });
});

// Make a non-button element usable with Enter / Space
function makeKeyboardActivatable(el, action) {
    el.setAttribute('tabindex', '0');
    el.setAttribute('role', 'button');
    el.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            action();
        }
    });
}


// =========================================
// 4. Video Playback Control
// =========================================
// Videos start as a local placeholder ("facade"). Nothing is requested from
// YouTube until the visitor presses play; the player then loads from
// youtube-nocookie.com. Players are controlled with postMessage commands, so
// the YouTube API script is never loaded.
const YT_ORIGIN = 'https://www.youtube-nocookie.com';

function ytCommand(iframe, func) {
    if (iframe && iframe.contentWindow) {
        iframe.contentWindow.postMessage(JSON.stringify({ event: 'command', func: func, args: [] }), YT_ORIGIN);
    }
}

// Pause a playing video once it scrolls out of view
const videoObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (!entry.isIntersecting) ytCommand(entry.target, 'pauseVideo');
    });
}, { threshold: 0.1 });

function startVideo(facade) {
    const id = facade.dataset.yt;
    if (!/^[A-Za-z0-9_-]{11}$/.test(id)) return;
    // Only one video plays at a time
    document.querySelectorAll('iframe.video-player').forEach(f => ytCommand(f, 'pauseVideo'));

    const iframe = document.createElement('iframe');
    iframe.className = 'video-player';
    iframe.id = facade.id;
    iframe.src = YT_ORIGIN + '/embed/' + id + '?autoplay=1&rel=0&modestbranding=1&playsinline=1&enablejsapi=1';
    iframe.title = translations[currentLang].demoVideo;
    iframe.setAttribute('data-i18n-title', 'demoVideo');
    iframe.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
    iframe.allowFullscreen = true;
    iframe.referrerPolicy = 'strict-origin-when-cross-origin';
    facade.replaceWith(iframe);
    iframe.focus();
    videoObserver.observe(iframe);
}

document.querySelectorAll('.video-facade .video-play').forEach(btn => {
    btn.addEventListener('click', () => startVideo(btn.closest('.video-facade')));
});

// =========================================
// 5. Lightbox Global Functions
// =========================================
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightbox-img');
let currentLightboxImages = []; 
let currentLightboxIndex = 0;
let lightboxOpener = null;

// Used in Projects page (Array of images)
function openLightbox(imagesArrayOrSrc, startIndex = 0) {
    if(!lightbox || !lightboxImg) return;
    
    if(Array.isArray(imagesArrayOrSrc)) {
        currentLightboxImages = imagesArrayOrSrc;
        currentLightboxIndex = startIndex;
        lightboxImg.src = currentLightboxImages[currentLightboxIndex];
    } else {
        // Single image fallback (used in CV page)
        currentLightboxImages = [imagesArrayOrSrc];
        currentLightboxIndex = 0;
        lightboxImg.src = imagesArrayOrSrc;
    }
    
    lightboxOpener = document.activeElement;
    lightbox.classList.add('active');
    // Move keyboard focus into the dialog
    lightbox.querySelector('.lightbox-close')?.focus();
}

function closeLightbox(event) {
    if(!lightbox) return;
    // Close if clicking outside the image or on the close button
    if (!event || event.target === lightbox || event.target.classList.contains('lightbox-close')) {
        lightbox.classList.remove('active');
        // Return focus to the image that opened the viewer
        if (lightboxOpener && typeof lightboxOpener.focus === 'function') lightboxOpener.focus();
        lightboxOpener = null;
    }
}

function navigateLightbox(direction) {
    if(currentLightboxImages.length <= 1 || !lightboxImg) return;
    
    currentLightboxIndex += direction;
    if (currentLightboxIndex < 0) currentLightboxIndex = currentLightboxImages.length - 1;
    if (currentLightboxIndex >= currentLightboxImages.length) currentLightboxIndex = 0;
    
    lightboxImg.src = currentLightboxImages[currentLightboxIndex];
}

// Attach lightbox close event generically
if(lightbox) {
    lightbox.addEventListener('click', closeLightbox);
    // Previous / next buttons (projects page). Wired here, not with inline
    // onclick attributes, so the Content Security Policy can forbid inline code.
    lightbox.querySelector('.lightbox-btn.prev')?.addEventListener('click', () => navigateLightbox(-1));
    lightbox.querySelector('.lightbox-btn.next')?.addEventListener('click', () => navigateLightbox(1));
}

// Keyboard support for the lightbox: Esc closes, arrows navigate
document.addEventListener('keydown', (e) => {
    if (!lightbox || !lightbox.classList.contains('active')) return;
    const rtl = document.documentElement.dir === 'rtl';
    if (e.key === 'Escape') closeLightbox();
    else if (e.key === 'ArrowLeft') navigateLightbox(rtl ? 1 : -1);
    else if (e.key === 'ArrowRight') navigateLightbox(rtl ? -1 : 1);
    else if (e.key === 'Tab') {
        // Keep focus inside the dialog
        const items = Array.from(lightbox.querySelectorAll('button')).filter(b => b.offsetParent !== null);
        if (!items.length) return;
        const first = items[0], last = items[items.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
        else if (!lightbox.contains(document.activeElement)) { e.preventDefault(); first.focus(); }
    }
});
