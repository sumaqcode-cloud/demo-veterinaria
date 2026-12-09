/**
 * Catalog JS - 08 Veterinaria Template
 */

document.addEventListener('DOMContentLoaded', () => {
    renderCategories();
    renderProducts('all');
    renderPromotions();
    initFilters();
});

const config = window.siteConfig;

function renderCategories() {
    const container = document.getElementById('categories-list');
    if (!container || !config.categories) return;

    container.innerHTML = config.categories.map(cat => `
        <div class="category-card" style="background: white; border: 1px solid var(--border-color); padding: 20px; text-align: center; border-radius: var(--radius);">
            <div class="category-img" style="width: 80px; height: 80px; margin: 0 auto 15px; background: #e0ece9; display: flex; align-items: center; justify-content: center; border-radius: 50%;">
                <img src="${cat.image}" alt="${cat.name}" loading="lazy" onerror="this.onerror=null;this.style.display='none'">
            </div>
            <h3 style="font-size: 1.2rem; color: var(--primary-dark);">${cat.name}</h3>
        </div>
    `).join('');
}

function renderProducts(filter) {
    const container = document.getElementById('products-list');
    if (!container || !config.products) return;

    const filtered = filter === 'all' 
        ? config.products 
        : config.products.filter(p => p.category === filter);

    if (filtered.length === 0) {
        container.innerHTML = '<p>No hay servicios disponibles en esta categoría.</p>';
        return;
    }

    container.innerHTML = filtered.map(prod => `
        <article class="product-card">
            <div class="product-image">
                <img src="${prod.image}" alt="${prod.name}" loading="lazy" onerror="this.onerror=null;this.style.display='none'">
            </div>
            <div class="product-body">
                <span class="product-cat">${getCategoryName(prod.category)}</span>
                <h3>${prod.name}</h3>
                <p class="product-desc">${prod.description}</p>
                <div class="product-footer">
                    <span class="product-price">${prod.price ? 'S/ ' + prod.price : 'Consultar'}</span>
                    <a href="#" class="btn-buy-ws" data-whatsapp="product" aria-label="Consultar por WhatsApp" title="Consultar por WhatsApp">
                        <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path fill="currentColor" d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413z"/></svg>
                    </a>
                </div>
            </div>
        </article>
    `).join('');

    initProductWhatsAppLinks();
}

function renderPromotions() {
    const container = document.getElementById('promos-list');
    if (!container || !config.promotions) return;

    if (config.promotions.length === 0) {
        const promoSection = document.querySelector('.promos-section');
        if (promoSection) promoSection.style.display = 'none';
        return;
    }

    container.innerHTML = config.promotions.map(promo => `
        <div class="promo-card" style="background: var(--primary-dark); color: white; padding: 40px; border-radius: var(--radius); text-align: center;">
            <p class="eyebrow" style="color: var(--accent)">PROMOCIÓN SALUD</p>
            <h3 style="color: white; font-size: 2rem; margin: 10px 0;">${promo.title}</h3>
            <p style="margin-bottom: 20px; opacity: 0.9;">${promo.description}</p>
            <span style="background: rgba(255,255,255,0.1); padding: 5px 15px; border-radius: 20px; font-size: 0.8rem;">${promo.validUntil}</span>
            <div style="margin-top: 25px">
                <a href="#" class="button button-primary" data-whatsapp="general"><svg class="btn-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path fill="currentColor" d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413z"/></svg>¡Aprovechar Ahora!</a>
            </div>
        </div>
    `).join('');
}

function initFilters() {
    const filterContainer = document.querySelector('.filter-controls');
    if (!filterContainer) return;

    const activeCategories = [...new Set(config.products.map(p => p.category))];
    
    activeCategories.forEach(catId => {
        const cat = config.categories.find(c => c.id === catId);
        if (cat) {
            const btn = document.createElement('button');
            btn.className = 'filter-btn';
            btn.dataset.filter = catId;
            btn.textContent = cat.name;
            filterContainer.appendChild(btn);
        }
    });

    const buttons = [...document.querySelectorAll('.filter-controls .filter-btn')];
    buttons.forEach(btn => {
        btn.addEventListener('click', () => {
            buttons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            renderProducts(btn.dataset.filter);
        });
    });
}

function getCategoryName(id) {
    const cat = config.categories.find(c => c.id === id);
    return cat ? cat.name : id;
}

function initProductWhatsAppLinks() {
    const productLinks = document.querySelectorAll('.btn-buy-ws[data-whatsapp="product"]');
    productLinks.forEach(el => {
        el.addEventListener('click', (e) => {
            e.preventDefault();
            const productName = el.closest('.product-card').querySelector('h3').textContent;
            const message = (config.messages.product || 'Hola, deseo consultar por el servicio: ') + productName;
            const url = `https://wa.me/${config.whatsapp}?text=${encodeURIComponent(message)}`;
            if (typeof trackEvent === 'function') {
                trackEvent('whatsapp_click', { source: 'product', product: productName });
            }
            window.open(url, '_blank');
        });
    });
}