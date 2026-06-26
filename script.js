// Banco de dados simulado interno para blindar carregamentos externos falhos
const MENU_DATA = [
    { id: 1, slug: 'machado-burger', category: 'burgers', diet: 'all', name: 'Machado Burger', desc: 'Blend artesanal, queijo derretido, salada fresca e molho especial da casa.', ingredients: 'Blend bovino, queijo, alface, tomate, cebola e molho Machado.', price: 20.00, kcal: 690, tag: 'Clássico', img: 'assets/img/cardapio/machado-burger.jpg' },
    { id: 2, slug: 'machado-salada', category: 'burgers', diet: 'all', name: 'Machado Salada', desc: 'Hambúrguer suculento com salada crocante e maionese artesanal.', ingredients: 'Blend bovino, queijo, alface, tomate, cebola roxa e maionese da casa.', price: 26.00, kcal: 640, tag: 'Fresco', img: 'assets/img/cardapio/machado-salada.jpg' },
    { id: 3, slug: 'machado-egg', category: 'burgers', diet: 'all', name: 'Machado Egg', desc: 'O clássico Machado com ovo no ponto e queijo bem cremoso.', ingredients: 'Blend bovino, queijo, ovo, salada e molho especial.', price: 28.00, kcal: 760, tag: 'Cremoso', img: 'assets/img/cardapio/machado-egg.jpg' },
    { id: 4, slug: 'machado-chicken', category: 'burgers', diet: 'all', name: 'Machado Chicken', desc: 'Frango empanado crocante com queijo, salada e molho da casa.', ingredients: 'Frango empanado, queijo, alface, tomate e maionese artesanal.', price: 26.00, kcal: 710, tag: 'Crocante', img: 'assets/img/cardapio/machado-chicken.jpg' },
    { id: 5, slug: 'machado-cheddar', category: 'burgers', diet: 'all', name: 'Machado Cheddar', desc: 'Blend artesanal coberto com cheddar cremoso e cebola caramelizada.', ingredients: 'Blend bovino, cheddar cremoso, cebola caramelizada e pão selado.', price: 25.00, kcal: 820, tag: 'Cheddar', img: 'assets/img/cardapio/machado-cheddar.jpg' },
    { id: 6, slug: 'machado-monstro', category: 'burgers', diet: 'all', name: 'Machado Monstro', desc: 'Lanche grande, intenso e generoso para fome de verdade.', ingredients: 'Dois blends bovinos, queijo, bacon, salada, molho especial e pão brioche.', price: 36.00, kcal: 1080, tag: 'Monstro', img: 'assets/img/cardapio/machado-monstro.jpg' }
];

const GALLERY_DATA = [
    ...MENU_DATA
];

const REVIEWS_DATA = [];

const WHATSAPP_NUMBER = "5511915101038";
const FALLBACK_IMG = 'assets/img/cardapio/imagem-indisponivel.jpg';
const COMBO_ADDON = { name: 'Combo Completo (+R$18)', desc: 'Batata frita + refrigerante', price: 18.00, kcal: 520, qty: 1 };

const HUNGER_COMBOS = {
    leve: [
        MENU_DATA[0],
        { name: 'Batata Pequena', desc: 'Porção individual sequinha e crocante.', price: 9.90, kcal: 220, img: FALLBACK_IMG },
        { name: 'Refrigerante Lata', desc: 'Bebida gelada para acompanhar.', price: 6.90, kcal: 140, img: FALLBACK_IMG }
    ],
    media: [
        MENU_DATA[4],
        { name: 'Batata Média', desc: 'Porção média temperada na medida.', price: 14.90, kcal: 360, img: FALLBACK_IMG },
        { name: 'Refrigerante 600ml', desc: 'Bebida 600ml para fechar o combo.', price: 9.90, kcal: 250, img: FALLBACK_IMG }
    ],
    monstra: [
        MENU_DATA[5],
        { name: 'Batata Suprema', desc: 'Batata com cheddar cremoso e bacon crocante.', price: 22.90, kcal: 540, img: FALLBACK_IMG },
        { name: 'Milk Shake', desc: 'Milk shake cremoso para sobremesa.', price: 19.90, kcal: 620, img: FALLBACK_IMG }
    ]
};

const RANKING_DATA = [
    { place: '1º Lugar', name: 'Machado Monstro', orders: 286, rating: 4.9, badge: 'Campeão da semana', img: MENU_DATA[5].img },
    { place: '2º Lugar', name: 'Machado Cheddar', orders: 241, rating: 4.8, badge: 'Mais desejado', img: MENU_DATA[4].img },
    { place: '3º Lugar', name: 'Machado Burger', orders: 177, rating: 4.7, badge: 'Clássico da casa', img: MENU_DATA[0].img }
];

const VISUAL_BUILDER_OPTIONS = [
    { id: 'bun', label: 'Pão brioche', layer: 'Pão Superior', css: 'layer-bun-top', price: 6, weight: 70, kcal: 210, checked: true },
    { id: 'cheese', label: 'Queijo', layer: 'Queijo', css: 'layer-cheese', price: 4, weight: 30, kcal: 110, checked: true },
    { id: 'meat', label: 'Carne Angus', layer: 'Carne', css: 'layer-meat', price: 18, weight: 180, kcal: 380, checked: true },
    { id: 'bacon', label: 'Bacon', layer: 'Bacon', css: 'layer-bacon', price: 6, weight: 35, kcal: 140, checked: false },
    { id: 'sauce', label: 'Molho da casa', layer: 'Molho', css: 'layer-sauce', price: 3, weight: 25, kcal: 80, checked: true },
    { id: 'salad', label: 'Salada fresca', layer: 'Salada', css: 'layer-salad', price: 2, weight: 40, kcal: 20, checked: false },
    { id: 'bottom', label: 'Pão inferior', layer: 'Pão Inferior', css: 'layer-bun-bottom', price: 0, weight: 60, kcal: 160, checked: true }
];

const ASSISTANT_ANSWERS = [
    { question: 'Qual hambúrguer é mais vendido?', answer: 'O mais vendido da semana é o Smash Supremo Duplo: duplo blend prensado, queijo prato e picles artesanal.' },
    { question: 'Qual combo vale mais a pena?', answer: 'Para custo-benefício, eu iria no combo Média do simulador de fome: burger, batata e refrigerante 600ml.' },
    { question: 'Vocês possuem opções vegetarianas?', answer: 'Sim. Temos Batatas Rústicas e o Futuro Machado Plant, feito com hambúrguer de plantas premium.' },
    { question: 'Qual o mais apimentado?', answer: 'Hoje o perfil mais intenso é o Machado Alquimia Triplo. Dá para pedir molho extra pelo WhatsApp.' },
    { question: 'Como funciona a entrega?', answer: 'Você escolhe o lanche, abre o WhatsApp com a mensagem pronta e a equipe confirma endereço, taxa e prazo.' }
];

const UPSELL_FLOW = [
    { name: 'Batatas Rústicas', price: 7.90, text: 'Só mais R$ 7,90 para adicionar batata ao pedido.' },
    { name: 'Refrigerante Lata', price: 4.90, text: 'Só mais R$ 4,90 para adicionar refrigerante.' },
    { name: 'Milk Shake', price: 14.90, text: 'Complete sua experiência com milk shake.' }
];

let audioCtx = null;
let asmrEnabled = false;
let activeHunger = 'leve';
let pendingOrderItems = [];
let upsellStep = 0;
let allReviews = [];
let activeReviewFilter = "all";
let visibleReviewsLimit = 6;
let selectedReviewPhoto = "";
let editingReviewId = null;

