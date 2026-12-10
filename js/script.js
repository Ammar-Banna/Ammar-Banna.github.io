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
        bio: "Passionate CS Engineer focusing on innovative solutions and scalable systems.",
        linkName: "Ammar Al-Banna",

        // Projects
        projectsTitle: "Projects",
        webAppsTitle: "Web Applications",
        bookingTitle: "University Classroom Booking System",
        bookingDesc: "A web application that enables faculty members to book classrooms and laboratories electronically to prevent scheduling conflicts.",
        techUsed: "Technologies Used",
        howLook: "How does it look?",
        howWork: "How it works?",
        surveyTitle: "ASP.NET Survey System",
        surveyDesc: "A web application for creating dynamic surveys, collecting user responses, and managing data locally.",
        whyBuilt: "Why was the project built?",
        bookingWhy: "Solving the problem of complex manual room coordination and avoiding double bookings, while providing a full digital record for each room and operational efficiency.",
        surveyWhy: "Developed as a practical assignment for a programming course to apply full-stack development and database management concepts.",
        emailLabel: "Email:",
        userLabel: "Username:",
        passLabel: "Password:", 
        tryBtn: "Try",
        autoToolsTitle: "Automation Tools",
        deviceSetupTitle: "Automation Tool for Device Setup",
        deviceSetupDesc: "A PowerShell-based GUI utility to automate software installation and PC configuration for university staff and students.",
        deviceSetupWhy: "To eliminate the time-consuming, repetitive manual setup of new university computers by providing a centralized, one-click automated configuration tool.",
        autoTypingTitle: "Auto-Typing Tool",
        autoTypingDesc: "A lightweight PowerShell tool that automatically types pre-defined text snippets to eliminate repetitive copy-pasting.",
        autoTypingWhy: "To speed up daily workflow by automating the insertion of frequently used texts, saving time and reducing the manual effort of constantly navigating the clipboard.",
        desktopAppsTitle: "Desktop Applications",
        contactCardTitle: "Contact & Business Card Manager",
        contactCardDesc: "A desktop GUI application for managing contacts and digital business cards, supporting data import and multiple export/print formats.",
        contactCardWhy: "To streamline contact management by converting spreadsheet data into interactive digital cards that are easy to use, share, and print locally.",
        keyFeatures: "Key Features:",
        feature1: "Flexible Export & Print: Cards can be copied, shared, and printed.",
        feature2: "Excel Integration: Direct data import from Excel files.",
        feature3: "Interactive Data: Clickable emails and phone numbers.",
        downloadText: "If you're interested, download the application and try out its features.",
        downloadBtn: "Download",

        // Skills
        pageTitle: "Skills",
        pageHeader: "Professional Skills",
        pageSub: "A detailed breakdown of my capabilities, combining aesthetic design with robust engineering.",
        techTitle: 'Core <span class="highlight">Engineering</span>',
        techSub: 'Technical Skills',
        techDesc: 'I build <span class="bold-word">robust systems</span> and scalable apps. From <span class="accent-word">backend logic</span> to <span class="bold-word">desktop GUIs</span>, I focus on clean architecture and high-performance code.',
        ts1: "Python & PyQt", ts2: "Web (HTML/CSS/JS)", ts3: "SQL Server", ts4: "PowerShell Auto",
        techSig: "Turning complex logic into seamless software solutions.",
        aiTitle: 'AI <span class="highlight">Synergy</span>',
        aiSub: 'Artificial Intelligence Interaction',
        aiDesc: 'Mastering the art of <span class="accent-word">communication with machines</span>. I use <span class="bold-word">Prompt Engineering</span> to accelerate development and solve complex algorithmic hurdles.',
        ai1: "Prompt Structuring", ai2: "Task Formulation", ai3: "AI Debugging", ai4: "Logic Breakdown",
        aiSig: "Bridging human intent and machine execution perfectly.",
        dataTitle: 'Data <span class="highlight">Mastery</span>',
        dataSub: 'Data & Analysis',
        dataDesc: 'Numbers tell a story if you know how to read them. I excel at <span class="bold-word">structuring chaos</span> into <span class="accent-word">organized datasets</span> for deep analysis.',
        da1: "Data Structuring", da2: "Complex Analysis", da3: "Advanced Excel", da4: "Data Cleaning",
        dataSig: "Transforming raw inputs into structured, actionable insights.",
        designTitle: 'Artistic <span class="highlight">Instinct</span>',
        designSub: 'Design & Creativity',
        designDesc: 'I live and breathe <span class="accent-word">design</span> and <span class="accent-word">art</span>. From sketching to <span class="bold-word">UI/UX design</span>, my creative eye turns concepts into <span class="highlight">stunning realities</span>.',
        ds1: "UI/UX Design", ds2: "Photoshop", ds3: "Digital Art", ds4: "Attention to Detail",
        designSig: "Not just an engineer — a creative force driven by precision.",
        sysTitle: 'Hardware <span class="highlight">Expertise</span>',
        sysSub: 'Systems & Hardware',
        sysDesc: 'Deep understanding of <span class="bold-word">IT infrastructure</span>. I diagnose, assemble, and optimize hardware to ensure <span class="accent-word">maximum performance</span>.',
        sh1: "PC Assembly", sh2: "Troubleshooting", sh3: "Optimization", sh4: "Network Basics",
        sysSig: "Building and maintaining the physical backbone of technology.",
        addTitle: 'Professional <span class="highlight">Toolkit</span>',
        addSub: 'Additional Skills',
        addDesc: 'Beyond coding, I excel at <span class="bold-word">communicating ideas</span>. Crafting clear documentation and engaging presentations is <span class="accent-word">second nature</span>.',
        ad1: "Tech Docs", ad2: "Presentations", ad3: "Problem Solving", ad4: "Team Collaboration",
        addSig: "Delivering clarity, structure, and impact in every project.",

        // CV
        cvTitlePage: "Curriculum Vitae",
        summary: "I craft efficient and intuitive software experiences by blending Computer Science with a strong sense of design. I specialize in <strong>automation, data organization,</strong> and <strong>UI design</strong>, turning complex ideas into simple, elegant solutions.",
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
        badgeAuto: "Automation",
        badgeDesktop: "Desktop App",
        credTitle: "Demo login",
        prevImg: "Previous image",
        nextImg: "Next image",
        close: "Close",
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
        bio: "مهندس حاسوب شغوف يركز على بناء حلول مبتكرة وأنظمة قابلة للتوسع.",
        linkName: "عمار البنا",

        // Projects
        projectsTitle: "المشاريع",
        webAppsTitle: "تطبيقات الويب",
        bookingTitle: "نظام حجز القاعات الجامعية",
        bookingDesc: "تطبيق ويب يتيح لأعضاء هيئة التدريس حجز القاعات والمعامل إلكترونياً لتجنب تضارب المواعيد.",
        techUsed: "التقنيات المستخدمة",
        howLook: "كيف يبدو النظام؟",
        howWork: "كيف يعمل النظام؟",
        surveyTitle: "نظام الاستبيانات ASP.NET",
        surveyDesc: "تطبيق ويب لإنشاء الاستبيانات الديناميكية، جمع ردود المستخدمين، وإدارة البيانات محلياً.",
        whyBuilt: "لماذا تم بناء المشروع؟",
        bookingWhy: "حل مشكلة التنسيق اليدوي المعقد للقاعات وتجنب الحجوزات المزدوجة، مع توفير سجل رقمي كامل لكل قاعة وكفاءة تشغيلية.",
        surveyWhy: "تم تطويره كتكليف عملي لدورة برمجة لتطبيق مفاهيم تطوير الويب وإدارة قواعد البيانات.",
        emailLabel: "البريد:",
        userLabel: "اسم المستخدم:",
        passLabel: "كلمة المرور:",
        tryBtn: "تجربة",
        autoToolsTitle: "أدوات الأتمتة",
        deviceSetupTitle: "أداة تجهيز الأجهزة",
        deviceSetupDesc: "أداة بواجهة رسومية تعتمد على PowerShell لأتمتة تثبيت البرامج وإعداد أجهزة الكمبيوتر.",
        deviceSetupWhy: "للقضاء على الوقت المهدر في الإعداد اليدوي المتكرر للأجهزة عبر توفير أداة إعداد تلقائية بضغطة زر.",
        autoTypingTitle: "أداة الكتابة التلقائية",
        autoTypingDesc: "أداة PowerShell خفيفة تقوم بكتابة النصوص المحددة مسبقاً تلقائياً لتجنب النسخ واللصق المتكرر.",
        autoTypingWhy: "لتسريع سير العمل اليومي عبر أتمتة إدراج النصوص المستخدمة بكثرة وتوفير وقت النسخ واللصق.",
        desktopAppsTitle: "تطبيقات سطح المكتب",
        contactCardTitle: "مدير جهات الاتصال وبطاقات العمل",
        contactCardDesc: "تطبيق مكتبي لإدارة جهات الاتصال والبطاقات الرقمية، يدعم استيراد البيانات وتنسيقات طباعة متعددة.",
        contactCardWhy: "لتسهيل إدارة جهات الاتصال بتحويل بيانات الجداول إلى بطاقات رقمية يسهل استخدامها وطباعتها محلياً.",
        keyFeatures: "أبرز المميزات:",
        feature1: "مرونة التصدير والطباعة: يمكن نسخ البطاقات ومشاركتها وطباعتها.",
        feature2: "التكامل مع Excel: استيراد البيانات مباشرة من ملفات إكسل.",
        feature3: "بيانات تفاعلية: إمكانية النقر على البريد أو الهاتف للتواصل المباشر.",
        downloadText: "إذا كنت مهتماً، قم بتنزيل التطبيق وجرب مميزاته.",
        downloadBtn: "تنزيل",

        // Skills
        pageTitle: "المهارات",
        pageHeader: "المهارات المهنية",
        pageSub: "تفصيل دقيق لقدراتي، يجمع بين التصميم الجمالي والهندسة البرمجية المتينة.",
        techTitle: 'الهندسة <span class="highlight">البرمجية</span>',
        techSub: 'المهارات التقنية',
        techDesc: 'أبني <span class="bold-word">أنظمة قوية</span> وتطبيقات قابلة للتوسع. من <span class="accent-word">المنطق البرمجي</span> إلى <span class="bold-word">واجهات المستخدم</span>، أركز على الكود النظيف والأداء العالي.',
        ts1: "بايثون و PyQt", ts2: "تطوير الويب", ts3: "قواعد SQL", ts4: "أتمتة PowerShell",
        techSig: "تحويل المنطق المعقد إلى حلول برمجية سلسة.",
        aiTitle: 'التناغم مع <span class="highlight">الـ AI</span>',
        aiSub: 'التفاعل مع الذكاء الاصطناعي',
        aiDesc: 'إتقان فن <span class="accent-word">التواصل مع الآلة</span>. أستخدم <span class="bold-word">هندسة الأوامر</span> لتسريع التطوير وتجاوز العقبات الخوارزمية المعقدة.',
        ai1: "هيكلة الأوامر", ai2: "صياغة المهام", ai3: "تنقيح الأكواد", ai4: "تفكيك المنطق",
        aiSig: "ربط القصد البشري بالتنفيذ الآلي بدقة تامة.",
        dataTitle: 'إتقان <span class="highlight">البيانات</span>',
        dataSub: 'البيانات والتحليل',
        dataDesc: 'الأرقام تروي قصة إذا عرفت كيف تقرأها. أتميز في <span class="bold-word">تنظيم الفوضى</span> وتحويلها إلى <span class="accent-word">بيانات مهيكلة</span> للتحليل العميق.',
        da1: "هيكلة البيانات", da2: "التحليل المعقد", da3: "إكسل المتقدم", da4: "تنظيف البيانات",
        dataSig: "تحويل المدخلات الخام إلى رؤى منظمة وقابلة للتطبيق.",
        designTitle: 'الحس <span class="highlight">الفني</span>',
        designSub: 'التصميم والإبداع',
        designDesc: 'أعيش وأتنفس <span class="accent-word">التصميم</span> و<span class="accent-word">الفن</span>. من التخطيط إلى <span class="bold-word">تصميم UI/UX</span>، عيني الإبداعية تحول الأفكار لـ <span class="highlight">واقع مذهل</span>.',
        ds1: "تصميم UI/UX", ds2: "فوتوشوب", ds3: "الفن الرقمي", ds4: "الاهتمام بالتفاصيل",
        designSig: "لست مجرد مهندس — بل قوة إبداعية يقودها الشغف.",
        sysTitle: 'خبرة <span class="highlight">العتاد</span>',
        sysSub: 'الأنظمة والعتاد',
        sysDesc: 'فهم عميق لـ <span class="bold-word">البنية التحتية التقنية</span>. أقوم بتشخيص، تجميع، وتحسين الأجهزة لضمان <span class="accent-word">أقصى أداء</span>.',
        sh1: "تجميع الحواسيب", sh2: "اكتشاف الأعطال", sh3: "تحسين الأداء", sh4: "أساسيات الشبكات",
        sysSig: "بناء وصيانة العمود الفقري المادي للتكنولوجيا.",
        addTitle: 'الأدوات <span class="highlight">المهنية</span>',
        addSub: 'مهارات إضافية',
        addDesc: 'أبعد من البرمجة، أبرز في <span class="bold-word">توصيل الأفكار</span>. كتابة التوثيقات وتصميم العروض التقديمية هي <span class="accent-word">طبيعتي الثانية</span>.',
        ad1: "التوثيق التقني", ad2: "العروض التقديمية", ad3: "حل المشكلات", ad4: "العمل الجماعي",
        addSig: "تقديم الوضوح، الهيكلة، والتأثير في كل مشروع.",

        // CV
        cvTitlePage: "السيرة الذاتية",
        summary: "أصنع تجارب برمجية فعالة وسهلة الاستخدام بدمج علوم الحاسب مع حس التصميم. أختص في <strong>الأتمتة، تنظيم البيانات،</strong> و <strong>تصميم الواجهات</strong>، وأحول الأفكار المعقدة إلى حلول بسيطة وأنيقة.",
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
        badgeAuto: "أتمتة",
        badgeDesktop: "تطبيق سطح مكتب",
        credTitle: "حساب تجريبي",
        prevImg: "الصورة السابقة",
        nextImg: "الصورة التالية",
        close: "إغلاق",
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
        { id: 'index',    href: 'index.html',    key: 'profileBtn',  icon: 'fa-house', header: false }, // the brand already links home
        { id: 'projects', href: 'projects.html', key: 'projectsBtn', icon: 'fa-folder-open' },
        { id: 'skills',   href: 'skills.html',   key: 'skillsBtn',   icon: 'fa-layer-group' },
        { id: 'cv',       href: 'cv.html',       key: 'cvBtn',       icon: 'fa-file-lines' }
    ],
    socials: [
        { label: 'Email',    href: 'mailto:ammar.m.banna@gmail.com',     icon: 'fa-solid fa-envelope' },
        { label: 'WhatsApp', href: 'https://wa.me/966551794244',         icon: 'fa-brands fa-whatsapp' },
        { label: 'LinkedIn', href: 'https://linkedin.com/in/ammar-al-banna', icon: 'fa-brands fa-linkedin-in' },
        { label: 'GitHub',   href: 'https://github.com/Ammar-Banna',     icon: 'fa-brands fa-github' }
    ]
};

