/**
 * ==========================================================================
 * NAPFIT V2 — APLICACIÓN JAVASCRIPT AUDITADA & OPTIMIZADA
 * Control de Navegación Sticky, Carrito Persistente, Mini Carrito Flotante,
 * Checkout & Animación Profesional de Procesamiento a WhatsApp
 * Línea Oficial: +57 300 572 2844
 * ==========================================================================
 */

document.addEventListener('DOMContentLoaded', () => {
    'use strict';

    /* ==========================================================================
       1. SISTEMA CENTRALIZADO DE IMÁGENES
       ========================================================================== */
    const PRODUCT_IMAGES = {
        product1: "https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&w=600&q=80",
        product2: "https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=600&q=80",
        product3: "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=600&q=80",
        product4: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=600&q=80",
        product5: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&w=600&q=80",
        product6: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?auto=format&fit=crop&w=600&q=80"
    };

    /* ==========================================================================
       2. CATÁLOGO DE PRODUCTOS
       ========================================================================== */
    const products = [
        {
            id: 1,
            name: "Kit Esencial NAPFIT",
            price: 129000,
            image: PRODUCT_IMAGES.product1,
            description: "Acompaña tu rutina diaria con el kit completo pensado para potenciar tu constancia y bienestar.",
            badge: "⭐ Más popular",
            category: "kits"
        },
        {
            id: 2,
            name: "Fórmula Rutina Activa",
            price: 79900,
            image: PRODUCT_IMAGES.product2,
            description: "Diseñado para formar parte de tu día a día, brindando soporte y motivación en cada momento.",
            badge: "Favorito",
            category: "bienestar"
        },
        {
            id: 3,
            name: "Dúo Bienestar Integral",
            price: 145000,
            image: PRODUCT_IMAGES.product3,
            description: "Combinación ideal para quienes buscan crear hábitos sostenibles y una rutina equilibrada.",
            badge: "Edición Especial",
            category: "kits"
        },
        {
            id: 4,
            name: "Suplemento de Acompañamiento",
            price: 85000,
            image: PRODUCT_IMAGES.product4,
            description: "El aliado perfecto para complementar tu disciplina, hidratación y cuidado personal.",
            badge: "Destacado",
            category: "bienestar"
        },
        {
            id: 5,
            name: "Pack Transformación 30 Días",
            price: 189000,
            image: PRODUCT_IMAGES.product5,
            description: "Una experiencia integral con todo lo necesario para acompañar tu proceso mes a mes.",
            badge: "⭐ Recomendado",
            category: "kits"
        },
        {
            id: 6,
            name: "Termo & Shaker Oficial NAPFIT",
            price: 45000,
            image: PRODUCT_IMAGES.product6,
            description: "Edición exclusiva NAPFIT en acabados suaves para llevar tu hidratación a todas partes.",
            badge: "Accesorio",
            category: "bienestar"
        }
    ];

    /* ==========================================================================
       3. CONFIGURACIÓN Y ESTADO
       ========================================================================== */
    const CONFIG = {
        WHATSAPP_NUMBER: '573005722844',
        LOCAL_STORAGE_KEY: 'napfit_cart_data_v2',
        CURRENCY: 'COP',
        LOCALE: 'es-CO'
    };

    const currencyFormatter = new Intl.NumberFormat(CONFIG.LOCALE, {
        style: 'currency',
        currency: CONFIG.CURRENCY,
        maximumFractionDigits: 0
    });

    let cart = loadCartFromStorage();
    let isProcessingOrder = false;

    /* ==========================================================================
       4. ELEMENTOS DEL DOM
       ========================================================================== */
    const DOM = {
        productsGrid: document.getElementById('productsGrid'),
        productFilterBtns: document.querySelectorAll('.filter-btn'),
        
        // Header & Navegación
        siteHeader: document.getElementById('siteHeader'),
        menuToggle: document.getElementById('menuToggle'),
        mobileNavOverlay: document.getElementById('mobileNavOverlay'),
        closeNavBtn: document.getElementById('closeNavBtn'),
        mobileLinks: document.querySelectorAll('.mobile-link'),
        desktopLinks: document.querySelectorAll('.nav-link'),
        
        // Carrito Drawer Principal
        cartTrigger: document.getElementById('cartTrigger'),
        cartDrawer: document.getElementById('cartDrawer'),
        cartOverlay: document.getElementById('cartOverlay'),
        closeCartBtn: document.getElementById('closeCartBtn'),
        cartCount: document.getElementById('cartCount'),
        cartItemsBadge: document.getElementById('cartItemsBadge'),
        cartItemsList: document.getElementById('cartItemsList'),
        cartEmptyState: document.getElementById('cartEmptyState'),
        cartFooter: document.getElementById('cartFooter'),
        cartSubtotal: document.getElementById('cartSubtotal'),
        cartTotal: document.getElementById('cartTotal'),
        btnClearCart: document.getElementById('btnClearCart'),
        btnExploreProducts: document.getElementById('btnExploreProducts'),

        // Mini Carrito Flotante Contextual
        floatingMiniCart: document.getElementById('floatingMiniCart'),
        miniCartCount: document.getElementById('miniCartCount'),
        miniCartTotal: document.getElementById('miniCartTotal'),
        
        // Checkout & Vistas
        cartItemsView: document.getElementById('cartItemsView'),
        checkoutView: document.getElementById('checkoutView'),
        btnGoToCheckout: document.getElementById('btnGoToCheckout'),
        btnBackToCart: document.getElementById('btnBackToCart'),
        checkoutForm: document.getElementById('checkoutForm'),
        btnSubmitOrder: document.getElementById('btnSubmitOrder'),
        checkoutSummaryTotal: document.getElementById('checkoutSummaryTotal'),

        // Modal de Procesamiento de Pedido (3 Etapas)
        orderProcessingModal: document.getElementById('orderProcessingModal'),
        processingSpinner: document.getElementById('processingSpinner'),
        processingCheckBox: document.getElementById('processingCheckBox'),
        processingTexts: document.getElementById('processingTexts'),
        processingTitle: document.getElementById('processingTitle'),
        processingSubtitle: document.getElementById('processingSubtitle'),
        
        // FAQ, Toast & Utilidades
        faqItems: document.querySelectorAll('.faq-item'),
        toastContainer: document.getElementById('toastContainer'),
        revealElements: document.querySelectorAll('.reveal')
    };

    /* ==========================================================================
       5. PERSISTENCIA EN LOCALSTORAGE
       ========================================================================== */
    function saveCartToStorage() {
        try {
            localStorage.setItem(CONFIG.LOCAL_STORAGE_KEY, JSON.stringify(cart));
        } catch (e) {
            console.warn('Error al guardar en localStorage', e);
        }
    }

    function loadCartFromStorage() {
        try {
            const saved = localStorage.getItem(CONFIG.LOCAL_STORAGE_KEY);
            return saved ? JSON.parse(saved) : [];
        } catch (e) {
            console.warn('Error al leer de localStorage', e);
            return [];
        }
    }

    /* ==========================================================================
       6. RENDERIZADO DE PRODUCTOS
       ========================================================================== */
    function renderProducts(filter = 'all') {
        if (!DOM.productsGrid) return;

        let filteredProducts = products;
        if (filter === 'favoritos') {
            filteredProducts = products.filter(p => p.badge.includes('popular') || p.badge.includes('Favorito') || p.badge.includes('Recomendado'));
        } else if (filter !== 'all') {
            filteredProducts = products.filter(p => p.category === filter);
        }

        DOM.productsGrid.innerHTML = '';

        filteredProducts.forEach(product => {
            const card = document.createElement('article');
            card.className = 'product-card reveal visible';
            card.setAttribute('data-id', product.id);

            card.innerHTML = `
                <div class="product-image-container">
                    <span class="product-badge">${escapeHTML(product.badge)}</span>
                    <img src="${escapeHTML(product.image)}" 
                         alt="${escapeHTML(product.name)}" 
                         class="product-img" 
                         loading="lazy"
                         onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';" />
                    <div class="product-placeholder-art" style="display: none;">
                        <div class="product-art-icon">🌸</div>
                        <span class="product-art-brand">NAPFIT</span>
                        <span class="product-art-soon">Imagen Próximamente</span>
                    </div>
                </div>
                <div class="product-info">
                    <span class="product-brand-tag">NAPFIT OFICIAL</span>
                    <h3 class="product-title">${escapeHTML(product.name)}</h3>
                    <p class="product-desc">${escapeHTML(product.description)}</p>
                    <div class="product-meta-row">
                        <span class="product-price">${currencyFormatter.format(product.price)}</span>
                        <span class="product-stock-tag">
                            <span class="product-stock-dot"></span> Disponible
                        </span>
                    </div>
                    <button class="btn-add-cart" data-add-id="${product.id}" aria-label="Agregar ${escapeHTML(product.name)} al carrito">
                        <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.2">
                            <circle cx="9" cy="21" r="1"></circle>
                            <circle cx="20" cy="21" r="1"></circle>
                            <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path>
                        </svg>
                        <span>AGREGAR AL CARRITO</span>
                    </button>
                </div>
            `;

            DOM.productsGrid.appendChild(card);
        });

        // Asignar listeners a botones de agregar
        DOM.productsGrid.querySelectorAll('[data-add-id]').forEach(btn => {
            btn.addEventListener('click', () => {
                const id = parseInt(btn.getAttribute('data-add-id'), 10);
                addToCart(id);
            });
        });
    }

    /* ==========================================================================
       7. LÓGICA DEL CARRITO DE COMPRAS & MINI CARRITO
       ========================================================================== */
    function addToCart(productId) {
        const product = products.find(p => p.id === productId);
        if (!product) return;

        const existingItem = cart.find(item => item.id === productId);
        if (existingItem) {
            existingItem.quantity += 1;
        } else {
            cart.push({
                id: product.id,
                name: product.name,
                price: product.price,
                image: product.image,
                quantity: 1
            });
        }

        saveCartToStorage();
        updateCartUI();
        triggerCartBadgeBump();
        triggerMiniCartBump();
        showToast(`"${product.name}" agregado al carrito 💗`);
    }

    function removeFromCart(productId) {
        const itemIndex = cart.findIndex(item => item.id === productId);
        if (itemIndex > -1) {
            const removed = cart.splice(itemIndex, 1);
            saveCartToStorage();
            updateCartUI();
            if (removed[0]) {
                showToast(`Se eliminó "${removed[0].name}" del carrito`);
            }
        }
    }

    function updateItemQuantity(productId, delta) {
        const item = cart.find(i => i.id === productId);
        if (!item) return;

        item.quantity += delta;
        if (item.quantity <= 0) {
            removeFromCart(productId);
            return;
        }

        saveCartToStorage();
        updateCartUI();
    }

    function clearCart() {
        if (cart.length === 0) return;
        cart = [];
        saveCartToStorage();
        updateCartUI();
        showToast('El carrito ha sido vaciado');
    }

    function calculateTotal() {
        return cart.reduce((total, item) => total + (item.price * item.quantity), 0);
    }

    function calculateItemCount() {
        return cart.reduce((count, item) => count + item.quantity, 0);
    }

    function updateCartUI() {
        const totalCount = calculateItemCount();
        const totalPrice = calculateTotal();
        const formattedTotal = currencyFormatter.format(totalPrice);

        // 1. Actualizar contadores del header y drawer
        if (DOM.cartCount) DOM.cartCount.textContent = totalCount;
        if (DOM.cartItemsBadge) DOM.cartItemsBadge.textContent = `${totalCount} item${totalCount !== 1 ? 's' : ''}`;

        // 2. Control del Mini Carrito Flotante Contextual
        if (DOM.floatingMiniCart) {
            if (totalCount > 0) {
                if (DOM.miniCartCount) {
                    DOM.miniCartCount.textContent = `${totalCount} producto${totalCount !== 1 ? 's' : ''}`;
                }
                if (DOM.miniCartTotal) {
                    DOM.miniCartTotal.textContent = formattedTotal;
                }
                DOM.floatingMiniCart.classList.add('visible');
                document.body.classList.add('has-mini-cart');
            } else {
                DOM.floatingMiniCart.classList.remove('visible');
                document.body.classList.remove('has-mini-cart');
            }
        }

        // 3. Renderizar items dentro del drawer
        if (cart.length === 0) {
            if (DOM.cartEmptyState) DOM.cartEmptyState.classList.add('active');
            if (DOM.cartFooter) DOM.cartFooter.style.display = 'none';
            if (DOM.cartItemsList) DOM.cartItemsList.innerHTML = '';
        } else {
            if (DOM.cartEmptyState) DOM.cartEmptyState.classList.remove('active');
            if (DOM.cartFooter) DOM.cartFooter.style.display = 'block';

            if (DOM.cartItemsList) {
                DOM.cartItemsList.innerHTML = '';
                cart.forEach(item => {
                    const itemEl = document.createElement('div');
                    itemEl.className = 'cart-item';
                    itemEl.innerHTML = `
                        <div class="cart-item-thumb">
                            <img src="${escapeHTML(item.image)}" alt="${escapeHTML(item.name)}" onerror="this.src='https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&w=150&q=80'" />
                        </div>
                        <div class="cart-item-info">
                            <h5>${escapeHTML(item.name)}</h5>
                            <div class="cart-item-price">${currencyFormatter.format(item.price * item.quantity)}</div>
                            <div class="cart-qty-ctrl">
                                <button class="btn-qty" data-action="decrease" data-id="${item.id}" aria-label="Disminuir">-</button>
                                <span class="cart-qty-num">${item.quantity}</span>
                                <button class="btn-qty" data-action="increase" data-id="${item.id}" aria-label="Aumentar">+</button>
                            </div>
                        </div>
                        <button class="btn-remove-item" data-action="remove" data-id="${item.id}" title="Eliminar" aria-label="Eliminar">
                            <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2">
                                <polyline points="3 6 5 6 21 6"></polyline>
                                <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
                            </svg>
                        </button>
                    `;
                    DOM.cartItemsList.appendChild(itemEl);
                });

                DOM.cartItemsList.querySelectorAll('[data-action]').forEach(btn => {
                    btn.addEventListener('click', () => {
                        const action = btn.getAttribute('data-action');
                        const id = parseInt(btn.getAttribute('data-id'), 10);
                        if (action === 'increase') updateItemQuantity(id, 1);
                        if (action === 'decrease') updateItemQuantity(id, -1);
                        if (action === 'remove') removeFromCart(id);
                    });
                });
            }

            if (DOM.cartSubtotal) DOM.cartSubtotal.textContent = formattedTotal;
            if (DOM.cartTotal) DOM.cartTotal.textContent = formattedTotal;
            if (DOM.checkoutSummaryTotal) DOM.checkoutSummaryTotal.textContent = formattedTotal;
        }
    }

    function triggerCartBadgeBump() {
        if (DOM.cartCount) {
            DOM.cartCount.classList.remove('bump');
            void DOM.cartCount.offsetWidth;
            DOM.cartCount.classList.add('bump');
        }
    }

    function triggerMiniCartBump() {
        if (DOM.floatingMiniCart) {
            DOM.floatingMiniCart.classList.remove('bump');
            void DOM.floatingMiniCart.offsetWidth;
            DOM.floatingMiniCart.classList.add('bump');
        }
    }

    /* ==========================================================================
       8. CONTROL DEL DRAWER & VISTAS
       ========================================================================== */
    function openCart() {
        if (!DOM.cartDrawer || !DOM.cartOverlay) return;
        
        // Cerrar menú móvil si está abierto
        closeMobileNav();

        DOM.cartDrawer.classList.add('active');
        DOM.cartOverlay.classList.add('active');
        DOM.cartDrawer.setAttribute('aria-hidden', 'false');
        document.body.classList.add('scroll-locked');
    }

    function closeCart() {
        if (!DOM.cartDrawer || !DOM.cartOverlay) return;
        DOM.cartDrawer.classList.remove('active');
        DOM.cartOverlay.classList.remove('active');
        DOM.cartDrawer.setAttribute('aria-hidden', 'true');
        document.body.classList.remove('scroll-locked');
        setTimeout(backToCartItems, 300);
    }

    function goToCheckout() {
        if (cart.length === 0) {
            showToast('Agrega productos al carrito antes de continuar');
            return;
        }
        if (DOM.cartItemsView && DOM.checkoutView) {
            DOM.cartItemsView.classList.add('hidden');
            DOM.checkoutView.classList.remove('hidden');
            DOM.checkoutView.scrollTop = 0;
        }
    }

    function backToCartItems() {
        if (DOM.cartItemsView && DOM.checkoutView) {
            DOM.checkoutView.classList.add('hidden');
            DOM.cartItemsView.classList.remove('hidden');
        }
    }

    /* ==========================================================================
       9. CHECKOUT & ANIMACIÓN DE PROCESAMIENTO (3 ETAPAS) A WHATSAPP
       ========================================================================== */
    function validateAndSubmitCheckout(e) {
        e.preventDefault();
        
        // Evitar múltiples envíos concurrentes
        if (isProcessingOrder) return;

        clearFormErrors();

        const nameInput = document.getElementById('custName');
        const phoneInput = document.getElementById('custPhone');
        const cityInput = document.getElementById('custCity');
        const addressInput = document.getElementById('custAddress');
        const deliveryInput = document.getElementById('custDelivery');
        const notesInput = document.getElementById('custNotes');

        const name = nameInput ? nameInput.value.trim() : '';
        const phone = phoneInput ? phoneInput.value.trim() : '';
        const city = cityInput ? cityInput.value.trim() : '';
        const address = addressInput ? addressInput.value.trim() : '';
        const delivery = deliveryInput ? deliveryInput.value.trim() : 'Envío Nacional Estándar';
        const notes = notesInput ? notesInput.value.trim() : '';

        let isValid = true;

        if (!name || name.length < 3) {
            showInputError('custName', 'errCustName', 'Por favor ingresa tu nombre completo.');
            isValid = false;
        }

        if (!phone || phone.length < 7) {
            showInputError('custPhone', 'errCustPhone', 'Por favor ingresa un número de teléfono válido.');
            isValid = false;
        }

        if (!city || city.length < 2) {
            showInputError('custCity', 'errCustCity', 'Por favor ingresa tu ciudad de entrega.');
            isValid = false;
        }

        if (!address || address.length < 5) {
            showInputError('custAddress', 'errCustAddress', 'Por favor ingresa la dirección de entrega.');
            isValid = false;
        }

        if (!isValid) return;

        if (cart.length === 0) {
            showToast('El carrito está vacío');
            return;
        }

        // Generar el mensaje antes de lanzar la animación
        const whatsappURL = generateWhatsAppURL({
            name,
            phone,
            city,
            address,
            delivery,
            notes
        });

        // Iniciar el flujo de animación de 3 segundos
        startOrderProcessingAnimation(whatsappURL);
    }

    function showInputError(inputId, errorElId, message) {
        const input = document.getElementById(inputId);
        const errEl = document.getElementById(errorElId);
        if (input) input.classList.add('input-error');
        if (errEl) errEl.textContent = message;
    }

    function clearFormErrors() {
        document.querySelectorAll('.input-error').forEach(i => i.classList.remove('input-error'));
        document.querySelectorAll('.form-error').forEach(t => t.textContent = '');
    }

    function generateWhatsAppURL(customerData) {
        const totalFormatted = currencyFormatter.format(calculateTotal());

        let productsListText = '';
        cart.forEach(item => {
            const subtotal = currencyFormatter.format(item.price * item.quantity);
            productsListText += `• ${item.name} x${item.quantity} — ${subtotal}\n`;
        });

        let message = `Hola NAPFIT 💗\n\n`;
        message += `Quiero realizar el siguiente pedido:\n\n`;
        message += `🛍️ PRODUCTOS:\n`;
        message += `${productsListText}\n`;
        message += `━━━━━━━━━━━━━━━━━━━━━\n`;
        message += `💰 TOTAL: ${totalFormatted}\n\n`;
        message += `📍 DATOS DE ENTREGA:\n`;
        message += `• Nombre: ${customerData.name}\n`;
        message += `• Teléfono: ${customerData.phone}\n`;
        message += `• Ciudad: ${customerData.city}\n`;
        message += `• Dirección: ${customerData.address}\n`;
        message += `• Método de entrega: ${customerData.delivery}\n`;
        
        if (customerData.notes) {
            message += `• Notas: ${customerData.notes}\n`;
        }

        message += `\n📦 Me gustaría recibir información sobre el proceso de pago y entrega.\n\n`;
        message += `¡Muchas gracias! 💗`;

        const encodedText = encodeURIComponent(message);
        return `https://wa.me/${CONFIG.WHATSAPP_NUMBER}?text=${encodedText}`;
    }

    function startOrderProcessingAnimation(whatsappURL) {
        if (!DOM.orderProcessingModal) {
            window.open(whatsappURL, '_blank');
            closeCart();
            return;
        }

        isProcessingOrder = true;
        if (DOM.btnSubmitOrder) {
            DOM.btnSubmitOrder.disabled = true;
            DOM.btnSubmitOrder.innerHTML = `<span>PREPARANDO...</span>`;
        }

        // Estado Inicial de la Animación (Etapa 1: 0 - 1.2s)
        if (DOM.processingSpinner) DOM.processingSpinner.style.opacity = '1';
        if (DOM.processingCheckBox) DOM.processingCheckBox.classList.remove('show');
        if (DOM.processingTitle) DOM.processingTitle.innerHTML = `Preparando tu pedido<span class="dot-typing">...</span>`;
        if (DOM.processingSubtitle) DOM.processingSubtitle.textContent = `Estamos organizando los detalles de tu compra.`;
        if (DOM.processingTexts) DOM.processingTexts.classList.remove('fading');

        DOM.orderProcessingModal.classList.add('active');
        DOM.orderProcessingModal.setAttribute('aria-hidden', 'false');

        // Etapa 2 (1.2s - 2.3s): "¡Casi listo!" y animación de Check
        setTimeout(() => {
            if (!isProcessingOrder) return;
            if (DOM.processingTexts) DOM.processingTexts.classList.add('fading');

            setTimeout(() => {
                if (DOM.processingTitle) DOM.processingTitle.textContent = `¡Casi listo!`;
                if (DOM.processingSubtitle) DOM.processingSubtitle.textContent = `Estamos preparando todo para enviarte a WhatsApp.`;
                
                if (DOM.processingSpinner) DOM.processingSpinner.style.opacity = '0';
                if (DOM.processingCheckBox) DOM.processingCheckBox.classList.add('show');
                
                if (DOM.processingTexts) DOM.processingTexts.classList.remove('fading');
            }, 150);
        }, 1200);

        // Etapa 3 (2.3s - 3.0s): "¡Listo! 💗"
        setTimeout(() => {
            if (!isProcessingOrder) return;
            if (DOM.processingTexts) DOM.processingTexts.classList.add('fading');

            setTimeout(() => {
                if (DOM.processingTitle) DOM.processingTitle.textContent = `¡Listo! 💗`;
                if (DOM.processingSubtitle) DOM.processingSubtitle.textContent = `Tu pedido está siendo procesado. Te llevaremos a WhatsApp para coordinar los detalles.`;
                if (DOM.processingTexts) DOM.processingTexts.classList.remove('fading');
            }, 150);
        }, 2300);

        // Finalización (~3.0s): Abrir WhatsApp y cerrar modal
        setTimeout(() => {
            window.open(whatsappURL, '_blank');

            setTimeout(() => {
                DOM.orderProcessingModal.classList.remove('active');
                DOM.orderProcessingModal.setAttribute('aria-hidden', 'true');
                closeCart();
                
                isProcessingOrder = false;
                if (DOM.btnSubmitOrder) {
                    DOM.btnSubmitOrder.disabled = false;
                    DOM.btnSubmitOrder.innerHTML = `
                        <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
                            <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91C2.13 13.66 2.59 15.36 3.45 16.86L2.05 22L7.3 20.62C8.75 21.41 10.38 21.83 12.04 21.83C17.5 21.83 21.95 17.38 21.95 11.92C21.95 6.46 17.5 2 12.04 2M12.05 3.67C16.58 3.67 20.28 7.37 20.28 11.92C20.28 16.46 16.58 20.17 12.05 20.17C10.59 20.17 9.17 19.78 7.94 19.05L7.63 18.87L4.5 19.69L5.33 16.64L5.13 16.32C4.33 15.04 3.8 13.5 3.8 11.91C3.8 7.37 7.5 3.67 12.05 3.67M9.08 6.94C8.91 6.94 8.63 7.01 8.39 7.27C8.16 7.53 7.5 8.15 7.5 9.39C7.5 10.63 8.41 11.83 8.53 12C8.66 12.16 10.31 14.7 12.83 15.79C14.93 16.7 15.36 16.52 15.82 16.48C16.29 16.43 17.33 15.86 17.55 15.24C17.76 14.62 17.76 14.09 17.7 13.98C17.63 13.87 17.47 13.8 17.22 13.68C16.97 13.55 15.74 12.95 15.51 12.87C15.28 12.78 15.12 12.74 14.95 12.99C14.79 13.23 14.32 13.8 14.18 13.96C14.04 14.12 13.9 14.14 13.65 14.02C13.41 13.89 12.62 13.63 11.68 12.8C10.95 12.15 10.46 11.35 10.32 11.1C10.18 10.86 10.3 10.72 10.42 10.6C10.53 10.49 10.67 10.31 10.79 10.17C10.91 10.03 10.95 9.92 11.03 9.76C11.12 9.59 11.07 9.45 11.01 9.33C10.95 9.21 10.49 8.08 10.3 7.61C10.11 7.16 9.93 7.22 9.79 7.21C9.65 7.21 9.48 7.21 9.32 7.21L9.08 6.94Z"/>
                        </svg>
                        <span>ENVIAR PEDIDO POR WHATSAPP</span>
                    `;
                }
                showToast('¡Pedido preparado con éxito! Abriendo WhatsApp... 💬');
            }, 300);
        }, 3000);
    }

    /* ==========================================================================
       10. NOTIFICACIONES TOAST (DISCRETAS)
       ========================================================================== */
    function showToast(message) {
        if (!DOM.toastContainer) return;

        const toast = document.createElement('div');
        toast.className = 'toast-msg';
        toast.innerHTML = `
            <span>✨</span>
            <span>${escapeHTML(message)}</span>
        `;

        DOM.toastContainer.appendChild(toast);

        setTimeout(() => {
            toast.classList.add('toast-out');
            setTimeout(() => {
                if (toast.parentNode) toast.parentNode.removeChild(toast);
            }, 250);
        }, 2800);
    }

    /* ==========================================================================
       11. FAQ ACCORDION
       ========================================================================== */
    function initFAQ() {
        DOM.faqItems.forEach(item => {
            const questionBtn = item.querySelector('.faq-question');
            if (!questionBtn) return;

            questionBtn.addEventListener('click', () => {
                const isActive = item.classList.contains('active');

                DOM.faqItems.forEach(otherItem => {
                    if (otherItem !== item) {
                        otherItem.classList.remove('active');
                        const otherBtn = otherItem.querySelector('.faq-question');
                        if (otherBtn) otherBtn.setAttribute('aria-expanded', 'false');
                    }
                });

                if (isActive) {
                    item.classList.remove('active');
                    questionBtn.setAttribute('aria-expanded', 'false');
                } else {
                    item.classList.add('active');
                    questionBtn.setAttribute('aria-expanded', 'true');
                }
            });
        });
    }

    /* ==========================================================================
       12. NAVBAR & MENÚ MÓVIL
       ========================================================================== */
    function initNavbar() {
        // Sticky Header scroll background effect
        window.addEventListener('scroll', () => {
            if (window.scrollY > 20) {
                DOM.siteHeader?.classList.add('scrolled');
            } else {
                DOM.siteHeader?.classList.remove('scrolled');
            }
        }, { passive: true });

        // Abrir Menú Móvil
        if (DOM.menuToggle && DOM.mobileNavOverlay) {
            DOM.menuToggle.addEventListener('click', (e) => {
                e.stopPropagation();
                openMobileNav();
            });
        }

        // Botón Cerrar Menú Móvil
        if (DOM.closeNavBtn && DOM.mobileNavOverlay) {
            DOM.closeNavBtn.addEventListener('click', closeMobileNav);
        }

        // Cerrar menú al hacer clic en cualquier enlace móvil
        DOM.mobileLinks.forEach(link => {
            link.addEventListener('click', closeMobileNav);
        });

        // Cerrar menú al hacer clic en el backdrop overlay
        if (DOM.mobileNavOverlay) {
            DOM.mobileNavOverlay.addEventListener('click', (e) => {
                if (e.target === DOM.mobileNavOverlay) closeMobileNav();
            });
        }
    }

    function openMobileNav() {
        if (!DOM.mobileNavOverlay || !DOM.menuToggle) return;
        
        // Cerrar carrito si está abierto
        closeCart();

        DOM.mobileNavOverlay.classList.add('open');
        DOM.menuToggle.setAttribute('aria-expanded', 'true');
        DOM.menuToggle.setAttribute('aria-label', 'Cerrar menú');
        document.body.classList.add('scroll-locked');
    }

    function closeMobileNav() {
        if (!DOM.mobileNavOverlay || !DOM.menuToggle) return;
        DOM.mobileNavOverlay.classList.remove('open');
        DOM.menuToggle.setAttribute('aria-expanded', 'false');
        DOM.menuToggle.setAttribute('aria-label', 'Abrir menú');
        document.body.classList.remove('scroll-locked');
    }

    /* ==========================================================================
       13. FILTROS DE CATEGORÍA
       ========================================================================== */
    function initProductFilters() {
        DOM.productFilterBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                DOM.productFilterBtns.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                const filter = btn.getAttribute('data-filter') || 'all';
                renderProducts(filter);
            });
        });
    }

    /* ==========================================================================
       14. ANIMACIONES DE SCROLL REVEAL
       ========================================================================== */
    function initScrollAnimations() {
        if (!('IntersectionObserver' in window)) {
            DOM.revealElements.forEach(el => el.classList.add('visible'));
            return;
        }

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                    observer.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.1,
            rootMargin: '0px 0px -30px 0px'
        });

        DOM.revealElements.forEach(el => observer.observe(el));
    }

    /* ==========================================================================
       15. UTILIDADES DE SEGURIDAD
       ========================================================================== */
    function escapeHTML(str) {
        if (typeof str !== 'string') return '';
        return str
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;')
            .replace(/'/g, '&#039;');
    }

    /* ==========================================================================
       16. INICIALIZACIÓN
       ========================================================================== */
    function init() {
        renderProducts('all');
        updateCartUI();
        initNavbar();
        initFAQ();
        initProductFilters();
        initScrollAnimations();

        // Listeners del carrito principal (navbar y drawer)
        DOM.cartTrigger?.addEventListener('click', openCart);
        DOM.closeCartBtn?.addEventListener('click', closeCart);
        DOM.cartOverlay?.addEventListener('click', closeCart);
        DOM.btnClearCart?.addEventListener('click', clearCart);
        DOM.btnExploreProducts?.addEventListener('click', () => {
            closeCart();
            const prodSection = document.getElementById('productos');
            if (prodSection) prodSection.scrollIntoView({ behavior: 'smooth' });
        });

        // Listener del Mini Carrito Flotante Contextual
        if (DOM.floatingMiniCart) {
            DOM.floatingMiniCart.addEventListener('click', openCart);
            DOM.floatingMiniCart.addEventListener('keydown', (e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    openCart();
                }
            });
        }

        // Checkout listeners
        DOM.btnGoToCheckout?.addEventListener('click', goToCheckout);
        DOM.btnBackToCart?.addEventListener('click', backToCartItems);
        DOM.checkoutForm?.addEventListener('submit', validateAndSubmitCheckout);

        // Tecla ESC para cerrar modales/drawers (si no está procesando pedido)
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') {
                if (isProcessingOrder) return;
                closeCart();
                closeMobileNav();
            }
        });
    }

    init();
});