// CORREÇÃO CRÍTICA DE CARREGAMENTO SEGURO
window.addEventListener("load", () => {
    const loader = document.getElementById("loading-screen");
    if (loader) {
        loader.classList.add("hidden");
    }
    triggerStatsAnimation();
});

// Fallback de segurança caso o evento 'load' demore devido a servidores externos de imagens
setTimeout(() => {
    const loader = document.getElementById("loading-screen");
    if (loader && !loader.classList.contains("hidden")) {
        loader.classList.add("hidden");
    }
}, 2500);

document.addEventListener("DOMContentLoaded", () => {
    setupAsmrControls();
    renderMenuStore(MENU_DATA);
    renderAutomaticMenuGallery(MENU_DATA);
    syncCardapioImagesFromBackend();
    renderGalleryGrid(GALLERY_DATA);
    loadPublicReviews();
    setupBurgerBuilderEngine();
    setupIngredientMap();
    setupHungerSimulator();
    setupRanking();
    setupDeliverySimulator();
    setupLastOrder();
    setupDigitalQr();
    setupVisualBurgerBuilder();
    setupReviewLeadCapture();
    setupAssistant();
    setupScrollReveal();
    setupGlobalEvents();
});

function showToast(message) {
    const container = document.getElementById("toast-container");
    if (!container) return;
    const toast = document.createElement("div");
    toast.className = "toast-alert";
    toast.innerText = message;
    container.appendChild(toast);
    setTimeout(() => toast.remove(), 3000);
}

function setupAsmrControls() {
    const toggleBtn = document.getElementById("asmr-toggle");
    if (!toggleBtn) return;

    toggleBtn.addEventListener("click", () => {
        asmrEnabled = !asmrEnabled;
        const icon = toggleBtn.querySelector("i");
        if (asmrEnabled) {
            if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
            if (icon) icon.className = "fa-solid fa-volume-high text-primary";
            showToast("Sons ASMR Ativados!");
        } else {
            if (icon) icon.className = "fa-solid fa-volume-xmark";
            showToast("Sons ASMR desativados.");
        }
    });

    document.body.addEventListener("mouseenter", (e) => {
        if (e.target.classList.contains("play-asmr-btn") && asmrEnabled) {
            playSyntheticSound();
        }
    }, true);
}

function playSyntheticSound() {
    try {
        if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
        const bufferSize = audioCtx.sampleRate * 0.5;
        const buffer = audioCtx.createBuffer(1, bufferSize, audioCtx.sampleRate);
        const data = buffer.getChannelData(0);
        for (let i = 0; i < bufferSize; i++) { data[i] = Math.random() * 2 - 1; }
        const noise = audioCtx.createBufferSource();
        noise.buffer = buffer;
        const filter = audioCtx.createBiquadFilter();
        filter.type = 'highpass';
        filter.frequency.setValueAtTime(4000, audioCtx.currentTime);
        const gain = audioCtx.createGain();
        gain.gain.setValueAtTime(0.04, audioCtx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.4);
        noise.connect(filter); filter.connect(gain); gain.connect(audioCtx.destination);
        noise.start();
    } catch(e) {}
}

function renderMenuStore(products) {
    const grid = document.getElementById("menu-grid");
    if (!grid) return;
    
    grid.innerHTML = products.map(prod => `
        <article class="product-card">
            <div class="product-img-box">
                <span class="tag-badge">${prod.tag}</span>
                <img src="${prod.img}" alt="${prod.name}" loading="lazy" onerror="this.onerror=null;this.src='${FALLBACK_IMG}'">
            </div>
            <div class="product-info">
                <h3>${prod.name}</h3>
                <p class="product-desc">${prod.desc}</p>
                <label class="combo-addon-option">
                    <input type="checkbox" data-combo-for="${prod.id}">
                    <span>
                        <strong>Adicionar combo por R$18</strong>
                        <small>Batata frita + refrigerante</small>
                    </span>
                </label>
                <div class="combo-order-summary" data-combo-summary="${prod.id}">
                    <span>Resumo do pedido</span>
                    <strong>${prod.name} · ${formatCurrency(prod.price)}</strong>
                </div>
                <div class="product-meta-row">
                    <span class="product-price">${formatCurrency(prod.price)}</span>
                    <button class="btn btn-primary btn-sm add-cart-trigger" data-id="${prod.id}">
                        <i class="fa-brands fa-whatsapp"></i> Pedir
                    </button>
                </div>
            </div>
        </article>
    `).join('');
}

function renderAutomaticMenuGallery(products = MENU_DATA) {
    const grid = document.getElementById("auto-gallery-grid");
    if (!grid) return;

    grid.innerHTML = products.map(prod => `
        <article class="auto-gallery-card">
            <img src="${prod.img}" alt="${prod.name}" loading="lazy" onerror="this.onerror=null;this.src='${FALLBACK_IMG}'">
            <div class="auto-gallery-info">
                <span>${prod.tag}</span>
                <h3>${prod.name}</h3>
                <p>${prod.ingredients || prod.desc}</p>
                <div class="auto-gallery-row">
                    <strong>${formatCurrency(prod.price)}</strong>
                    <button class="btn btn-primary btn-sm add-cart-trigger" data-id="${prod.id}">
                        <i class="fa-brands fa-whatsapp"></i> Pedir no WhatsApp
                    </button>
                </div>
            </div>
        </article>
    `).join('');
}

async function syncCardapioImagesFromBackend() {
    try {
        const response = await fetch("/api/cardapio/images", { cache: "no-store" });
        if (!response.ok) return;
        const products = await response.json();
        products.forEach(remote => {
            const local = MENU_DATA.find(item => item.slug === remote.slug);
            if (local) {
                local.img = remote.image;
                local.ingredients = remote.ingredients || local.ingredients;
                local.price = Number(remote.price) || local.price;
            }
        });
        renderMenuStore(MENU_DATA);
        renderAutomaticMenuGallery(MENU_DATA);
    } catch (error) {
        // Mantém o cardápio estático quando o site é aberto sem servidor.
    }
}

function formatCurrency(value) {
    return `R$ ${Number(value).toFixed(2).replace('.', ',')}`;
}

function normalizeOrderItems(items) {
    return items.map(item => ({
        name: item.name,
        desc: item.desc || '',
        price: Number(item.price) || 0,
        kcal: Number(item.kcal) || 0,
        qty: item.qty || 1
    }));
}

function getOrderTotal(items) {
    return items.reduce((sum, item) => sum + (Number(item.price) * (item.qty || 1)), 0);
}

function saveLastOrder(items) {
    const normalized = normalizeOrderItems(items);
    const payload = {
        items: normalized,
        total: getOrderTotal(normalized),
        savedAt: new Date().toISOString()
    };
    localStorage.setItem('machado-last-order', JSON.stringify(payload));
    localStorage.setItem('machado-cart', JSON.stringify(payload));
    renderLastOrder();
}

function openWhatsAppCombo(items, intro = 'Olá, quero fazer este pedido na Machado Burger.') {
    const normalized = normalizeOrderItems(items);
    pendingOrderItems = normalized;
    saveLastOrder(normalized);
    openCheckoutModal(normalized, intro);
}

function buildWhatsAppUrl(items, intro, whatsappCode) {
    const normalized = normalizeOrderItems(items);
    const lines = normalized.map(item => `- ${item.qty || 1}x ${item.name} (${formatCurrency(item.price)})`);
    const codeLine = whatsappCode ? `\n\nCódigo de confirmação: ${whatsappCode}` : '';
    const message = `${intro}\n\n${lines.join('\n')}\n\nTotal: ${formatCurrency(getOrderTotal(normalized))}${codeLine}\n\nPode confirmar meu pedido?`;
    return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

async function trackOrderBackend(items) {
    try {
        await fetch("/api/orders", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ items, total: getOrderTotal(items), channel: "whatsapp" })
        });
    } catch (error) {
        // O pedido continua funcionando normalmente mesmo sem backend.
    }
}

