/**
 * Behaviour of every page. Texts live in translations.js.
 *
 *   1. Helpers
 *   2. Shared header and footer
 *   3. Phone menu
 *   4. Light / dark theme
 *   5. Language
 *   6. Image viewer
 *   7. Project carousels
 *   8. Loading and scroll effects
 *   9. Start
 */
'use strict';

/* ---------- 1. Helpers ---------- */

const root = document.documentElement;

// The browser may block storage or refuse a write; the site then works
// normally and only forgets the visitor's choices.
const storage = {
    get(key) {
        try { return localStorage.getItem(key); } catch { return null; }
    },
    set(key, value) {
        try { localStorage.setItem(key, value); } catch { /* not saved */ }
    }
};

function prefersReducedMotion() {
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

// Inline icon from assets/icons.svg. Decorative: the surrounding link or
// button carries the accessible name.
function icon(name, extraClass = '') {
    const classes = ['ic', extraClass].filter(Boolean).join(' ');
    return `<svg class="${classes}" aria-hidden="true" focusable="false"><use href="assets/icons.svg#i-${name}"></use></svg>`;
}

// Click, Enter and Space all run the action (used on images)
function makeActivatable(element, action) {
    element.setAttribute('tabindex', '0');
    element.setAttribute('role', 'button');
    element.addEventListener('click', action);
    element.addEventListener('keydown', (event) => {
        if (event.key === 'Enter' || event.key === ' ') {
            event.preventDefault();
            action();
        }
    });
}

/* ---------- 2. Shared header and footer ----------
   To add a page: add it here, and add its name to translations.js. */

const SITE = {
    pages: [
        { id: 'index',    href: 'index.html',    key: 'profileBtn', inHeader: false }, // the brand already links home
        { id: 'projects', href: 'projects.html', key: 'projectsBtn', inHeader: true, icon: icon('projects', 'ic-w576') },
        { id: 'skills',   href: 'skills.html',   key: 'skillsBtn',   inHeader: true, icon: icon('skills', 'ic-w576') },
        { id: 'cv',       href: 'cv.html',       key: 'cvBtn',       inHeader: true, icon: icon('cv', 'ic-w384') }
    ],
    socials: [
        { label: 'Email',    href: 'mailto:ammar.m.banna@gmail.com',         icon: icon('mail') },
        { label: 'WhatsApp', href: 'https://wa.me/966551794244',             icon: icon('whatsapp', 'ic-whatsapp ic-w448') },
        { label: 'LinkedIn', href: 'https://linkedin.com/in/ammar-al-banna', icon: icon('linkedin', 'ic-linkedin ic-w448') },
        { label: 'GitHub',   href: 'https://github.com/Ammar-Banna',         icon: icon('github', 'ic-github ic-w496') }
    ]
};

// The texts are filled in by applyLanguage()
function buildHeader() {
    const header = document.getElementById('site-header');
    if (!header) return;

    const links = SITE.pages.filter(page => page.inHeader).map(page => {
        const current = page.id === document.body.dataset.page ? ' aria-current="page"' : '';
        return `<a href="${page.href}"${current}>${page.icon}<span data-i18n="${page.key}"></span></a>`;
    }).join('');

    header.innerHTML = `
        <div class="container header-inner">
            <a class="brand" href="index.html">
                <img src="assets/images/avatar.jpg" width="36" height="36" alt="">
                <span class="brand-name"><span data-i18n="brandFirst"></span><span class="brand-last" data-i18n="brandLast"></span></span>
            </a>
            <nav class="site-nav" id="site-nav" data-i18n-aria="mainNav">${links}</nav>
            <div class="header-actions">
                <button type="button" class="icon-btn" id="theme-toggle" data-i18n-aria="themeAria">${icon('moon')}</button>
                <button type="button" class="lang-btn" id="lang-toggle" data-i18n="langBtn" data-i18n-aria="langAria"></button>
                <button type="button" class="icon-btn menu-toggle" id="menu-toggle" data-i18n-aria="menuAria" aria-expanded="false" aria-controls="site-nav">${icon('menu')}</button>
            </div>
        </div>`;
}

function buildFooter() {
    const footer = document.getElementById('site-footer');
    if (!footer) return;

    const links = SITE.pages.map(page => `<a href="${page.href}" data-i18n="${page.key}"></a>`).join('');
    const socials = SITE.socials.map(social => {
        const newTab = social.href.startsWith('http') ? ' target="_blank" rel="noopener"' : '';
        return `<a href="${social.href}" aria-label="${social.label}"${newTab}>${social.icon}</a>`;
    }).join('');

    footer.innerHTML = `
        <div class="container footer-inner">
            <div class="footer-brand"><strong data-i18n="name"></strong><span data-i18n="jobTitle"></span></div>
            <nav class="footer-nav" data-i18n-aria="footerNav">${links}</nav>
            <div class="footer-social">${socials}</div>
        </div>
        <div class="container footer-bottom"><p data-i18n="footerText"></p></div>`;
}

/* ---------- 3. Phone menu ---------- */

function initMenu() {
    const button = document.getElementById('menu-toggle');
    const nav = document.getElementById('site-nav');
    if (!button || !nav) return;

    const isOpen = () => nav.classList.contains('open');

    const setOpen = (open) => {
        nav.classList.toggle('open', open);
        button.setAttribute('aria-expanded', String(open));
        button.dataset.i18nAria = open ? 'menuCloseAria' : 'menuAria';
        button.setAttribute('aria-label', translations[currentLang][button.dataset.i18nAria]);
        if (open) growFromButton();
    };

    // The menu grows out of the button, in both directions of writing.
    // offsetLeft ignores the running scale animation, so the origin is exact.
    const growFromButton = () => {
        const box = button.getBoundingClientRect();
        const parentLeft = nav.offsetParent ? nav.offsetParent.getBoundingClientRect().left : 0;
        const originX = box.left + box.width / 2 - (parentLeft + nav.offsetLeft);
        nav.style.setProperty('--menu-ox', originX + 'px');
    };

    button.addEventListener('click', () => setOpen(!isOpen()));
    nav.addEventListener('click', (event) => {
        if (event.target.closest('a')) setOpen(false);
    });
    document.addEventListener('click', (event) => {
        if (isOpen() && !nav.contains(event.target) && !button.contains(event.target)) setOpen(false);
    });
    document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape' && isOpen()) {
            setOpen(false);
            button.focus();
        }
    });
    // Same width as the menu breakpoint in style.css
    window.matchMedia('(max-width: 800px)').addEventListener('change', () => setOpen(false));
}

