document.addEventListener('DOMContentLoaded', () => {
    // MOBILNI MENI
    const hamburgerBtn = document.getElementById('hamburgerBtn');
    const navMenu = document.getElementById('navMenu');

    function resetHamburgerIcon() {
        const icon = hamburgerBtn ? hamburgerBtn.querySelector('i') : null;
        if (!icon) return;
        icon.classList.remove('fa-xmark');
        icon.classList.add('fa-bars');
    }

    if (hamburgerBtn && navMenu) {
        hamburgerBtn.addEventListener('click', () => {
            navMenu.classList.toggle('active');
            const icon = hamburgerBtn.querySelector('i');
            if (!icon) return;
            if (navMenu.classList.contains('active')) {
                icon.classList.remove('fa-bars');
                icon.classList.add('fa-xmark');
            } else {
                icon.classList.remove('fa-xmark');
                icon.classList.add('fa-bars');
            }
        });
    }

    // DROPDOWN KATEGORIJE
    const categoriesBtn = document.getElementById('categoriesBtn');
    const dropdown = categoriesBtn ? categoriesBtn.parentElement : null;

    if (categoriesBtn && dropdown) {
        categoriesBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            dropdown.classList.toggle('active');
        });

        document.addEventListener('click', (e) => {
            if (!dropdown.contains(e.target)) {
                dropdown.classList.remove('active');
            }
        });
    }

    // MODALI (KORPA, PRIJAVA I REGISTRACIJA)
    const cartBtn = document.getElementById('cartBtn');
    const loginBtn = document.getElementById('loginBtn');
    const cartModal = document.getElementById('cartModal');
    const loginModal = document.getElementById('loginModal');
    const authModalContent = document.getElementById('authModalContent');

    const loginView = document.getElementById('loginView');
    const registerView = document.getElementById('registerView');
    const switchToRegister = document.getElementById('switchToRegister');
    const switchToLogin = document.getElementById('switchToLogin');

    const loginForm = document.getElementById('loginForm');
    const registerForm = document.getElementById('registerForm');
    const registerError = document.getElementById('registerError');

    const closeCart = document.getElementById('closeCart');
    const closeLogin = document.getElementById('closeLogin');
    const continueShopping = document.getElementById('continueShopping');

    function showLoginView() {
        registerView.classList.add('hidden');
        loginView.classList.remove('hidden');
        authModalContent.classList.remove('register-wide');
        registerError.textContent = '';
    }

    function showRegisterView() {
        loginView.classList.add('hidden');
        registerView.classList.remove('hidden');
        authModalContent.classList.add('register-wide');
        registerError.textContent = '';
    }

    if (cartBtn && cartModal) {
        cartBtn.addEventListener('click', (e) => {
            e.preventDefault();
            cartModal.classList.add('active');
            if (navMenu) navMenu.classList.remove('active');
            resetHamburgerIcon();
        });
    }

    if (loginBtn && loginModal) {
        loginBtn.addEventListener('click', (e) => {
            e.preventDefault();
            showLoginView();
            loginModal.classList.add('active');
            if (navMenu) navMenu.classList.remove('active');
            resetHamburgerIcon();
        });
    }

    if (switchToRegister) {
        switchToRegister.addEventListener('click', (e) => {
            e.preventDefault();
            showRegisterView();
        });
    }

    if (switchToLogin) {
        switchToLogin.addEventListener('click', (e) => {
            e.preventDefault();
            showLoginView();
        });
    }

    if (registerForm) {
        registerForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const password = document.getElementById('regPassword').value;
            const confirmPassword = document.getElementById('regConfirmPassword').value;
            if (password !== confirmPassword) {
                registerError.textContent = 'Šifre se ne podudaraju.';
                return;
            }
            registerError.textContent = '';
            registerForm.reset();
            showLoginView();
            alert('Nalog je uspešno kreiran! Sada se možete prijaviti.');
        });
    }

    if (loginForm) {
        loginForm.addEventListener('submit', (e) => {
            e.preventDefault();
            loginForm.reset();
            loginModal.classList.remove('active');
        });
    }

    if (closeCart) closeCart.addEventListener('click', () => cartModal.classList.remove('active'));
    if (closeLogin) closeLogin.addEventListener('click', () => loginModal.classList.remove('active'));
    if (continueShopping) continueShopping.addEventListener('click', () => cartModal.classList.remove('active'));

    window.addEventListener('click', (e) => {
        if (e.target.classList.contains('modal-overlay')) {
            if (cartModal) cartModal.classList.remove('active');
            if (loginModal) loginModal.classList.remove('active');
        }
    });

    // TOP SELLERS / BESTSELLERS PODACI (REDOSLED 1 - 8 SA SLIKA)
    const bestsellers = [
        {
            id: 1,
            slug: "bosch-wan28266by",
            rank: 1,
            badge: "Najprodavaniji",
            category: "Veš mašine",
            name: "Bosch WAN28266BY",
            price: 64990,
            bg: "#dcecf7",
            image: "https://images.unsplash.com/photo-1626806787461-102c1bfaaea1?w=500"
        },
        {
            id: 2,
            slug: "samsung-rb34c600esa",
            rank: 2,
            badge: null,
            category: "Frižideri",
            name: "Samsung RB34C600ESA",
            price: 79990,
            bg: "#e1f2e7",
            image: "https://images.unsplash.com/photo-1571175443880-49e1d25b2bc5?w=500"
        },
        {
            id: 3,
            slug: "gorenje-gks6c70wf",
            rank: 3,
            badge: null,
            category: "Šporeti",
            name: "Gorenje GKS6C70WF",
            price: 58990,
            bg: "#efe8df",
            image: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=500"
        },
        {
            id: 4,
            slug: "bosch-sms4hvi45e",
            rank: 4,
            badge: null,
            category: "Mašine za sudove",
            name: "Bosch SMS4HVI45E",
            price: 78990,
            bg: "#dfeef9",
            image: "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?w=500"
        },
        {
            id: 5,
            slug: "gorenje-nrk6192axl4",
            rank: 5,
            badge: null,
            category: "Frižideri",
            name: "Gorenje NRK6192AXL4",
            price: 71990,
            bg: "#e1f2e7",
            image: "https://images.unsplash.com/photo-1571175443880-49e1d25b2bc5?w=500"
        },
        {
            id: 6,
            slug: "beko-rfsa240m43wn",
            rank: 6,
            badge: null,
            category: "Zamrzivači",
            name: "Beko RFSA240M43WN",
            price: 48990,
            bg: "#eae5f7",
            image: "https://images.unsplash.com/photo-1584568694244-14fbdf83bd30?w=500"
        },
        {
            id: 7,
            slug: "samsung-ww80t554daw",
            rank: 7,
            badge: null,
            category: "Veš mašine",
            name: "Samsung WW80T554DAW",
            price: 67990,
            bg: "#dcecf7",
            image: "https://images.unsplash.com/photo-1626806787461-102c1bfaaea1?w=500"
        },
        {
            id: 8,
            slug: "beko-fse62110dw",
            rank: 8,
            badge: null,
            category: "Šporeti",
            name: "Beko FSE62110DW",
            price: 42990,
            bg: "#efe8df",
            image: "https://images.unsplash.com/photo-1556911220-e15b29be8c8f?w=500"
        }
    ];

    const grid = document.getElementById('bsGrid');
    const searchInput = document.getElementById('bsSearchInput');
    const navSearchInput = document.getElementById('navSearchInput');
    const filterToggle = document.getElementById('bsFilterToggle');
    const filterPopover = document.getElementById('bsFilterPopover');
    const categorySelect = document.getElementById('bsCategorySelect');
    const sortSelect = document.getElementById('bsSortSelect');
    const allProductsBtn = document.getElementById('allProductsBtn');

    let cart = JSON.parse(localStorage.getItem('bt_cart') || '[]');

    function formatPrice(price) {
        return price.toLocaleString('sr-RS');
    }

    function getFilteredProducts() {
        const query = (searchInput?.value || navSearchInput?.value || '').trim().toLowerCase();
        const selectedCategory = categorySelect?.value || 'all';
        const sortBy = sortSelect?.value || 'rank';

        let items = bestsellers.filter((item) => {
            const matchesCategory = selectedCategory === 'all' || item.category === selectedCategory;
            const matchesQuery =
                !query ||
                item.name.toLowerCase().includes(query) ||
                item.category.toLowerCase().includes(query);
            return matchesCategory && matchesQuery;
        });

        if (sortBy === 'price-asc') {
            items = [...items].sort((a, b) => a.price - b.price);
        } else if (sortBy === 'price-desc') {
            items = [...items].sort((a, b) => b.price - a.price);
        } else {
            items = [...items].sort((a, b) => a.rank - b.rank);
        }

        return items;
    }

    function renderBestsellers() {
        if (!grid) return;
        const items = getFilteredProducts();

        if (!items.length) {
            grid.innerHTML = `<div class="bs-empty">Nema proizvoda koji odgovaraju pretrazi ili filteru.</div>`;
            return;
        }

        grid.innerHTML = items.map((item) => `
            <article class="bs-card" data-slug="${item.slug}">
                <div class="bs-media" style="background:${item.bg}">
                    <span class="bs-rank">${item.rank}</span>
                    ${item.badge ? `<span class="bs-badge-top">${item.badge}</span>` : ''}
                    <img src="${item.image}" alt="${item.name}" loading="lazy">
                </div>
                <div class="bs-body">
                    <span class="bs-category">${item.category}</span>
                    <h2 class="bs-title">${item.name}</h2>
                    <div class="bs-bottom">
                        <span class="bs-price">${formatPrice(item.price)} <small>RSD</small></span>
                        <button type="button" class="bs-cart-btn" data-id="${item.id}" aria-label="Dodaj ${item.name} u korpu">
                            <i class="fa-solid fa-cart-shopping"></i>
                        </button>
                    </div>
                </div>
            </article>
        `).join('');
    }

    function showNotification(productName) {
        let notif = document.getElementById('btCartNotification');
        if (!notif) {
            notif = document.createElement('div');
            notif.id = 'btCartNotification';
            notif.className = 'bt-cart-notification';
            document.body.appendChild(notif);
        }
        notif.innerHTML = `<i class="fa-solid fa-circle-check"></i> ${productName} je dodat u korpu!`;
        notif.classList.add('bt-show');
        clearTimeout(window.btNotifTimer);
        window.btNotifTimer = setTimeout(() => notif.classList.remove('bt-show'), 2500);
    }

    function updateCart() {
        localStorage.setItem('bt_cart', JSON.stringify(cart));
        if (!cartModal || !cartBtn) return;
        const cartBody = cartModal.querySelector('.modal-body');
        const cartFooter = cartModal.querySelector('.modal-footer');

        const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
        const count = cart.reduce((sum, item) => sum + item.quantity, 0);
        cartBtn.textContent = `Korpa (${count})`;

        if (cart.length === 0) {
            cartBody.className = 'modal-body empty-cart';
            cartBody.innerHTML = `
                <p class="empty-title">Korpa je prazna</p>
                <p class="empty-text">Dodajte proizvode u korpu i oni će se pojaviti ovde.</p>
            `;
        } else {
            cartBody.className = 'modal-body';
            cartBody.innerHTML = `
                <div class="bt-existing-cart">
                    ${cart.map((item, idx) => `
                        <div class="bt-existing-cart-item">
                            <div>
                                <h3>${item.name}</h3>
                                <p>${formatPrice(item.price)} RSD</p>
                                <span>Količina: ${item.quantity}</span>
                            </div>
                            <button type="button" class="bt-remove-cart-item" data-index="${idx}" aria-label="Ukloni proizvod">
                                <i class="fa-solid fa-trash"></i>
                            </button>
                        </div>
                    `).join('')}
                </div>
            `;
        }

        let totalEl = document.getElementById('btCartTotal');
        if (!totalEl && cartFooter) {
            totalEl = document.createElement('div');
            totalEl.id = 'btCartTotal';
            cartFooter.insertBefore(totalEl, cartFooter.firstChild);
        }
        if (totalEl) {
            totalEl.innerHTML = `<strong>Ukupno:</strong><span>${formatPrice(total)} RSD</span>`;
            totalEl.style.display = cart.length > 0 ? 'flex' : 'none';
        }
    }

    // Event listeneri za filter, pretragu i korpu
    if (filterToggle && filterPopover) {
        filterToggle.addEventListener('click', (e) => {
            e.stopPropagation();
            const isOpen = filterPopover.classList.toggle('open');
            filterToggle.classList.toggle('active', isOpen);
            filterToggle.setAttribute('aria-expanded', String(isOpen));
        });

        document.addEventListener('click', (e) => {
            if (!filterPopover.contains(e.target) && !filterToggle.contains(e.target)) {
                filterPopover.classList.remove('open');
                filterToggle.classList.remove('active');
                filterToggle.setAttribute('aria-expanded', 'false');
            }
        });
    }

    searchInput?.addEventListener('input', () => {
        if (navSearchInput) navSearchInput.value = searchInput.value;
        renderBestsellers();
    });

    navSearchInput?.addEventListener('input', () => {
        if (searchInput) searchInput.value = navSearchInput.value;
        renderBestsellers();
    });

    categorySelect?.addEventListener('change', renderBestsellers);
    sortSelect?.addEventListener('change', renderBestsellers);

    document.querySelectorAll('[data-filter-category]').forEach((link) => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const cat = link.dataset.filterCategory;
            const mapped = cat === 'Mašine za pranje veša' ? 'Veš mašine' : cat;
            if (categorySelect) {
                const exists = [...categorySelect.options].some((o) => o.value === mapped);
                categorySelect.value = exists ? mapped : 'all';
            }
            dropdown?.classList.remove('active');
            renderBestsellers();
        });
    });

    allProductsBtn?.addEventListener('click', (e) => {
        e.preventDefault();
        if (categorySelect) categorySelect.value = 'all';
        if (sortSelect) sortSelect.value = 'rank';
        if (searchInput) searchInput.value = '';
        if (navSearchInput) navSearchInput.value = '';
        renderBestsellers();
    });

    // Klik na korpu dodaje u korpu, klik na karticu otvara stranicu proizvoda
    grid?.addEventListener('click', (e) => {
        const cartBtnClicked = e.target.closest('.bs-cart-btn');
        if (cartBtnClicked) {
            const product = bestsellers.find((p) => p.id === Number(cartBtnClicked.dataset.id));
            if (product) {
                const existing = cart.find((c) => c.name === product.name);
                if (existing) existing.quantity += 1;
                else cart.push({ name: product.name, price: product.price, quantity: 1 });
                updateCart();
                showNotification(product.name);
            }
            return;
        }

        const card = e.target.closest('.bs-card');
        if (!card) return;

        const productName = card.querySelector('.bs-title')?.textContent?.trim();
        const slug =
            card.dataset.slug ||
            (productName
                ? productName
                      .toLowerCase()
                      .replace(/[^a-z0-9]+/g, '-')
                      .replace(/(^-|-$)/g, '')
                : '');

        if (!slug) return;
        window.location.href = `proizvod.html?id=${encodeURIComponent(slug)}`;
    });

    cartModal?.addEventListener('click', (e) => {
        const btn = e.target.closest('.bt-remove-cart-item');
        if (!btn) return;
        cart.splice(Number(btn.dataset.index), 1);
        updateCart();
    });

    // Osveži korpu ako se vratiš nazad sa proizvod.html (bfcache)
    window.addEventListener('pageshow', () => {
        cart = JSON.parse(localStorage.getItem('bt_cart') || '[]');
        updateCart();
    });

    renderBestsellers();
    updateCart();
});