// ===============================
// Checkout (grava o pedido no PostgreSQL via /api/orders/whatsapp-init)
// ===============================
let checkoutPendingItems = [];
let checkoutPendingIntro = '';

function getCheckoutModalEls() {
    return {
        modal: document.getElementById('checkout-modal'),
        form: document.getElementById('checkout-form'),
        summary: document.getElementById('checkout-summary'),
        errorBox: document.getElementById('checkout-error'),
        submitBtn: document.getElementById('checkout-submit-btn'),
        paymentOptions: document.getElementById('checkout-payment-options'),
        paymentInput: document.getElementById('checkout-payment-method'),
        changeWrap: document.getElementById('checkout-change-wrap'),
        changeInput: document.getElementById('checkout-change-amount'),
        codeDisplay: document.getElementById('checkout-code-display'),
        openWhatsAppBtn: document.getElementById('checkout-open-whatsapp-btn')
    };
}

function setCheckoutStep(step) {
    const { modal } = getCheckoutModalEls();
    if (!modal) return;
    modal.querySelectorAll('.review-modal-step').forEach(el => {
        el.classList.toggle('hidden', el.dataset.step !== step);
    });
}

function openCheckoutModal(items, intro) {
    const els = getCheckoutModalEls();
    if (!els.modal) {
        // Modal não disponível por algum motivo: mantém o comportamento antigo como fallback.
        trackOrderBackend(items);
        window.open(buildWhatsAppUrl(items, intro), "_blank", "noopener");
        return;
    }

    checkoutPendingItems = items;
    checkoutPendingIntro = intro;

    const total = getOrderTotal(items);
    const lines = items.map(item => `
        <div class="checkout-summary-line">
            <span>${item.qty || 1}x ${item.name}</span>
            <strong>${formatCurrency(Number(item.price) * (item.qty || 1))}</strong>
        </div>
    `).join('');
    els.summary.innerHTML = `
        <div class="checkout-summary-items">${lines}</div>
        <div class="checkout-summary-row"><span>Subtotal</span><strong>${formatCurrency(total)}</strong></div>
        <div class="checkout-summary-total"><span>Total</span><strong>${formatCurrency(total)}</strong></div>
    `;

    els.form.reset();
    els.errorBox.textContent = '';
    els.paymentInput.value = '';
    els.changeWrap.classList.add('hidden');
    els.paymentOptions.querySelectorAll('.diet-btn').forEach(btn => btn.classList.remove('active'));

    setCheckoutStep('form');
    els.modal.classList.remove('hidden');
    els.modal.setAttribute('aria-hidden', 'false');
}

function closeCheckoutModal() {
    const { modal } = getCheckoutModalEls();
    if (!modal) return;
    modal.classList.add('hidden');
    modal.setAttribute('aria-hidden', 'true');
}

async function submitCheckout(event) {
    event.preventDefault();
    const els = getCheckoutModalEls();
    els.errorBox.textContent = '';

    const paymentMethod = els.paymentInput.value;
    if (!paymentMethod) {
        els.errorBox.textContent = 'Selecione uma forma de pagamento.';
        return;
    }

    const payload = {
        customerName: document.getElementById('checkout-name').value.trim(),
        customerPhone: document.getElementById('checkout-phone').value.trim(),
        customerEmail: document.getElementById('checkout-email').value.trim(),
        addressStreet: document.getElementById('checkout-street').value.trim(),
        addressNumber: document.getElementById('checkout-number').value.trim(),
        addressNeighborhood: document.getElementById('checkout-neighborhood').value.trim(),
        addressComplement: document.getElementById('checkout-complement').value.trim() || null,
        addressCity: document.getElementById('checkout-city').value.trim(),
        paymentMethod,
        changeAmount: paymentMethod === 'CASH' ? Number(els.changeInput.value) || 0 : undefined,
        items: checkoutPendingItems.map(item => ({ name: item.name, price: item.price, qty: item.qty || 1 })),
        itemsSubtotal: getOrderTotal(checkoutPendingItems)
    };

    els.submitBtn.disabled = true;

    try {
        const res = await fetch('/api/orders/whatsapp-init', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload)
        });
        const data = await res.json().catch(() => ({}));

        if (!res.ok) {
            els.errorBox.textContent = data.error || 'Não foi possível registrar o pedido.';
            els.submitBtn.disabled = false;
            return;
        }

        els.codeDisplay.textContent = data.whatsappCode;
        els.openWhatsAppBtn.onclick = () => {
            window.open(buildWhatsAppUrl(checkoutPendingItems, checkoutPendingIntro, data.whatsappCode), "_blank", "noopener");
            closeCheckoutModal();
        };
        setCheckoutStep('code');
    } catch (err) {
        // Backend indisponível: mantém o site funcionando do jeito antigo (sem código de confirmação).
        trackOrderBackend(checkoutPendingItems);
        window.open(buildWhatsAppUrl(checkoutPendingItems, checkoutPendingIntro), "_blank", "noopener");
        closeCheckoutModal();
    } finally {
        els.submitBtn.disabled = false;
    }
}

