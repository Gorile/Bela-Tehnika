document.addEventListener('DOMContentLoaded', () => {
    // 1. Automatski ubaci HTML modala u <body> ako već ne postoji
    if (!document.getElementById('globalProductModal')) {
        document.body.insertAdjacentHTML('beforeend', `
            <div class="modal" id="globalProductModal">
                <div class="modal-overlay"></div>
                <div class="modal-content product-modal-content">
                    <button class="close-btn" id="gpmClose" aria-label="Zatvori">&times;</button>

                    <div class="product-modal-grid">
                        <div class="product-modal-media" id="gpmMedia">
                            <span class="bs-rank hidden" id="gpmRank"></span>
                            <span class="bs-badge-top hidden" id="gpmBadge"></span>
                            <img id="gpmImage" src="" alt="">
                        </div>

                        <div class="product-modal-info">
                            <span class="bs-category" id="gpmCategory"></span>
                            <h2 id="gpmTitle"></h2>
                            <p class="pm-price" id="gpmPrice"></p>
                            <p class="pm-desc" id="gpmDesc"></p>

                            <ul class="pm-specs" id="gpmSpecs"></ul>

                            <div class="pm-actions">
                                <button type="button" class="btn btn-primary btn-full" id="gpmAddToCart">
                                    <i class="fa-solid fa-cart-shopping"></i> Dodaj u korpu
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        `);
    }

    const modal = document.getElementById('globalProductModal');
    const closeBtn = document.getElementById('gpmClose');
    const mediaEl = document.getElementById('gpmMedia');
    const rankEl = document.getElementById('gpmRank');
    const badgeEl = document.getElementById('gpmBadge');
    const imgEl = document.getElementById('gpmImage');
    const catEl = document.getElementById('gpmCategory');
    const titleEl = document.getElementById('gpmTitle');
    const priceEl = document.getElementById('gpmPrice');
    const descEl = document.getElementById('gpmDesc');
    const specsEl = document.getElementById('gpmSpecs');
    const addBtn = document.getElementById('gpmAddToCart');

    let activeCardAddBtn = null;

    function openFromCard(card) {
        // Podržava i Top Sellers (.bs-card) i Početnu/Najnovije (.bt-product-card)
        const img = card.querySelector('.bs-media img, .bt-product-image img, img');
        const mediaWrap = card.querySelector('.bs-media, .bt-product-image');
        const rank = card.querySelector('.bs-rank');
        const badge = card.querySelector('.bs-badge-top, .bt-product-badge');
        const category = card.querySelector('.bs-category, .bt-product-type');
        const title = card.querySelector('.bs-title, .bt-product-name, h2, h3');
        const price = card.querySelector('.bs-price, .bt-product-price');

        // Sačuvaj referencu na originalno dugme "Dodaj u korpu" na toj kartici
        activeCardAddBtn = card.querySelector('.bs-cart-btn, .bt-add-cart');

        const categoryText = category ? category.textContent.trim() : 'Bela tehnika';
        const titleText = title ? title.textContent.trim() : 'Proizvod';
        const priceText = price ? price.textContent.trim() : '';

        mediaEl.style.background = (mediaWrap && mediaWrap.style.background) || '#f1f5f9';

        if (rank) {
            rankEl.textContent = rank.textContent.trim();
            rankEl.classList.remove('hidden');
        } else {
            rankEl.classList.add('hidden');
        }

        if (badge) {
            badgeEl.textContent = badge.textContent.trim();
            badgeEl.classList.remove('hidden');
        } else {
            badgeEl.classList.add('hidden');
        }

        imgEl.src = img ? img.src : '';
        imgEl.alt = titleText;
        catEl.textContent = categoryText;
        titleEl.textContent = titleText;
        priceEl.textContent = priceText;

        descEl.textContent =
            card.dataset.description ||
            `Kvalitetan uređaj iz kategorije ${categoryText.toLowerCase()}, dostupan u BelaTehnika ponudi sa garancijom i brzom dostavom.`;

        specsEl.innerHTML = `
            <li><span>Kategorija</span><strong>${categoryText}</strong></li>
            <li><span>Dostupnost</span><strong>Na stanju</strong></li>
            <li><span>Garancija</span><strong>2 godine</strong></li>
        `;

        modal.classList.add('active');
    }

    function closeModal() {
        modal.classList.remove('active');
        activeCardAddBtn = null;
    }

    // GLOBALNI KLIK NA BILO KOJU KARTICU NA BILO KOJOJ STRANICI
    document.addEventListener('click', (e) => {
        // Ako je kliknuto direktno na dugme korpe unutar kartice, ne otvaraj modal
        if (e.target.closest('.bs-cart-btn, .bt-add-cart')) return;

        const card = e.target.closest('.bs-card, .bt-product-card');
        if (!card) return;

        openFromCard(card);
    });

    // Klik na "Dodaj u korpu" unutar modala okida postojeće dugme te kartice
    addBtn.addEventListener('click', () => {
        if (activeCardAddBtn) {
            activeCardAddBtn.click();
        }
        closeModal();
    });

    // Zatvaranje na X, overlay i ESC
    closeBtn.addEventListener('click', closeModal);

    modal.addEventListener('click', (e) => {
        if (e.target.classList.contains('modal-overlay')) {
            closeModal();
        }
    });

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modal.classList.contains('active')) {
            closeModal();
        }
    });
});