/* ---------- 4. Light / dark theme ----------
   The saved choice is applied before the page is drawn by the inline script in
   each page's <head>. Without a choice the site follows the system. */

const systemDark = window.matchMedia('(prefers-color-scheme: dark)');
let themeTransition = null; // the running animation, if any
let themeAnimation = null;  // its growing or shrinking circle
let nextTheme = null;       // the theme that animation ends with

function opposite(theme) {
    return theme === 'dark' ? 'light' : 'dark';
}

function currentTheme() {
    return root.dataset.theme || (systemDark.matches ? 'dark' : 'light');
}

// The button shows the theme it leads to; the browser's own bar takes the page colour
function syncThemeUi() {
    const buttonIcon = document.querySelector('#theme-toggle use');
    buttonIcon?.setAttribute('href', 'assets/icons.svg#i-' + (currentTheme() === 'dark' ? 'sun' : 'moon'));

    const pageColour = getComputedStyle(root).getPropertyValue('--bg').trim();
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', pageColour);
}

function setTheme(theme) {
    root.dataset.theme = theme;
    storage.set('site_theme', theme);
    syncThemeUi();
}

function toggleTheme() {
    // A click during the animation ends it and switches at once, so every click
    // counts. (skipTransition(), or a second transition here, can crash Chromium.)
    if (themeTransition) {
        nextTheme = opposite(nextTheme);
        setTheme(nextTheme);
        themeAnimation?.finish();
        return;
    }

    const theme = opposite(currentTheme());
    if (document.startViewTransition && !prefersReducedMotion()) revealTheme(theme);
    else fadeTheme(theme);
}