function setupCheckoutModal() {
    const els = getCheckoutModalEls();
    if (!els.modal) return;

    els.form.addEventListener('submit', submitCheckout);

    els.paymentOptions.addEventListener('click', (e) => {
        const btn = e.target.closest('.diet-btn');
        if (!btn) return;
        els.paymentOptions.querySelectorAll('.diet-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        els.paymentInput.value = btn.dataset.payment;
        els.changeWrap.classList.toggle('hidden', btn.dataset.payment !== 'CASH');
    });

    els.modal.addEventListener('click', (e) => {
        if (e.target.closest('[data-close-checkout-modal]')) closeCheckoutModal();
    });
}

document.addEventListener('DOMContentLoaded', setupCheckoutModal);

function openWhatsAppOrder(product) {
    const message = `Olá, quero pedir o ${product.name}.\n\n${product.desc}\nValor: R$ ${product.price.toFixed(2)}\n\nPode confirmar meu pedido?`;
    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
    window.open(url, "_blank", "noopener");
}

function openWhatsAppOrder(product, includeCombo = false) {
    const items = includeCombo ? [product, COMBO_ADDON] : [product];
    openWhatsAppCombo(items, `Olá, quero pedir o ${product.name}.`);
}

function setupBurgerBuilderEngine() {
    const form = document.getElementById("burger-builder-form");
    if (!form) return;

    function recalculate() {
        let price = 22.00;
        let kcal = 500;
        const stack = document.getElementById("burger-visual-stack");
        
        const dynamicLayers = stack.querySelectorAll(".layer-meat-render, .layer-cheddar-render, .layer-bacon-render, .layer-onion-render");
        dynamicLayers.forEach(l => l.remove());

        const bread = form.querySelector('input[name="build_bread"]:checked');
        const meat = form.querySelector('input[name="build_meat"]:checked');
        const addons = form.querySelectorAll('input[name="build_addons"]:checked');

        if (bread) { price += parseFloat(bread.dataset.price); kcal += parseInt(bread.dataset.cal); }
        if (meat) { 
            price += parseFloat(meat.dataset.price); kcal += parseInt(meat.dataset.cal);
            const mLayer = document.createElement("div"); mLayer.className = "layer-render layer-meat-render active";
            stack.insertBefore(mLayer, stack.querySelector(".layer-bottom-bun"));
        }

        addons.forEach(add => {
            price += parseFloat(add.dataset.price); kcal += parseInt(add.dataset.cal);
            const layer = document.createElement("div"); layer.className = `layer-render layer-${add.value}-render active`;
            stack.insertBefore(layer, stack.querySelector(".layer-top-bun"));
        });

        document.getElementById("builder-price-display").innerText = price.toFixed(2);
        document.getElementById("builder-cal-display").innerText = kcal;
    }

    form.addEventListener("change", recalculate);
    recalculate();

    const addBtn = document.getElementById("btn-add-custom-burger");
    if (addBtn) {
        addBtn.addEventListener("click", () => showToast("Hambúrguer customizado adicionado ao pedido!"));
    }
}

function setupGlobalEvents() {
    const search = document.getElementById("menu-search");
    if (search) {
        search.addEventListener("input", () => {
            const query = search.value.toLowerCase();
            const filtered = MENU_DATA.filter(item => item.name.toLowerCase().includes(query) || item.desc.toLowerCase().includes(query));
            renderMenuStore(filtered);
        });
    }

    const catButtons = document.querySelectorAll(".tab-btn");
    catButtons.forEach(btn => {
        btn.addEventListener("click", () => {
            catButtons.forEach(b => b.classList.remove("active"));
            btn.classList.add("active");
            const cat = btn.dataset.category;
            const filtered = cat === "all" ? MENU_DATA : MENU_DATA.filter(i => i.category === cat);
            renderMenuStore(filtered);
        });
    });

    const dietButtons = document.querySelectorAll(".diet-btn");
    dietButtons.forEach(btn => {
        btn.addEventListener("click", () => {
            dietButtons.forEach(b => b.classList.remove("active"));
            btn.classList.add("active");
            const diet = btn.dataset.diet;
            const filtered = diet === "all" ? MENU_DATA : MENU_DATA.filter(i => i.diet === diet);
            renderMenuStore(filtered);
        });
    });

    const backToTop = document.getElementById("back-to-top");
    window.addEventListener("scroll", () => {
        if (!backToTop) return;
        if (window.scrollY > 400) { backToTop.classList.add("visible"); } 
        else { backToTop.classList.remove("visible"); }
    });
    if (backToTop) {
        backToTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
    }

    document.body.addEventListener("click", (e) => {
        const orderBtn = e.target.closest(".add-cart-trigger");
        if (orderBtn) {
            const product = MENU_DATA.find(item => String(item.id) === orderBtn.dataset.id);
            if (product) {
                const card = orderBtn.closest(".product-card");
                const includeCombo = Boolean(card && card.querySelector(`[data-combo-for="${product.id}"]`)?.checked);
                openWhatsAppOrder(product, includeCombo);
                showToast(`Abrindo WhatsApp para pedir ${product.name}${includeCombo ? ' com combo completo' : ''}.`);
            }
        }
    });

    document.body.addEventListener("change", (e) => {
        const comboInput = e.target.closest("[data-combo-for]");
        if (!comboInput) return;
        const product = MENU_DATA.find(item => String(item.id) === comboInput.dataset.comboFor);
        const summary = document.querySelector(`[data-combo-summary="${comboInput.dataset.comboFor}"]`);
        if (!product || !summary) return;
        const total = product.price + (comboInput.checked ? COMBO_ADDON.price : 0);
        summary.innerHTML = `
            <span>Resumo do pedido</span>
            <strong>${product.name}${comboInput.checked ? ' + Combo Completo' : ''} · ${formatCurrency(total)}</strong>
        `;
    });
}

function setupIngredientMap() {
    const pins = document.querySelectorAll(".map-pin-trigger");
    const info = document.getElementById("map-info-box");
    pins.forEach(pin => {
        pin.addEventListener("click", () => {
            if (info) {
                info.innerHTML = `<h3>${pin.dataset.title}</h3><p>${pin.dataset.desc}</p>`;
            }
        });
    });
}

function renderGalleryGrid(items) {
    const container = document.getElementById("gallery-grid");
    if (!container) return;
    container.innerHTML = items.map(i => `<div class="gallery-item-box"><img src="${i.img}" alt="Galeria" loading="lazy" onerror="this.onerror=null;this.src='${FALLBACK_IMG}'"></div>`).join('');
    
    const lightbox = document.getElementById("lightbox-overlay");
    const targetImg = document.getElementById("lightbox-target-img");
    document.querySelectorAll(".gallery-item-box").forEach(box => {
        box.addEventListener("click", () => {
            if (lightbox && targetImg) {
                targetImg.src = box.querySelector("img").src;
                lightbox.classList.remove("hidden");
            }
        });
    });
    const close = document.querySelector(".lightbox-close");
    if (close && lightbox) { close.addEventListener("click", () => lightbox.classList.add("hidden")); }
}

function getReviewOwnerId() {
    let ownerId = localStorage.getItem("machado-review-owner");
    if (!ownerId) {
        ownerId = `owner-${Date.now()}-${Math.random().toString(16).slice(2)}`;
        localStorage.setItem("machado-review-owner", ownerId);
    }
    return ownerId;
}

function normalizeReview(review, index = 0) {
    return {
        id: review.id || `review-${Date.now()}-${index}`,
        name: review.name || "Cliente Machado",
        email: review.email || "",
        phone: review.phone || "",
        score: Math.max(1, Math.min(5, Number(review.score) || 5)),
        comment: review.comment || "",
        img: review.img || "",
        createdAt: review.createdAt || new Date().toISOString(),
        status: review.status || "approved",
        featured: Boolean(review.featured),
        ownerId: review.ownerId || ""
    };
}

function getVisibleReviews() {
    return allReviews
        .filter(review => (review.status || "approved") === "approved")
        .filter(review => activeReviewFilter === "all" || review.score === Number(activeReviewFilter))
        .sort((a, b) => Number(b.featured) - Number(a.featured) || new Date(b.createdAt) - new Date(a.createdAt));
}

function getStarText(score) {
    return `${"★".repeat(score)}${"☆".repeat(5 - score)}`;
}

function renderReviewSkeleton() {
    const container = document.getElementById("reviews-container");
    if (!container) return;
    container.innerHTML = Array.from({ length: 3 }).map(() => `
        <article class="review-item-card review-skeleton">
            <div></div><div></div><div></div>
        </article>
    `).join("");
}

function renderReviewsStats(items) {
    const summary = document.getElementById("reviews-summary");
    if (!summary) return;
    const approved = items.filter(review => (review.status || "approved") === "approved");
    const total = Math.max(approved.length, 372);
    const avg = approved.length ? approved.reduce((sum, review) => sum + review.score, 0) / approved.length : 4.9;
    const distribution = [5, 4, 3, 2, 1].map(score => {
        const real = approved.length ? Math.round((approved.filter(review => review.score === score).length / approved.length) * 100) : ({ 5: 82, 4: 12, 3: 4, 2: 1, 1: 1 }[score]);
        return { score, percent: real };
    });
    summary.innerHTML = `
        <div class="reviews-average-card">
            <span>Avaliacao media</span>
            <strong><i class="fa-solid fa-star"></i> ${avg.toFixed(1)}</strong>
            <small>Baseado em ${total} avaliacoes</small>
        </div>
        <div class="reviews-bars">
            ${distribution.map(row => `
                <div class="reviews-bar-row">
                    <span>${getStarText(row.score)}</span>
                    <div><i style="width:${row.percent}%"></i></div>
                    <strong>${row.percent}%</strong>
                </div>
            `).join("")}
        </div>
    `;
}

function renderReviewFilters() {
    const bar = document.getElementById("reviews-filter-bar");
    if (!bar) return;
    const filters = [
        { value: "all", label: "Todos" },
        { value: "5", label: "★★★★★" },
        { value: "4", label: "★★★★☆" },
        { value: "3", label: "★★★☆☆" },
        { value: "2", label: "★★☆☆☆" },
        { value: "1", label: "★☆☆☆☆" }
    ];
    bar.innerHTML = filters.map(filter => `
        <button type="button" class="${activeReviewFilter === filter.value ? "active" : ""}" data-review-filter="${filter.value}">${filter.label}</button>
    `).join("");
}

function renderReviewsWall(items = allReviews) {
    const container = document.getElementById("reviews-container");
    if (!container) return;
    renderReviewsStats(items);
    renderReviewFilters();
    const pagination = document.getElementById("reviews-pagination");
    const ownerId = getReviewOwnerId();
    const visible = getVisibleReviews();
    if (!visible.length) {
        container.innerHTML = `<div class="reviews-empty"><strong>Nenhuma avaliação publicada ainda.</strong><span>Quando os clientes avaliarem a Machado Burger, os comentários aparecerão aqui de forma organizada.</span></div>`;
        if (pagination) pagination.innerHTML = "";
        return;
    }
    const visibleSlice = visible.slice(0, visibleReviewsLimit);
    container.innerHTML = visibleSlice.map(r => `
        <article class="review-item-card">
            <div class="review-card-header">
                <div class="review-avatar">${String(r.name).trim().charAt(0).toUpperCase() || "M"}</div>
                <div>
                    <h4>${r.name}</h4>
                    <span>${new Date(r.createdAt).toLocaleDateString("pt-BR")} ${r.featured ? "· Destaque" : ""}</span>
                </div>
                <strong>${getStarText(r.score)}</strong>
            </div>
            <p>"${r.comment}"</p>
            ${r.img ? `<img src="${r.img}" class="review-img-attach" alt="Foto enviada por ${r.name}" loading="lazy" onerror="this.remove()">` : ""}
            ${r.ownerId === ownerId ? `
                <div class="review-own-actions">
                    <button type="button" data-review-edit="${r.id}"><i class="fa-solid fa-pen"></i> Editar avaliacao</button>
                    <button type="button" data-review-delete="${r.id}"><i class="fa-solid fa-trash"></i> Excluir avaliacao</button>
                </div>
            ` : ""}
        </article>
    `).join('');
    if (pagination) {
        pagination.innerHTML = visible.length > visibleReviewsLimit
            ? `<button type="button" class="btn btn-secondary" id="btn-load-more-reviews">Ver mais avaliações (${visible.length - visibleReviewsLimit})</button>`
            : visible.length > 6
                ? `<button type="button" class="btn btn-secondary" id="btn-collapse-reviews">Mostrar menos</button>`
                : "";
    }
}

async function loadPublicReviews() {
    renderReviewSkeleton();
    const localReviews = JSON.parse(localStorage.getItem("machado-reviews") || "[]").map(normalizeReview);
    try {
        const response = await fetch("/api/reviews", { cache: "no-store" });
        const remoteReviews = response.ok ? await response.json() : [];
        allReviews = remoteReviews.map(normalizeReview).concat(localReviews, REVIEWS_DATA.map(normalizeReview));
    } catch (error) {
        allReviews = localReviews.concat(REVIEWS_DATA.map(normalizeReview));
    }
    renderReviewsWall(allReviews);
}

function updateReviewStars(score) {
    const scoreInput = document.getElementById("review-score");
    const starInput = document.getElementById("review-star-input");
    if (scoreInput) scoreInput.value = score;
    if (!starInput) return;
    starInput.querySelectorAll("button").forEach(button => {
        button.classList.toggle("active", Number(button.dataset.score) <= score);
    });
}

function resetReviewModal() {
    const form = document.getElementById("review-submit-form");
    if (form) form.reset();
    selectedReviewPhoto = "";
    editingReviewId = null;
    updateReviewStars(5);
    updateReviewPhotoPreview();
    updateReviewSummary();
    const formStep = document.querySelector('[data-step="form"]');
    const thanksStep = document.querySelector('[data-step="thanks"]');
    if (formStep) formStep.classList.remove("hidden");
    if (thanksStep) thanksStep.classList.add("hidden");
}

function openReviewModal(review = null) {
    const modal = document.getElementById("review-modal");
    if (!modal) return;
    resetReviewModal();
    if (review) {
        editingReviewId = review.id;
        document.getElementById("review-name").value = review.name || "";
        document.getElementById("review-email").value = review.email || "";
        document.getElementById("review-phone").value = review.phone || "";
        document.getElementById("review-comment").value = review.comment || "";
        selectedReviewPhoto = review.img || "";
        updateReviewStars(review.score || 5);
        updateReviewPhotoPreview();
        updateReviewSummary();
    }
    modal.classList.remove("hidden");
    modal.setAttribute("aria-hidden", "false");
    document.body.classList.add("modal-open");
    setTimeout(() => document.getElementById("review-name")?.focus(), 80);
}

function closeReviewModal() {
    const modal = document.getElementById("review-modal");
    if (!modal) return;
    modal.classList.add("hidden");
    modal.setAttribute("aria-hidden", "true");
    document.body.classList.remove("modal-open");
}

function updateReviewPhotoPreview() {
    const preview = document.getElementById("review-photo-preview");
    if (!preview) return;
    if (!selectedReviewPhoto) {
        preview.classList.add("hidden");
        preview.innerHTML = "";
        return;
    }
    preview.classList.remove("hidden");
    preview.innerHTML = `
        <img src="${selectedReviewPhoto}" alt="Pre-visualizacao da foto">
        <div>
            <strong>Foto adicionada</strong>
            <button type="button" id="btn-change-review-photo">Trocar foto</button>
            <button type="button" id="btn-remove-review-photo">Remover foto</button>
        </div>
    `;
}

function updateReviewSummary() {
    const summary = document.getElementById("review-submit-summary");
    const comment = document.getElementById("review-comment");
    const counter = document.getElementById("review-char-counter");
    const score = Number(document.getElementById("review-score")?.value || 5);
    const text = comment ? comment.value.trim() : "";
    if (counter && comment) counter.innerText = `${comment.value.length}/420 caracteres`;
    if (!summary) return;
    summary.classList.toggle("hidden", !text && !selectedReviewPhoto);
    summary.innerHTML = `
        <strong>Resumo antes de enviar</strong>
        <span>${getStarText(score)} Nota ${score}</span>
        <span><i class="fa-regular fa-comment"></i> ${text || "Sem comentario ainda"}</span>
        <span><i class="fa-regular fa-image"></i> ${selectedReviewPhoto ? "Foto adicionada" : "Sem foto"}</span>
    `;
}

function setupReviewLeadCapture() {
    const openBtn = document.getElementById("btn-open-review-login");
    const reviewForm = document.getElementById("review-submit-form");
    const photoInput = document.getElementById("review-photo");
    const photoButton = document.getElementById("btn-review-photo");
    const comment = document.getElementById("review-comment");
    const starInput = document.getElementById("review-star-input");
    if (!openBtn || !reviewForm) return;

    if (starInput) {
        starInput.innerHTML = [1, 2, 3, 4, 5].map(score => `<button type="button" data-score="${score}" aria-label="${score} estrelas">★</button>`).join("");
        starInput.addEventListener("click", event => {
            const btn = event.target.closest("button[data-score]");
            if (!btn) return;
            updateReviewStars(Number(btn.dataset.score));
            updateReviewSummary();
        });
    }
    updateReviewStars(5);

    openBtn.addEventListener("click", () => openReviewModal());
    document.querySelectorAll("[data-close-review-modal]").forEach(item => item.addEventListener("click", closeReviewModal));
    document.addEventListener("keydown", event => {
        if (event.key === "Escape") closeReviewModal();
    });

    if (photoButton && photoInput) {
        photoButton.addEventListener("click", () => photoInput.click());
        photoInput.addEventListener("change", () => {
            const file = photoInput.files && photoInput.files[0];
            if (!file) return;
            const reader = new FileReader();
            reader.onload = () => {
                selectedReviewPhoto = reader.result;
                updateReviewPhotoPreview();
                updateReviewSummary();
            };
            reader.readAsDataURL(file);
        });
    }
    if (comment) comment.addEventListener("input", updateReviewSummary);

    document.body.addEventListener("click", event => {
        const filter = event.target.closest("[data-review-filter]");
        if (filter) {
            activeReviewFilter = filter.dataset.reviewFilter;
            visibleReviewsLimit = 6;
            renderReviewsWall(allReviews);
        }
        if (event.target.closest("#btn-load-more-reviews")) {
            visibleReviewsLimit += 6;
            renderReviewsWall(allReviews);
        }
        if (event.target.closest("#btn-collapse-reviews")) {
            visibleReviewsLimit = 6;
            renderReviewsWall(allReviews);
            document.getElementById("reviews")?.scrollIntoView({ behavior: "smooth", block: "start" });
        }
        const edit = event.target.closest("[data-review-edit]");
        if (edit) {
            const review = allReviews.find(item => item.id === edit.dataset.reviewEdit);
            if (review) openReviewModal(review);
        }
        const remove = event.target.closest("[data-review-delete]");
        if (remove) {
            const localReviews = JSON.parse(localStorage.getItem("machado-reviews") || "[]");
            const updated = localReviews.filter(item => item.id !== remove.dataset.reviewDelete);
            localStorage.setItem("machado-reviews", JSON.stringify(updated));
            allReviews = allReviews.filter(item => item.id !== remove.dataset.reviewDelete);
            renderReviewsWall(allReviews);
            showToast("Avaliacao excluida.");
        }
        if (event.target.closest("#btn-change-review-photo")) photoInput?.click();
        if (event.target.closest("#btn-remove-review-photo")) {
            selectedReviewPhoto = "";
            if (photoInput) photoInput.value = "";
            updateReviewPhotoPreview();
            updateReviewSummary();
        }
    });

    reviewForm.addEventListener("submit", async (e) => {
        e.preventDefault();
        const review = {
            id: editingReviewId || `local-${Date.now()}`,
            ownerId: getReviewOwnerId(),
            name: document.getElementById("review-name").value.trim(),
            email: document.getElementById("review-email").value.trim(),
            phone: document.getElementById("review-phone").value.trim(),
            score: Number(document.getElementById("review-score").value),
            comment: document.getElementById("review-comment").value.trim(),
            img: selectedReviewPhoto,
            createdAt: new Date().toISOString(),
            status: "approved",
            featured: false
        };
        if (!review.name || !review.email || !review.phone || !review.comment) return;

        const localReviews = JSON.parse(localStorage.getItem("machado-reviews") || "[]");
        const nextLocal = editingReviewId
            ? localReviews.map(item => item.id === editingReviewId ? review : item)
            : [review].concat(localReviews);
        localStorage.setItem("machado-reviews", JSON.stringify(nextLocal));

        try {
            if (!editingReviewId) {
                await fetch("/api/reviews", {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify(review)
                });
            }
        } catch (error) {}

        allReviews = editingReviewId
            ? allReviews.map(item => item.id === editingReviewId ? review : item)
            : [review].concat(allReviews);
        renderReviewsWall(allReviews);

        document.querySelector('[data-step="form"]')?.classList.add("hidden");
        document.querySelector('[data-step="thanks"]')?.classList.remove("hidden");
        showToast("Obrigado pela sua avaliacao!");
        setTimeout(closeReviewModal, 1800);
    });
}

function setupHungerSimulator() {
    const buttons = document.querySelectorAll(".hunger-btn");
    const addBtn = document.getElementById("btn-add-hunger-combo");
    if (!buttons.length) return;

    buttons.forEach(btn => {
        btn.addEventListener("click", () => {
            buttons.forEach(item => item.classList.remove("active"));
            btn.classList.add("active");
            activeHunger = btn.dataset.hunger;
            renderHungerCombo();
        });
    });

    if (addBtn) {
        addBtn.addEventListener("click", () => {
            openWhatsAppCombo(HUNGER_COMBOS[activeHunger], `Olá, quero pedir o combo ${activeHunger} da Machado Burger.`);
        });
    }

    renderHungerCombo();
}

function renderHungerCombo() {
    const container = document.getElementById("hunger-items");
    const total = document.getElementById("hunger-total");
    const kcal = document.getElementById("hunger-kcal");
    const items = HUNGER_COMBOS[activeHunger] || HUNGER_COMBOS.leve;
    if (!container || !total || !kcal) return;

    container.innerHTML = items.map(item => `
        <article class="hunger-item">
            <img src="${item.img}" alt="${item.name}" loading="lazy" onerror="this.onerror=null;this.src='${FALLBACK_IMG}'">
            <h3>${item.name}</h3>
            <p>${item.desc}</p>
            <strong>${formatCurrency(item.price)}</strong>
        </article>
    `).join('');
    total.innerText = formatCurrency(getOrderTotal(items));
    kcal.innerText = `${items.reduce((sum, item) => sum + item.kcal, 0)} kcal`;
}

function setupRanking() {
    const grid = document.getElementById("ranking-grid");
    if (!grid) return;
    grid.innerHTML = RANKING_DATA.map((item, index) => `
        <article class="ranking-card">
            <span class="ranking-place">${item.place}</span>
            <img src="${item.img}" alt="${item.name}" loading="lazy" onerror="this.onerror=null;this.src='${FALLBACK_IMG}'">
            <h3>${item.name}</h3>
            <p>${item.orders} pedidos na semana</p>
            <div class="ranking-meta">
                <strong data-count-target="${item.orders}">0</strong>
                <span>${item.rating.toFixed(1)}/5</span>
            </div>
            <span class="popularity-badge">${item.badge}</span>
        </article>
    `).join('');

    const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateRankingCounters();
                observer.disconnect();
            }
        });
    }, { threshold: 0.35 });
    observer.observe(grid);
}

