// ==========================================
// DATA PRODUK STORE (Edit bagian ini)
// ==========================================
const NOMOR_WHATSAPP_ADMIN = "6281234567890"; // Ganti dengan nomor WA kamu (awalan 62)
const SERVER_IP = "play.serverkamu.net";

const PRODUCTS = [
    {
        id: "rank-vip",
        name: "Rank VIP",
        category: "rank",
        price: 25000,
        icon: "🥉",
        shortDesc: "Akses dasar fitur spesial dan kit harian VIP.",
        perks: [
            "Prefix [VIP] di chat & tab",
            "Akses /fly di lobby",
            "3x Set Home (/sethome)",
            "Kit VIP setiap 24 jam"
        ]
    },
    {
        id: "rank-mvp",
        name: "Rank MVP+",
        category: "rank",
        price: 75000,
        icon: "💎",
        shortDesc: "Pangkat populer dengan fitur lengkap untuk survival & PvP.",
        perks: [
            "Prefix [MVP+] eksklusif",
            "Akses /enderchest & /workbench di mana saja",
            "7x Set Home (/sethome)",
            "Bonus +25% Claim Block"
        ]
    },
    {
        id: "rank-emerald",
        name: "Rank Emerald",
        category: "rank",
        price: 150000,
        icon: "👑",
        shortDesc: "Kasta tertinggi dengan akses penuh ke seluruh fitur server.",
        perks: [
            "Prefix [EMERALD] animasi warna",
            "Akses /heal & /feed (cooldown 5 menit)",
            "Unlimited Set Home",
            "Prioritas masuk saat server penuh"
        ]
    },
    {
        id: "crate-mythic",
        name: "5x Mythic Crate Key",
        category: "item",
        price: 35000,
        icon: "🗝️",
        shortDesc: "Kunci peti Mythic berisi senjata & armor enchanted langka.",
        perks: [
            "5x Kunci fisik dikirim langsung ke inventory",
            "Peluang mendapatkan Netherite Armor Protection V",
            "Bisa ditukar dengan player lain"
        ]
    },
    {
        id: "money-bundle",
        name: "Money Pouch 100K",
        category: "item",
        price: 15000,
        icon: "💰",
        shortDesc: "Tambahan saldo in-game sebesar $100,000 secara instan.",
        perks: [
            "Langsung masuk ke /bal akunmu",
            "Bebas digunakan di /shop dan /ah"
        ]
    },
    {
        id: "pet-dragon",
        name: "Mini Ender Dragon Pet",
        category: "cosmetic",
        price: 50000,
        icon: "🐉",
        shortDesc: "Pet naga mini yang mengikuti ke mana pun kamu berjalan.",
        perks: [
            "Bisa dinaiki di area Lobby",
            "Efek partikel ungu eksklusif",
            "Permanen selamanya"
        ]
    }
];

// ==========================================
// STATE & INISIALISASI (Jangan diubah)
// ==========================================
let currentCategory = "all";
let searchQuery = "";
let cart = [];
let selectedDetailProduct = null;