// Colours fade, nothing moves: for reduced motion and older browsers
function fadeTheme(theme) {
    root.classList.add('theme-anim');
    setTheme(theme);
    setTimeout(() => root.classList.remove('theme-anim'), 600);
}

// To dark: a circle expands from the button. To light: the dark page shrinks into it.
function revealTheme(theme) {
    const button = document.getElementById('theme-toggle').getBoundingClientRect();
    const x = button.left + button.width / 2;
    const y = button.top + button.height / 2;
    const radius = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
    const full = `circle(${radius}px at ${x}px ${y}px)`;
    const none = `circle(0px at ${x}px ${y}px)`;
    const expand = theme === 'dark';

    root.classList.toggle('vt-expand', expand);
    root.classList.toggle('vt-shrink', !expand);

    nextTheme = theme;
    themeTransition = document.startViewTransition(() => setTheme(nextTheme));

    themeTransition.ready.then(() => {
        if (nextTheme !== theme) return; // clicked again before the circle started
        themeAnimation = root.animate({ clipPath: expand ? [none, full] : [full, none] }, {
            duration: 650,
            easing: 'ease-in-out',
            pseudoElement: expand ? '::view-transition-new(root)' : '::view-transition-old(root)'
        });
    }).catch(() => { /* the browser skipped it, for example in a hidden tab */ });

    themeTransition.finished.finally(() => {
        root.classList.remove('vt-expand', 'vt-shrink');
        themeTransition = null;
        themeAnimation = null;
    });
}

function initTheme() {
    const button = document.getElementById('theme-toggle');
    button?.addEventListener('click', toggleTheme);
    // While the animation runs, browsers send every click to <html> instead of the button
    document.addEventListener('click', (event) => {
        if (!themeTransition || event.target !== root) return;
        const box = button.getBoundingClientRect();
        const onButton = event.clientX >= box.left && event.clientX <= box.right
            && event.clientY >= box.top && event.clientY <= box.bottom;
        if (onButton) toggleTheme();
    });
    systemDark.addEventListener('change', syncThemeUi);
    syncThemeUi();
}

/* ---------- 5. Language ----------
   The inline script in <head> picks the language (saved choice, otherwise the
   browser's) and writes it to <html lang>, so it is only read here. */

let currentLang = root.lang === 'ar' ? 'ar' : 'en';

function applyLanguage() {
    const texts = translations[currentLang];

    // Runs update(element, text) for every element that carries the attribute
    const translate = (attribute, update) => {
        document.querySelectorAll(`[${attribute}]`).forEach(element => {
            update(element, texts[element.getAttribute(attribute)]);
        });
    };

    root.lang = currentLang;
    root.dir = texts.dir;
    const pageTitle = texts['title_' + document.body.dataset.page];
    if (pageTitle) document.title = pageTitle;

    translate('data-i18n', (element, text) => { element.textContent = text; });
    translate('data-i18n-html', (element, html) => { element.innerHTML = html; });
    translate('data-i18n-tags', (element, tags) => {
        element.replaceChildren(...tags.map(tag => {
            const span = document.createElement('span');
            span.className = 'tag';
            span.textContent = tag;
            return span;
        }));
    });
    translate('data-i18n-alt', (element, text) => { element.alt = text; });
    translate('data-i18n-aria', (element, text) => { element.setAttribute('aria-label', text); });
    translate('data-i18n-title', (element, text) => {
        element.title = text;
        element.setAttribute('aria-label', text);
    });

    // Screenshots that exist in both languages
    document.querySelectorAll('img[data-src-ar]').forEach(img => {
        img.src = currentLang === 'ar' ? img.dataset.srcAr : img.dataset.srcEn;
    });

    // The page was hidden until its language was ready (see <head>)
    root.classList.remove('i18n-pending');
}