function animateRankingCounters() {
    document.querySelectorAll("[data-count-target]").forEach(counter => {
        const target = Number(counter.dataset.countTarget);
        let current = 0;
        const step = Math.max(1, Math.ceil(target / 30));
        const timer = setInterval(() => {
            current += step;
            if (current >= target) {
                current = target;
                clearInterval(timer);
            }
            counter.innerText = `${current} pedidos`;
        }, 28);
    });
}

function setupDeliverySimulator() {
    const input = document.getElementById("cep-input");
    const btn = document.getElementById("btn-check-delivery");
    if (!input || !btn) return;

    input.addEventListener("input", () => {
        const clean = input.value.replace(/\D/g, "").slice(0, 8);
        input.value = clean.length > 5 ? `${clean.slice(0, 5)}-${clean.slice(5)}` : clean;
    });
    btn.addEventListener("click", () => renderDeliveryEstimate(input.value));
    renderDeliveryEstimate("08563-115");
}

function renderDeliveryEstimate(cep) {
    const result = document.getElementById("delivery-result");
    if (!result) return;
    const digits = cep.replace(/\D/g, "");
    const seed = Number(digits.slice(-2)) || 15;
    const available = digits.length >= 8 && seed % 7 !== 0;
    const minutes = 20 + (seed % 18);
    const fee = 5.99 + ((seed % 5) * 1.5);
    result.innerHTML = `
        <div class="delivery-metric"><span>Entrega</span><strong>${available ? `${minutes} min` : 'Indisponível'}</strong></div>
        <div class="delivery-metric"><span>Taxa</span><strong>${available ? formatCurrency(fee) : '-'}</strong></div>
        <div class="delivery-metric"><span>Atendemos?</span><strong>${available ? 'Sim' : 'Consultar'}</strong></div>
    `;
}