function buildLayout() {
    const page = document.body.dataset.page;

    const navLinks = SITE.pages.filter(p => p.header !== false).map(p =>
        `<a href="${p.href}"${p.id === page ? ' aria-current="page"' : ''}><i class="fa-solid ${p.icon}" aria-hidden="true"></i><span data-i18n="${p.key}"></span></a>`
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
                <button type="button" class="icon-btn" id="theme-toggle" data-i18n-aria="themeAria" aria-label="Toggle dark mode"><i class="fa-solid fa-moon" aria-hidden="true"></i></button>
                <button type="button" class="lang-btn" id="lang-toggle" aria-label="AR – Switch to Arabic">AR</button>
                <button type="button" class="icon-btn menu-toggle" id="menu-toggle" data-i18n-aria="menuAria" aria-label="Open menu" aria-expanded="false" aria-controls="site-nav"><i class="fa-solid fa-bars" aria-hidden="true"></i></button>
            </div>
        </div>`;
    }

    const footer = document.getElementById('site-footer');
    if (footer) {
        const footerLinks = SITE.pages.map(p => `<a href="${p.href}" data-i18n="${p.key}"></a>`).join('');
        const social = SITE.socials.map(s =>
            `<a href="${s.href}" aria-label="${s.label}"${s.href.startsWith('http') ? ' target="_blank" rel="noopener"' : ''}><i class="${s.icon}" aria-hidden="true"></i></a>`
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
    const icon = document.querySelector('#theme-toggle i');
    if (icon) icon.className = 'fa-solid ' + (isDarkTheme() ? 'fa-sun' : 'fa-moon');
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
    const page = document.body.dataset.page;
    if (page && t['title_' + page]) document.title = t['title_' + page];

    // Carousel image alts follow the project title
    document.querySelectorAll('.project-card').forEach(card => {
        const heading = card.querySelector('h3');
        card.querySelectorAll('.carousel-img').forEach((img, i) => {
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
        
        const imageUrls = Array.from(images).map(img => img.src);

        images.forEach((img, index) => {
            img.onclick = () => openLightbox(imageUrls, index);
            makeKeyboardActivatable(img, () => openLightbox(imageUrls, index));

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

    // 3.5 Certificates / CV preview lightbox (keyboard accessible)
    document.querySelectorAll('.cert-thumb').forEach(img => {
        const open = () => openLightbox(img.src);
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
const tag = document.createElement('script');
tag.src = "https://www.youtube.com/iframe_api";
const firstScriptTag = document.getElementsByTagName('script')[0];
firstScriptTag.parentNode.insertBefore(tag, firstScriptTag);

// Array to store YouTube player instances
const ytPlayers = [];

// Initialize players when the YouTube API is ready
function onYouTubeIframeAPIReady() {
    const iframes = document.querySelectorAll('.video-player');
    
    iframes.forEach((iframe) => {
        const player = new YT.Player(iframe.id, {
            events: {
                'onStateChange': onPlayerStateChange
            }
        });
        
        ytPlayers.push({ player: player, element: iframe });
        videoObserver.observe(iframe);
    });
}

// Pause other videos when one starts playing
function onPlayerStateChange(event) {
    if (event.data === YT.PlayerState.PLAYING) {
        ytPlayers.forEach((p) => {
            if (p.player !== event.target && typeof p.player.pauseVideo === 'function') {
                p.player.pauseVideo();
            }
        });
    }
}

// Pause video if it scrolls out of the viewport
const videoObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (!entry.isIntersecting) {
            const p = ytPlayers.find(p => p.element === entry.target);
            if (p && p.player && typeof p.player.getPlayerState === 'function') {
                if (p.player.getPlayerState() === YT.PlayerState.PLAYING) {
                    p.player.pauseVideo();
                }
            }
        }
    });
}, { threshold: 0.1 });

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