function initLanguage() {
    document.getElementById('lang-toggle')?.addEventListener('click', () => {
        currentLang = currentLang === 'en' ? 'ar' : 'en';
        storage.set('site_lang', currentLang);
        applyLanguage();
    });
    applyLanguage();
}

/* ---------- 6. Image viewer ----------
   viewer.open([{ src, alt }, ...], index) shows the images full size.
   Closes with the button, Esc, a click beside the image, or the Back button.
   The right-hand arrow is always "next", the same as in the carousels. */

const viewer = createViewer();

function createViewer() {
    const overlay = document.getElementById('lightbox');
    if (!overlay) return null;

    const image = document.getElementById('lightbox-img');
    const error = overlay.querySelector('.lightbox-error');
    const closeButton = overlay.querySelector('.lightbox-close');
    const arrows = overlay.querySelectorAll('.lightbox-btn');
    let images = [];
    let index = 0;
    let opener = null;

    const isOpen = () => overlay.classList.contains('active');

    const show = (newIndex) => {
        index = (newIndex + images.length) % images.length;
        overlay.classList.remove('has-error');
        error.hidden = true;
        image.classList.add('is-loading');
        image.alt = images[index].alt;
        image.src = images[index].src;
    };
    const step = (direction) => {
        if (images.length > 1) show(index + direction);
    };

    const open = (newImages, startIndex = 0) => {
        images = newImages;
        opener = document.activeElement;
        arrows.forEach(arrow => { arrow.hidden = images.length < 2; });
        show(startIndex);
        overlay.classList.add('active');
        document.body.classList.add('viewer-open');
        closeButton.focus();
        // An extra history entry, so the phone's Back button closes the viewer
        history.pushState({ viewer: true }, '');
    };

    const hide = () => {
        if (!isOpen()) return;
        overlay.classList.remove('active');
        document.body.classList.remove('viewer-open');
        opener?.focus({ preventScroll: true });
        opener = null;
    };
    const close = () => {
        hide();
        if (history.state?.viewer) history.back();
    };

    const keepFocusInside = (event) => {
        const buttons = [...overlay.querySelectorAll('button:not([hidden])')];
        const position = buttons.indexOf(document.activeElement);
        const next = position + (event.shiftKey ? -1 : 1);
        event.preventDefault();
        buttons[(next + buttons.length) % buttons.length].focus();
    };

    image.addEventListener('load', () => image.classList.remove('is-loading'));
    image.addEventListener('error', () => {
        overlay.classList.add('has-error');
        error.hidden = false;
    });
    closeButton.addEventListener('click', close);
    overlay.querySelector('.lightbox-btn.prev')?.addEventListener('click', () => step(-1));
    overlay.querySelector('.lightbox-btn.next')?.addEventListener('click', () => step(1));
    overlay.addEventListener('click', (event) => {
        if (event.target === overlay) close();
    });
    window.addEventListener('popstate', hide);
    document.addEventListener('keydown', (event) => {
        if (!isOpen()) return;
        if (event.key === 'Escape') close();
        else if (event.key === 'ArrowLeft') step(-1);
        else if (event.key === 'ArrowRight') step(1);
        else if (event.key === 'Tab') keepFocusInside(event);
    });
    onSwipe(overlay, step);

    return { open };
}