function setupLastOrder() {
    renderLastOrder();
}

function renderLastOrder() {
    const card = document.getElementById("last-order-card");
    if (!card) return;
    const saved = localStorage.getItem("machado-last-order");
    if (!saved) {
        card.className = "last-order-card empty";
        card.innerHTML = "<p>Nenhum pedido salvo ainda. Ao pedir um lanche pelo cardápio, ele aparecerá aqui para repetir em um clique.</p>";
        return;
    }

    const order = JSON.parse(saved);
    card.className = "last-order-card";
    card.innerHTML = `
        <h3>Seu último pedido</h3>
        <div class="last-order-list">
            ${order.items.map(item => `<div class="last-order-row"><span>${item.qty || 1}x ${item.name}</span><strong>${formatCurrency(item.price)}</strong></div>`).join('')}
        </div>
        <p>Total salvo: <strong>${formatCurrency(order.total)}</strong></p>
        <button id="btn-repeat-order" class="btn btn-primary btn-lg" type="button">Repetir Pedido</button>
    `;
    const repeat = document.getElementById("btn-repeat-order");
    if (repeat) {
        repeat.addEventListener("click", () => openWhatsAppCombo(order.items, "Olá, quero repetir meu último pedido na Machado Burger."));
    }
}

function setupDigitalQr() {
    const canvas = document.getElementById("qr-canvas");
    if (!canvas) return;
    const configuredUrl = localStorage.getItem("machado-cardapio-url");
    const url = configuredUrl || new URL("cardapio", window.location.href).href;
    const targetLabel = document.getElementById("qr-target-label");
    if (targetLabel) targetLabel.innerText = url;
    drawRealQr(canvas, url);

    const download = document.getElementById("btn-download-qr");
    if (download) {
        download.addEventListener("click", () => {
            const link = document.createElement("a");
            link.download = "machado-burger-cardapio.png";
            link.href = canvas.toDataURL("image/png");
            link.click();
            showToast("QR Code baixado.");
        });
    }

    const share = document.getElementById("btn-share-qr");
    if (share) {
        share.addEventListener("click", async () => {
            try {
                if (navigator.share) {
                    await navigator.share({ title: "Machado Burger", text: "Cardapio digital Machado Burger", url });
                } else {
                    await navigator.clipboard.writeText(url);
                    showToast("✅ Link copiado");
                }
            } catch (error) {
                await navigator.clipboard.writeText(url);
                showToast("✅ Link copiado");
            }
        });
    }
}

