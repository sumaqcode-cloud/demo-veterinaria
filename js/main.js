/**
 * Main JS - 08 Veterinaria Template
 */

document.addEventListener('DOMContentLoaded', () => {
    initApp();
});

function initApp() {
    loadConfig();
    initMobileMenu();
    initNavScroll();
    updateFooterYear();
    initOpenStatus();
    initWhatsAppLinks();
}

// Envía eventos a Google Tag Manager / GA4 si están configurados.
// No hace nada si no existe una capa de datos.
function trackEvent(name, params = {}) {
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({ event: name, ...params });
}

// Navegación interna: hacer clic en un enlace con href="#seccion"
// desplaza suavemente hasta esa sección (bastante con el botón de Inicio).
function initNavScroll() {
    document.querySelectorAll('.main-nav a[href^="#"]').forEach(a => {
        a.addEventListener('click', (e) => {
            const id = a.getAttribute('href').slice(1);
            const target = document.getElementById(id);
            if (!target) return;
            e.preventDefault();
            target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        });
    });
}

function loadConfig() {
    const config = window.siteConfig;
    if (!config) return;

    document.querySelectorAll('[data-config]').forEach(el => {
        const key = el.getAttribute('data-config');
        if (config[key]) el.textContent = config[key];
    });

    document.querySelectorAll('[data-phone-link]').forEach(el => {
        el.href = `tel:${config.phone}`;
    });

    document.querySelectorAll('[data-email-link]').forEach(el => {
        el.href = `mailto:${config.email}`;
    });

    document.querySelectorAll('[data-social]').forEach(el => {
        const platform = el.getAttribute('data-social');
        if (config.social && config.social[platform]) {
            el.href = config.social[platform];
        } else {
            // Sin perfil real: se mantiene el icono, pero no navega a ningún sitio.
            el.href = '#';
            el.removeAttribute('target');
            el.setAttribute('aria-disabled', 'true');
            el.title = `${el.getAttribute('aria-label') || platform} (perfil de ejemplo)`;
            el.addEventListener('click', (e) => e.preventDefault());
        }
    });

    const scheduleList = document.getElementById('schedule-list');
    if (scheduleList && config.schedule) {
        scheduleList.innerHTML = config.schedule.map(item => `
            <li><span>${item[0]}</span><span>${item[1]}</span></li>
        `).join('');
    }

    const mapWrap = document.getElementById('map-wrap');
    if (mapWrap && config.mapEmbedUrl) {
        mapWrap.innerHTML = `<iframe src="${config.mapEmbedUrl}" title="Ubicación de ${config.businessName} en ${config.address}" allowfullscreen="" loading="lazy"></iframe>`;
    }

    document.querySelectorAll('[data-map-link]').forEach(el => {
        if (config.mapLink) el.href = config.mapLink;
    });
}

function initMobileMenu() {
    const toggle = document.querySelector('.menu-toggle');
    const nav = document.querySelector('.main-nav');
    const links = document.querySelectorAll('.main-nav a');

    if (!toggle || !nav) return;

    const setMenu = (open) => {
        nav.classList.toggle('active', open);
        toggle.setAttribute('aria-expanded', String(open));
        document.body.classList.toggle('nav-open', open);
    };

    toggle.addEventListener('click', () => {
        setMenu(!nav.classList.contains('active'));
    });

    links.forEach(link => {
        link.addEventListener('click', () => setMenu(false));
    });

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && nav.classList.contains('active')) {
            setMenu(false);
            toggle.focus();
        }
    });
}

// Muestra si la clínica está abierta según el horario configurado (hora de Arequipa).
function initOpenStatus() {
    const el = document.getElementById('open-status');
    const config = window.siteConfig;
    if (!el || !config || !config.openingHours) return;

    const update = () => {
        const { timezone, days } = config.openingHours;
        const parts = new Intl.DateTimeFormat('en-US', {
            timeZone: timezone,
            weekday: 'short',
            hour: '2-digit',
            minute: '2-digit',
            hourCycle: 'h23'
        }).formatToParts(new Date());

        const get = (type) => {
            const part = parts.find(p => p.type === type);
            return part ? part.value : '';
        };

        const dayMap = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 };
        const day = dayMap[get('weekday')];
        const minutesNow = Number(get('hour')) * 60 + Number(get('minute'));
        const range = days[day];
        const toMinutes = (time) => {
            const [h, m] = time.split(':').map(Number);
            return h * 60 + m;
        };

        const isOpen = !!range && minutesNow >= toMinutes(range[0]) && minutesNow < toMinutes(range[1]);
        el.textContent = isOpen ? 'Abierto ahora' : 'Cerrado ahora';
        el.classList.toggle('is-open', isOpen);
    };

    update();
    setInterval(update, 60000);
}

function updateFooterYear() {
    const yearEl = document.getElementById('current-year');
    if (yearEl) yearEl.textContent = new Date().getFullYear();
}

function initWhatsAppLinks() {
    const config = window.siteConfig;
    if (!config) return;

    document.querySelectorAll('[data-whatsapp]:not(.btn-buy-ws)').forEach(el => {
        const type = el.getAttribute('data-whatsapp');
        el.addEventListener('click', (e) => {
            e.preventDefault();
            const message = config.messages[type] || config.messages.general;
            trackEvent('whatsapp_click', { source: type, link_text: el.textContent.trim() });
            const url = `https://wa.me/${config.whatsapp}?text=${encodeURIComponent(message)}`;
            window.open(url, '_blank');
        });
    });
}