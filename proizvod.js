document.addEventListener('DOMContentLoaded', () => {
    const params = new URLSearchParams(window.location.search);
    const id = params.get('id');
    const nameParam = params.get('name');
    const catalog = window.BT_CATALOG || [];

    const product =
        (typeof window.btFindProduct === 'function' && window.btFindProduct(id, nameParam)) ||
        catalog.find((item) => item.id === id) ||
        catalog[0] || {
            id: id || 'bosch-kgn36vled',
            brand: (nameParam || 'Bosch').split(' ')[0],
            model: nameParam || id || 'KGN36VLED',
            category: params.get('category') || 'Frižideri',
            condition: 'Novo',
            name: nameParam || 'Bosch KGN36VLED',
            price: Number(params.get('price')) || 89990,
            bg: '#e5f2fa',
            image: 'https://images.unsplash.com/photo-1571175443880-49e1d25b2bc5?w=500'
        };

    document.title = `${product.name} | BelaTehnika`;

    const mediaEl = document.getElementById('pdMedia');
    if (mediaEl) mediaEl.style.background = product.bg || '#e5f2fa';

    const imgEl = document.getElementById('pdImage');
    if (imgEl) {
        imgEl.src = product.image;
        imgEl.alt = product.name;
    }

    const setText = (elId, value) => {
        const el = document.getElementById(elId);
        if (el) el.textContent = value;
    };

    setText('pdCategory', product.category);
    setText('pdTitle', product.name);
    setText('pdPrice', Number(product.price || 0).toLocaleString('sr-RS'));
    setText('pdBrand', product.brand);
    setText('pdModel', product.model);
    setText('pdSpecCategory', product.category);
    setText('pdCondition', product.condition || 'Novo');

    const backLink = document.getElementById('pdBackLink');
    if (backLink && document.referrer && document.referrer.includes('najnoviji.html')) {
        backLink.href = 'najnoviji.html';
    }

    // Korpa (sinhronizovana sa ostalim stranicama preko localStorage)
    const cartBtn = document.getElementById('cartBtn');
    const cartModal = document.getElementById('cartModal');
    const closeCart = document.getElementById('closeCart');
    const continueShopping = document.getElementById('continueShopping');
    const addBtn = document.getElementById('pdAddToCart');

    let cart = JSON.parse(localStorage.getItem('bt_cart') || '[]');

    function updateCart() {
        localStorage.setItem('bt_cart', JSON.stringify(cart));
        const count = cart.reduce((s, i) => s + i.quantity, 0);
        const total = cart.reduce((s, i) => s + i.price * i.quantity, 0);
        if (cartBtn) cartBtn.textContent = `Korpa (${count})`;

        if (!cartModal) return;
        const body = cartModal.querySelector('.modal-body');
        const footer = cartModal.querySelector('.modal-footer');

        if (body) {
            if (!cart.length) {
                body.className = 'modal-body empty-cart';
                body.innerHTML = `<p class="empty-title">Korpa je prazna</p><p class="empty-text">Dodajte proizvode u korpu i oni će se pojaviti ovde.</p>`;
            } else {
                body.className = 'modal-body';
                body.innerHTML = `<div class="bt-existing-cart">${cart.map((item, idx) => `
                    <div class="bt-existing-cart-item">
                        <div>
                            <h3>${item.name}</h3>
                            <p>${Number(item.price).toLocaleString('sr-RS')} RSD</p>
                            <span>Količina: ${item.quantity}</span>
                        </div>
                        <button type="button" class="bt-remove-cart-item" data-index="${idx}"><i class="fa-solid fa-trash"></i></button>
                    </div>
                `).join('')}</div>`;
            }
        }

        let totalEl = document.getElementById('btCartTotal');
        if (!totalEl && footer) {
            totalEl = document.createElement('div');
            totalEl.id = 'btCartTotal';
            footer.insertBefore(totalEl, footer.firstChild);
        }
        if (totalEl) {
            totalEl.innerHTML = `<strong>Ukupno:</strong><span>${total.toLocaleString('sr-RS')} RSD</span>`;
            totalEl.style.display = cart.length ? 'flex' : 'none';
        }
    }

    function showToast(name) {
        let toast = document.getElementById('btCartNotification');
        if (!toast) {
            toast = document.createElement('div');
            toast.id = 'btCartNotification';
            toast.className = 'bt-cart-notification';
            document.body.appendChild(toast);
        }
        toast.innerHTML = `<i class="fa-solid fa-circle-check"></i> ${name} je dodat u korpu!`;
        toast.classList.add('bt-show');
        clearTimeout(window.btToastTimer);
        window.btToastTimer = setTimeout(() => toast.classList.remove('bt-show'), 2400);
    }

    addBtn?.addEventListener('click', () => {
        const existing = cart.find((i) => i.name === product.name);
        if (existing) existing.quantity += 1;
        else cart.push({ name: product.name, price: product.price, quantity: 1 });
        updateCart();
        showToast(product.name);
    });

    cartBtn?.addEventListener('click', (e) => { e.preventDefault(); cartModal?.classList.add('active'); });
    closeCart?.addEventListener('click', () => cartModal?.classList.remove('active'));
    continueShopping?.addEventListener('click', () => cartModal?.classList.remove('active'));
    cartModal?.addEventListener('click', (e) => {
        if (e.target.classList.contains('modal-overlay')) cartModal.classList.remove('active');
        const rm = e.target.closest('.bt-remove-cart-item');
        if (rm) {
            cart.splice(Number(rm.dataset.index), 1);
            updateCart();
        }
    });

    // Login modal + hamburger + dropdown
    const loginBtn = document.getElementById('loginBtn');
    const loginModal = document.getElementById('loginModal');
    const closeLogin = document.getElementById('closeLogin');
    loginBtn?.addEventListener('click', (e) => { e.preventDefault(); loginModal?.classList.add('active'); });
    closeLogin?.addEventListener('click', () => loginModal?.classList.remove('active'));
    loginModal?.addEventListener('click', (e) => {
        if (e.target.classList.contains('modal-overlay')) loginModal.classList.remove('active');
    });

    const hamburgerBtn = document.getElementById('hamburgerBtn');
    const navMenu = document.getElementById('navMenu');
    hamburgerBtn?.addEventListener('click', () => navMenu?.classList.toggle('active'));

    const categoriesBtn = document.getElementById('categoriesBtn');
    const dropdown = categoriesBtn?.parentElement;
    categoriesBtn?.addEventListener('click', (e) => {
        e.stopPropagation();
        dropdown?.classList.toggle('active');
    });
    document.addEventListener('click', (e) => {
        if (dropdown && !dropdown.contains(e.target)) dropdown.classList.remove('active');
    });

    updateCart();
});