function drawRealQr(canvas, text) {
    try {
        const qr = createQrMatrix(text);
        drawQrMatrix(canvas, qr);
    } catch (error) {
        drawSimpleQr(canvas, text);
        showToast("QR gerado em modo compacto. Use uma URL mais curta se necessario.");
    }
}

function createQrMatrix(text) {
    const bytes = Array.from(new TextEncoder().encode(text));
    const versions = [
        { version: 1, size: 21, data: 19, ecc: 7 },
        { version: 2, size: 25, data: 34, ecc: 10 },
        { version: 3, size: 29, data: 55, ecc: 15 },
        { version: 4, size: 33, data: 80, ecc: 20 }
    ];
    const spec = versions.find(item => bytes.length <= item.data - 2) || versions[versions.length - 1];
    if (bytes.length > spec.data - 2) throw new Error("URL muito longa");

    const bits = [];
    const pushBits = (value, length) => {
        for (let i = length - 1; i >= 0; i--) bits.push((value >>> i) & 1);
    };
    pushBits(4, 4);
    pushBits(bytes.length, 8);
    bytes.forEach(byte => pushBits(byte, 8));
    for (let i = 0; i < 4 && bits.length < spec.data * 8; i++) bits.push(0);
    while (bits.length < spec.data * 8 && bits.length % 8) bits.push(0);
    while (bits.length < spec.data * 8) {
        const pad = ((bits.length / 8) % 2) ? 0x11 : 0xec;
        pushBits(pad, 8);
    }
    const data = [];
    for (let i = 0; i < spec.data; i++) {
        data.push(bits.slice(i * 8, i * 8 + 8).reduce((sum, bit) => (sum << 1) | bit, 0));
    }
    const codewords = data.concat(createReedSolomon(data, spec.ecc));
    const size = spec.size;
    const matrix = Array.from({ length: size }, () => Array(size).fill(null));
    const reserved = Array.from({ length: size }, () => Array(size).fill(false));

    const set = (x, y, value, lock = true) => {
        if (x < 0 || y < 0 || x >= size || y >= size) return;
        matrix[y][x] = value;
        if (lock) reserved[y][x] = true;
    };
    const finder = (x, y) => {
        for (let yy = -1; yy <= 7; yy++) {
            for (let xx = -1; xx <= 7; xx++) {
                const border = xx === -1 || xx === 7 || yy === -1 || yy === 7;
                const dark = !border && (xx === 0 || xx === 6 || yy === 0 || yy === 6 || (xx >= 2 && xx <= 4 && yy >= 2 && yy <= 4));
                set(x + xx, y + yy, dark);
            }
        }
    };
    finder(0, 0);
    finder(size - 7, 0);
    finder(0, size - 7);
    for (let i = 8; i < size - 8; i++) {
        set(i, 6, i % 2 === 0);
        set(6, i, i % 2 === 0);
    }
    set(8, size - 8, true);
    for (let i = 0; i < 9; i++) {
        if (!reserved[8][i]) set(i, 8, false);
        if (!reserved[i][8]) set(8, i, false);
    }
    for (let i = 0; i < 8; i++) {
        if (!reserved[size - 1 - i][8]) set(8, size - 1 - i, false);
        if (!reserved[8][size - 1 - i]) set(size - 1 - i, 8, false);
    }

    const dataBits = codewords.flatMap(byte => Array.from({ length: 8 }, (_, i) => (byte >>> (7 - i)) & 1));
    let bitIndex = 0;
    let upward = true;
    for (let x = size - 1; x > 0; x -= 2) {
        if (x === 6) x--;
        for (let offset = 0; offset < size; offset++) {
            const y = upward ? size - 1 - offset : offset;
            for (let dx = 0; dx < 2; dx++) {
                const xx = x - dx;
                if (reserved[y][xx]) continue;
                const raw = Boolean(dataBits[bitIndex++] || 0);
                matrix[y][xx] = raw !== ((xx + y) % 2 === 0);
            }
        }
        upward = !upward;
    }

    const format = "111011111000100";
    const formatCoordsA = [[8,0],[8,1],[8,2],[8,3],[8,4],[8,5],[8,7],[8,8],[7,8],[5,8],[4,8],[3,8],[2,8],[1,8],[0,8]];
    const formatCoordsB = [[size-1,8],[size-2,8],[size-3,8],[size-4,8],[size-5,8],[size-6,8],[size-7,8],[8,size-8],[8,size-7],[8,size-6],[8,size-5],[8,size-4],[8,size-3],[8,size-2],[8,size-1]];
    formatCoordsA.forEach(([x, y], i) => matrix[y][x] = format[i] === "1");
    formatCoordsB.forEach(([x, y], i) => matrix[y][x] = format[i] === "1");
    return matrix;
}