// Calls onStep(1) for a swipe to the left and onStep(-1) for one to the right.
// Two fingers, or a page that is zoomed in, keep their normal meaning.
function onSwipe(element, onStep) {
    const MIN_DISTANCE = 45;
    let start = null;

    element.addEventListener('touchstart', (event) => {
        const zoomed = (window.visualViewport?.scale ?? 1) > 1.05;
        start = event.touches.length === 1 && !zoomed
            ? { x: event.touches[0].clientX, y: event.touches[0].clientY }
            : null;
    }, { passive: true });

    element.addEventListener('touchend', (event) => {
        if (!start) return;
        const dx = event.changedTouches[0].clientX - start.x;
        const dy = event.changedTouches[0].clientY - start.y;
        start = null;
        if (Math.abs(dx) > MIN_DISTANCE && Math.abs(dx) > Math.abs(dy) * 1.5) onStep(dx < 0 ? 1 : -1);
    }, { passive: true });
}

function initCertificates() {
    document.querySelectorAll('.cert-thumb').forEach(img => {
        makeActivatable(img, () => viewer.open([{ src: img.dataset.full, alt: img.alt }]));
    });
}

/* ---------- 7. Project carousels ---------- */

function initCarousel(wrapper) {
    const track = wrapper.querySelector('.carousel');
    const images = [...track.querySelectorAll('.carousel-img')];
    const dots = images.map((_, index) => createDot(index, images.length));
    wrapper.querySelector('.dots').append(...dots);

    const scrollToSlide = index => track.scrollTo({ left: track.clientWidth * index, behavior: 'smooth' });
    const scrollBySlides = count => track.scrollBy({ left: track.clientWidth * count, behavior: 'smooth' });
    const markCurrentDot = () => {
        const current = Math.round(track.scrollLeft / track.clientWidth);
        dots.forEach((dot, index) => {
            dot.classList.toggle('active', index === current);
            dot.setAttribute('aria-current', String(index === current));
        });
    };

    // Full-size files, in the page language where both exist
    const fullImages = () => images.map(img => ({
        src: (currentLang === 'ar' && img.dataset.fullAr) || img.dataset.full,
        alt: img.alt
    }));

    images.forEach((img, index) => makeActivatable(img, () => viewer.open(fullImages(), index)));
    dots.forEach((dot, index) => dot.addEventListener('click', () => scrollToSlide(index)));
    wrapper.querySelector('.carousel-btn.prev')?.addEventListener('click', () => scrollBySlides(-1));
    wrapper.querySelector('.carousel-btn.next')?.addEventListener('click', () => scrollBySlides(1));
    track.addEventListener('scroll', markCurrentDot, { passive: true });
    markCurrentDot();
}

function createDot(index, total) {
    const dot = document.createElement('button');
    dot.type = 'button';
    dot.className = 'dot';
    dot.setAttribute('aria-label', `${index + 1} / ${total}`);
    return dot;
}

/* ---------- 8. Loading and scroll effects ---------- */

// Cards rise into place the first time they are scrolled into view
function initScrollReveal() {
    const observer = new IntersectionObserver((entries) => {
        entries.filter(entry => entry.isIntersecting).forEach(entry => {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
        });
    }, { threshold: 0.08, rootMargin: '0px 0px -40px 0px' });

    document.querySelectorAll('.card').forEach(card => {
        card.classList.add('reveal');
        observer.observe(card);
    });
}

// Images fade in over their reserved box once they have loaded
function initImageFade() {
    document.querySelectorAll('.carousel-img, .cert-thumb, .cv-preview-img').forEach(img => {
        const done = () => img.classList.add('is-loaded');
        img.classList.add('img-fade');
        if (img.complete) {
            done();
        } else {
            img.addEventListener('load', done, { once: true });
            img.addEventListener('error', done, { once: true });
        }
    });
}

/* ---------- 9. Start ----------
   The scripts are deferred, so the whole page is available here. */

buildHeader();
buildFooter();
initTheme();
initLanguage();
initMenu();
document.querySelectorAll('.carousel-wrapper').forEach(initCarousel);
initCertificates();
initImageFade();
initScrollReveal();