document.addEventListener("DOMContentLoaded", () => {
    const productGrid = document.getElementById("product-grid");
    const categoryButtons = document.querySelectorAll(".nav-btn");
    const searchInput = document.getElementById("search-input");
    const categoryTitle = document.getElementById("current-category-title");

    // Modal Elements
    const cartModal = document.getElementById("cart-modal");
    const detailModal = document.getElementById("detail-modal");
    const openCartBtn = document.getElementById("open-cart-btn");
    const closeCartBtn = document.getElementById("close-cart-btn");
    const closeDetailBtn = document.getElementById("close-detail-btn");
    const checkoutBtn = document.getElementById("checkout-btn");
    const detailAddBtn = document.getElementById("detail-add-btn");
    const copyIpBtn = document.getElementById("copy-ip");

    // Format Rupiah
    const formatRupiah = (angka) => {
        return "Rp " + angka.toLocaleString("id-ID");
    };

    // Render Produk
    function renderProducts() {
        const filtered = PRODUCTS.filter(item => {
            const matchCat = currentCategory === "all" || item.category === currentCategory;
            const matchSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                                item.shortDesc.toLowerCase().includes(searchQuery.toLowerCase());
            return matchCat && matchSearch;
        });

        if (filtered.length === 0) {
            productGrid.innerHTML = `<p style="color: #9ca3af; grid-column: 1/-1;">Item tidak ditemukan.</p>`;
            return;
        }

        productGrid.innerHTML = filtered.map(item => `
            <div class="product-card">
                <div>
                    <div class="card-icon">${item.icon}</div>
                    <h4 class="card-title">${item.name}</h4>
                    <p class="card-desc">${item.shortDesc}</p>
                </div>
                <div>
                    <div class="card-price">${formatRupiah(item.price)}</div>
                    <div class="card-actions">
                        <button type="button" class="btn-detail" data-action="detail" data-id="${item.id}">Detail</button>
                        <button type="button" class="btn-buy" data-action="buy" data-id="${item.id}">+ Beli</button>
                    </div>
                </div>
            </div>
        `).join("");
    }

    // Event Delegation untuk Tombol Detail & Beli di Card
    productGrid.addEventListener("click", (e) => {
        const btn = e.target.closest("button");
        if (!btn) return;

        const action = btn.getAttribute("data-action");
        const id = btn.getAttribute("data-id");
        const product = PRODUCTS.find(p => p.id === id);
        if (!product) return;

        if (action === "detail") {
            openDetailModal(product);
        } else if (action === "buy") {
            addToCart(product);
        }
    });

    // Navigasi Kategori Sidebar
    categoryButtons.forEach(btn => {
        btn.addEventListener("click", () => {
            categoryButtons.forEach(b => b.classList.remove("active"));
            btn.classList.add("active");
            currentCategory = btn.getAttribute("data-category");
            categoryTitle.textContent = btn.textContent.trim();
            renderProducts();
        });
    });

    // Pencarian Real-time
    searchInput.addEventListener("input", (e) => {
        searchQuery = e.target.value;
        renderProducts();
    });

    // Salin IP Server
    copyIpBtn.addEventListener("click", () => {
        navigator.clipboard.writeText(SERVER_IP);
        const originalText = copyIpBtn.textContent;
        copyIpBtn.textContent = "IP Tersalin! ✔";
        setTimeout(() => { copyIpBtn.textContent = originalText; }, 2000);
    });

    // Fungsi Modal Detail
    function openDetailModal(product) {
        selectedDetailProduct = product;
        document.getElementById("detail-title").textContent = product.name;
        document.getElementById("detail-icon").textContent = product.icon;
        document.getElementById("detail-desc").textContent = product.shortDesc;
        document.getElementById("detail-price").textContent = formatRupiah(product.price);
        
        const perksList = document.getElementById("detail-perks");
        perksList.innerHTML = product.perks.map(perk => `<li>${perk}</li>`).join("");
        
        detailModal.classList.add("show");
    }

    detailAddBtn.addEventListener("click", () => {
        if (selectedDetailProduct) {
            addToCart(selectedDetailProduct);
            detailModal.classList.remove("show");
        }
    });

    // Fungsi Keranjang
    function addToCart(product) {
        const existing = cart.find(item => item.id === product.id);
        if (existing) {
            existing.qty += 1;
        } else {
            cart.push({ ...product, qty: 1 });
        }
        updateCartUI();
    }

    function updateCartUI() {
        const totalQty = cart.reduce((sum, item) => sum + item.qty, 0);
        const totalPrice = cart.reduce((sum, item) => sum + (item.price * item.qty), 0);

        document.getElementById("cart-count").textContent = totalQty;
        document.getElementById("cart-total-price").textContent = formatRupiah(totalPrice);

        const listEl = document.getElementById("cart-items-list");
        if (cart.length === 0) {
            listEl.innerHTML = `<p style="color:#9ca3af; font-size:13px; text-align:center;">Keranjang masih kosong.</p>`;
            return;
        }

        listEl.innerHTML = cart.map((item, index) => `
            <div class="cart-item-row">
                <div>
                    <strong>${item.name}</strong> (x${item.qty})<br>
                    <small style="color:#10b981;">${formatRupiah(item.price * item.qty)}</small>
                </div>
                <button type="button" class="remove-item-btn" data-index="${index}">Hapus</button>
            </div>
        `).join("");
    }

    // Hapus item dari keranjang
    document.getElementById("cart-items-list").addEventListener("click", (e) => {
        if (e.target.classList.contains("remove-item-btn")) {
            const index = parseInt(e.target.getAttribute("data-index"), 10);
            cart.splice(index, 1);
            updateCartUI();
        }
    });

    // Buka & Tutup Modal
    openCartBtn.addEventListener("click", () => {
        updateCartUI();
        cartModal.classList.add("show");
    });

    closeCartBtn.addEventListener("click", () => cartModal.classList.remove("show"));
    closeDetailBtn.addEventListener("click", () => detailModal.classList.remove("show"));

    // Tutup modal jika klik area gelap di luar kotak
    window.addEventListener("click", (e) => {
        if (e.target === cartModal) cartModal.classList.remove("show");
        if (e.target === detailModal) detailModal.classList.remove("show");
    });

    // Proses Checkout ke WhatsApp
    checkoutBtn.addEventListener("click", () => {
        const username = document.getElementById("mc-username").value.trim();
        if (cart.length === 0) {
            alert("Keranjang belanjamu masih kosong!");
            return;
        }
        if (!username) {
            alert("Masukkan Username Minecraft kamu terlebih dahulu!");
            document.getElementById("mc-username").focus();
            return;
        }

        let pesan = `Halo Admin, saya ingin order item Minecraft Store:\n\n`;
        pesan += `*Username MC:* ${username}\n`;
        pesan += `*Pesanan:*\n`;
        
        let total = 0;
        cart.forEach(item => {
            const subtotal = item.price * item.qty;
            total += subtotal;
            pesan += `- ${item.name} (x${item.qty}) = ${formatRupiah(subtotal)}\n`;
        });

        pesan += `\n*Total Bayar:* ${formatRupiah(total)}\n`;
        pesan += `Mohon info metode pembayarannya (QRIS/Dana/Transfer). Terima kasih!`;

        const waUrl = `https://wa.me/${NOMOR_WHATSAPP_ADMIN}?text=${encodeURIComponent(pesan)}`;
        window.open(waUrl, "_blank");
    });

    // Render awal saat halaman dibuka
    renderProducts();
    updateCartUI();
});