function createReedSolomon(data, degree) {
    const exp = new Array(512);
    const log = new Array(256);
    let x = 1;
    for (let i = 0; i < 255; i++) {
        exp[i] = x;
        log[x] = i;
        x <<= 1;
        if (x & 0x100) x ^= 0x11d;
    }
    for (let i = 255; i < 512; i++) exp[i] = exp[i - 255];
    const mul = (a, b) => a && b ? exp[log[a] + log[b]] : 0;
    let poly = [1];
    for (let i = 0; i < degree; i++) {
        const next = Array(poly.length + 1).fill(0);
        poly.forEach((coef, index) => {
            next[index] ^= mul(coef, exp[i]);
            next[index + 1] ^= coef;
        });
        poly = next;
    }
    const result = Array(degree).fill(0);
    data.forEach(byte => {
        const factor = byte ^ result.shift();
        result.push(0);
        for (let i = 0; i < degree; i++) result[i] ^= mul(poly[i], factor);
    });
    return result;
}

function drawQrMatrix(canvas, matrix) {
    const ctx = canvas.getContext("2d");
    const modules = matrix.length;
    const quiet = 4;
    const cell = Math.floor(canvas.width / (modules + quiet * 2));
    const offset = Math.floor((canvas.width - cell * (modules + quiet * 2)) / 2);
    ctx.fillStyle = "#fff";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = "#111";
    matrix.forEach((row, y) => {
        row.forEach((value, x) => {
            if (value) ctx.fillRect(offset + (x + quiet) * cell, offset + (y + quiet) * cell, cell, cell);
        });
    });
}

function drawSimpleQr(canvas, text) {
    const ctx = canvas.getContext("2d");
    const size = 29;
    const cell = Math.floor(canvas.width / size);
    ctx.fillStyle = "#fff";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    const hash = Array.from(text).reduce((acc, char) => ((acc << 5) - acc + char.charCodeAt(0)) >>> 0, 2166136261);

    function square(x, y, w, color = "#111") {
        ctx.fillStyle = color;
        ctx.fillRect(x * cell, y * cell, w * cell, w * cell);
    }

    function finder(x, y) {
        square(x, y, 7);
        square(x + 1, y + 1, 5, "#fff");
        square(x + 2, y + 2, 3);
    }

    finder(1, 1);
    finder(size - 8, 1);
    finder(1, size - 8);
    for (let y = 0; y < size; y++) {
        for (let x = 0; x < size; x++) {
            const inFinder = (x < 9 && y < 9) || (x > size - 10 && y < 9) || (x < 9 && y > size - 10);
            if (inFinder) continue;
            const bit = ((x * 17 + y * 31 + hash + ((hash >> ((x + y) % 16)) & 1)) % 5) < 2;
            if (bit) square(x, y, 1);
        }
    }
}

function setupVisualBurgerBuilder() {
    const options = document.getElementById("visual-builder-options");
    if (!options) return;
    options.innerHTML = VISUAL_BUILDER_OPTIONS.map(item => `
        <label class="visual-option">
            <input type="checkbox" value="${item.id}" ${item.checked ? 'checked' : ''}>
            <span>${item.label}</span>
        </label>
    `).join('');
    options.addEventListener("change", renderVisualBurger);
    renderVisualBurger();
}

function renderVisualBurger() {
    const stack = document.getElementById("visual-burger-stack");
    const options = document.getElementById("visual-builder-options");
    if (!stack || !options) return;
    const selected = Array.from(options.querySelectorAll("input:checked")).map(input => input.value);
    const layers = VISUAL_BUILDER_OPTIONS.filter(item => selected.includes(item.id));
    stack.innerHTML = layers.map(item => `<div class="visual-layer ${item.css}">${item.layer}</div>`).join("");
    document.getElementById("visual-builder-price").innerText = formatCurrency(layers.reduce((sum, item) => sum + item.price, 0));
    document.getElementById("visual-builder-weight").innerText = `${layers.reduce((sum, item) => sum + item.weight, 0)}g`;
    document.getElementById("visual-builder-kcal").innerText = `${layers.reduce((sum, item) => sum + item.kcal, 0)} kcal`;
}

function showUpsellSuggestion() {
    const panel = document.getElementById("upsell-panel");
    if (!panel) return;
    const suggestion = UPSELL_FLOW[upsellStep % UPSELL_FLOW.length];
    upsellStep += 1;
    panel.classList.remove("hidden");
    panel.innerHTML = `
        <h3>Complete seu pedido</h3>
        <p>${suggestion.text}</p>
        <div class="upsell-actions">
            <button class="btn btn-primary btn-sm" id="btn-accept-upsell" type="button">Adicionar</button>
            <button class="btn btn-secondary btn-sm" id="btn-skip-upsell" type="button">Agora não</button>
        </div>
    `;
    document.getElementById("btn-accept-upsell").addEventListener("click", () => {
        pendingOrderItems.push({ name: suggestion.name, price: suggestion.price, kcal: 0, qty: 1 });
        saveLastOrder(pendingOrderItems);
        panel.classList.add("hidden");
        showToast(`${suggestion.name} adicionado ao pedido salvo.`);
    });
    document.getElementById("btn-skip-upsell").addEventListener("click", () => panel.classList.add("hidden"));
}

function setupAssistant() {
    const toggle = document.getElementById("assistant-toggle");
    const widget = document.getElementById("assistant-widget");
    const close = document.getElementById("assistant-close");
    const messages = document.getElementById("assistant-messages");
    const questions = document.getElementById("assistant-questions");
    if (!toggle || !widget || !messages || !questions) return;

    function addMessage(text, type = "bot") {
        const item = document.createElement("div");
        item.className = `assistant-msg ${type}`;
        item.innerText = text;
        messages.appendChild(item);
        messages.scrollTop = messages.scrollHeight;
    }

    questions.innerHTML = ASSISTANT_ANSWERS.map((item, index) => `<button type="button" data-question="${index}">${item.question}</button>`).join("");
    addMessage("Olá, eu sou o Assistente Machado. Posso te ajudar a escolher melhor seu pedido.");

    toggle.addEventListener("click", () => widget.classList.toggle("hidden"));
    if (close) close.addEventListener("click", () => widget.classList.add("hidden"));
    questions.addEventListener("click", (e) => {
        const btn = e.target.closest("button[data-question]");
        if (!btn) return;
        const item = ASSISTANT_ANSWERS[Number(btn.dataset.question)];
        addMessage(item.question, "user");
        setTimeout(() => addMessage(item.answer, "bot"), 220);
    });
}

function setupScrollReveal() {
    const reveals = document.querySelectorAll(".scroll-reveal");
    const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => { if (entry.isIntersecting) entry.target.classList.add("revealed"); });
    }, { threshold: 0.1 });
    reveals.forEach(r => observer.observe(r));
}

function triggerStatsAnimation() {
    document.querySelectorAll(".stat-number").forEach(counter => {
        const target = parseInt(counter.dataset.target);
        counter.innerText = `+${target}`;
    });
}

const catering = document.getElementById("catering-request-form");
if (catering) {
    catering.addEventListener("submit", (e) => {
        e.preventDefault();
        showToast("Solicitação enviada com sucesso!");
        catering.reset();
    });
}
