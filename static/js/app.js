/**
 * PharmaPRO - Dorixona Boshqaruv Tizimi
 * Frontend Logic (Server & Offline LocalStorage Dual Mode)
 */

// Boshlang'ich dori vositalari (Offline rejim va zaxira uchun)
const SEED_MEDICINES = [
    { id: 1, barcode: "4780001010112", name: "Paratsetamol 500mg №10", generic_name: "Paracetamol", category: "Og'riq qoldiruvchi", dosage_form: "Tabletka", manufacturer: "Nobel Pharmsanoat", country: "O'zbekiston", buy_price: 2500, sell_price: 3500, stock: 150, min_stock: 20, expiry_date: "2027-08-15", shelf_location: "A-1", requires_prescription: 0 },
    { id: 2, barcode: "4780001010129", name: "Trimol №10", generic_name: "Paracetamol + Propyphenazone", category: "Og'riq qoldiruvchi", dosage_form: "Tabletka", manufacturer: "Torimed Pharma", country: "O'zbekiston", buy_price: 4000, sell_price: 5500, stock: 85, min_stock: 15, expiry_date: "2027-05-20", shelf_location: "A-1", requires_prescription: 0 },
    { id: 3, barcode: "4780001010136", name: "Sitramon P №10", generic_name: "Acetylsalicylic acid + Paracetamol", category: "Og'riq qoldiruvchi", dosage_form: "Tabletka", manufacturer: "Jurabek Laboratories", country: "O'zbekiston", buy_price: 2000, sell_price: 3000, stock: 220, min_stock: 30, expiry_date: "2027-11-10", shelf_location: "A-2", requires_prescription: 0 },
    { id: 4, barcode: "4013054001025", name: "Spazmalgon №20", generic_name: "Metamizole sodium + Pitofenone", category: "Og'riq qoldiruvchi", dosage_form: "Tabletka", manufacturer: "Sopharma", country: "Bolgariya", buy_price: 24000, sell_price: 31000, stock: 42, min_stock: 10, expiry_date: "2027-03-12", shelf_location: "A-3", requires_prescription: 0 },
    { id: 5, barcode: "4013054002015", name: "Mezim Forte 10000 №20", generic_name: "Pancreatin", category: "Oshqozon-ichak", dosage_form: "Tabletka", manufacturer: "Berlin-Chemie", country: "Germaniya", buy_price: 38000, sell_price: 48000, stock: 60, min_stock: 15, expiry_date: "2027-10-01", shelf_location: "B-1", requires_prescription: 0 },
    { id: 6, barcode: "5995327165012", name: "No-shpa 40mg №24", generic_name: "Drotaverine", category: "Spazmolitik", dosage_form: "Tabletka", manufacturer: "Sanofi", country: "Vengriya", buy_price: 28000, sell_price: 36000, stock: 55, min_stock: 12, expiry_date: "2027-06-18", shelf_location: "A-4", requires_prescription: 0 },
    { id: 7, barcode: "4780001010143", name: "Amoksitsillin 500mg №20", generic_name: "Amoxicillin", category: "Antibiotik", dosage_form: "Kapsula", manufacturer: "Nobel Pharmsanoat", country: "O'zbekiston", buy_price: 14000, sell_price: 19000, stock: 35, min_stock: 15, expiry_date: "2026-12-15", shelf_location: "C-1", requires_prescription: 1 },
    { id: 8, barcode: "4780001010150", name: "Analgin 500mg №10", generic_name: "Metamizole sodium", category: "Og'riq qoldiruvchi", dosage_form: "Tabletka", manufacturer: "Radiks", country: "O'zbekiston", buy_price: 1800, sell_price: 2500, stock: 180, min_stock: 25, expiry_date: "2027-09-01", shelf_location: "A-2", requires_prescription: 0 },
    { id: 9, barcode: "5995327165029", name: "Suprastin 25mg №20", generic_name: "Chloropyramine", category: "Allergiyaga qarshi", dosage_form: "Tabletka", manufacturer: "Egis", country: "Vengriya", buy_price: 29000, sell_price: 38000, stock: 28, min_stock: 10, expiry_date: "2027-04-22", shelf_location: "B-2", requires_prescription: 0 },
    { id: 10, barcode: "4780001010167", name: "Mukaltin 50mg №10", generic_name: "Althaea officinalis extract", category: "Nafas yo'llari", dosage_form: "Tabletka", manufacturer: "Galenika", country: "O'zbekiston", buy_price: 1200, sell_price: 2000, stock: 300, min_stock: 40, expiry_date: "2028-01-10", shelf_location: "C-2", requires_prescription: 0 },
    { id: 11, barcode: "4013054003029", name: "Kardiomagnil 75mg №100", generic_name: "Acetylsalicylic acid + Magnesium", category: "Yurak-qon tomir", dosage_form: "Tabletka", manufacturer: "Takeda", country: "Germaniya", buy_price: 52000, sell_price: 65000, stock: 18, min_stock: 10, expiry_date: "2027-07-30", shelf_location: "D-1", requires_prescription: 0 },
    { id: 12, barcode: "4780001010174", name: "Asparkam №50", generic_name: "Potassium and Magnesium", category: "Yurak-qon tomir", dosage_form: "Tabletka", manufacturer: "Farmak", country: "Ukraina", buy_price: 9000, sell_price: 13000, stock: 75, min_stock: 15, expiry_date: "2027-11-25", shelf_location: "D-1", requires_prescription: 0 },
    { id: 13, barcode: "7680538740121", name: "Teraflu Extra №10", generic_name: "Paracetamol combo", category: "Shamollash", dosage_form: "Kukun", manufacturer: "GSK", country: "Shveytsariya", buy_price: 62000, sell_price: 78000, stock: 25, min_stock: 10, expiry_date: "2027-02-28", shelf_location: "C-3", requires_prescription: 0 },
    { id: 14, barcode: "4780001010198", name: "Nimesil 100mg №30", generic_name: "Nimesulide", category: "Og'riq qoldiruvchi", dosage_form: "Kukun", manufacturer: "Menarini", country: "Italiya", buy_price: 95000, sell_price: 118000, stock: 14, min_stock: 8, expiry_date: "2026-11-20", shelf_location: "A-3", requires_prescription: 1 },
    { id: 15, barcode: "4780001010242", name: "Smekta 3g №10", generic_name: "Diosmectite", category: "Oshqozon-ichak", dosage_form: "Kukun", manufacturer: "Ipsen", country: "Fransiya", buy_price: 42000, sell_price: 52000, stock: 38, min_stock: 12, expiry_date: "2027-08-10", shelf_location: "B-1", requires_prescription: 0 },
    { id: 16, barcode: "4780001010266", name: "Lineks Forte №14", generic_name: "Lactobacillus + Bifidobacterium", category: "Oshqozon-ichak", dosage_form: "Kapsula", manufacturer: "Sandoz", country: "Sloveniya", buy_price: 58000, sell_price: 72000, stock: 20, min_stock: 10, expiry_date: "2026-12-05", shelf_location: "B-3", requires_prescription: 0 },
    { id: 17, barcode: "4780001010280", name: "Vitamin C 500mg №10", generic_name: "Ascorbic acid", category: "Vitaminlar", dosage_form: "Tabletka", manufacturer: "Uzpharmsanoat", country: "O'zbekiston", buy_price: 3000, sell_price: 4500, stock: 110, min_stock: 20, expiry_date: "2028-03-01", shelf_location: "F-1", requires_prescription: 0 },
    { id: 18, barcode: "4780001010303", name: "Pantenol aerozol 130g", generic_name: "Dexpanthenol", category: "Teri vositalari", dosage_form: "Aerozol", manufacturer: "Valeant", country: "Germaniya", buy_price: 48000, sell_price: 62000, stock: 4, min_stock: 8, expiry_date: "2027-05-15", shelf_location: "G-1", requires_prescription: 0 },
    { id: 19, barcode: "4780001010334", name: "Tobreks tomchilari 5ml", generic_name: "Tobramycin", category: "Ko'z tomchilari", dosage_form: "Tomchi", manufacturer: "Alcon", country: "Belgiya", buy_price: 42000, sell_price: 54000, stock: 15, min_stock: 6, expiry_date: "2026-11-18", shelf_location: "Muzlatkich", requires_prescription: 1 },
    { id: 20, barcode: "4780001010358", name: "Valeriana 20mg №50", generic_name: "Valerian extract", category: "Tinchlantiruvchi", dosage_form: "Tabletka", manufacturer: "Borisov", country: "Belarus", buy_price: 5000, sell_price: 7500, stock: 65, min_stock: 15, expiry_date: "2027-11-01", shelf_location: "H-1", requires_prescription: 0 }
];

// Ilova holati (State)
const state = {
    medicines: [],
    categories: [],
    stats: {},
    cart: [],
    currentTab: 'baza',
    searchQuery: '',
    posSearchQuery: '',
    selectedCategory: 'Barchasi',
    posSelectedCategory: 'Barchasi',
    statusFilter: 'all',
    sortBy: 'name_asc',
    paymentMethod: 'Naqd',
    discountAmount: 0,
    paidAmount: 0,
    currentReceipt: null,
    isOffline: false,
    salesHistory: [],
    activeInteractions: null,
    checkoutWarningDismissed: false
};

// Web Audio API yordamida tovushlar
const audioCtx = new (window.AudioContext || window.webkitAudioContext)();

function playBeep(frequency = 800, type = 'sine', duration = 0.1) {
    try {
        if (audioCtx.state === 'suspended') {
            audioCtx.resume();
        }
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.type = type;
        osc.frequency.value = frequency;
        gain.gain.setValueAtTime(0.1, audioCtx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + duration);
        osc.connect(gain);
        gain.connect(audioCtx.destination);
        osc.start();
        osc.stop(audioCtx.currentTime + duration);
    } catch (e) {
        // audio xato bermaydi
    }
}

function playSuccessSound() {
    playBeep(650, 'triangle', 0.08);
    setTimeout(() => playBeep(880, 'triangle', 0.12), 90);
}

function playWarningSound() {
    playBeep(300, 'sawtooth', 0.15);
}

// Boshlang'ich ishga tushirish
document.addEventListener('DOMContentLoaded', async () => {
    initLiveClock();
    initTheme();
    await checkConnectionAndInit();
});

// Soat va sana
function initLiveClock() {
    const timeEl = document.getElementById('liveClockTime');
    const dateEl = document.getElementById('liveClockDate');
    
    function update() {
        const now = new Date();
        if (timeEl) {
            timeEl.textContent = now.toLocaleTimeString('uz-UZ', { hour12: false });
        }
        if (dateEl) {
            const months = ['Yanvar', 'Fevral', 'Mart', 'Aprel', 'May', 'Iyun', 'Iyul', 'Avgust', 'Sentabr', 'Oktabr', 'Noyabr', 'Dekabr'];
            dateEl.textContent = `${now.getDate()}-${months[now.getMonth()]}, ${now.getFullYear()}`;
        }
    }
    update();
    setInterval(update, 1000);
}

// Mavzu sozlamalari
function initTheme() {
    const isDark = localStorage.getItem('pharmapro_theme') === 'dark';
    if (isDark) {
        document.documentElement.classList.add('dark');
        const icon = document.getElementById('themeIcon');
        if (icon) icon.className = 'fa-solid fa-sun';
    }
}

function toggleDarkMode() {
    const isDark = document.documentElement.classList.toggle('dark');
    localStorage.setItem('pharmapro_theme', isDark ? 'dark' : 'light');
    const icon = document.getElementById('themeIcon');
    if (icon) icon.className = isDark ? 'fa-solid fa-sun' : 'fa-solid fa-moon';
}

function formatMoney(num) {
    if (num === null || num === undefined) return '0';
    return Number(num).toLocaleString('uz-UZ');
}

// Aloqa rejimini tekshirish (Server yoki Offline LocalStorage)
async function checkConnectionAndInit() {
    try {
        const resp = await fetch('/api/stats', { signal: AbortSignal.timeout(1500) });
        if (resp.ok) {
            state.isOffline = false;
        } else {
            state.isOffline = true;
        }
    } catch (e) {
        state.isOffline = true;
    }

    if (state.isOffline) {
        initLocalStorageFallback();
    }

    await loadCategories();
    await loadStats();
    await loadMedicines();
}

function initLocalStorageFallback() {
    console.log('PharmaPRO: Offline rejim faollashtirildi (LocalStorage)');
    const saved = localStorage.getItem('pharmapro_medicines');
    if (!saved) {
        localStorage.setItem('pharmapro_medicines', JSON.stringify(SEED_MEDICINES));
    }
    const sales = localStorage.getItem('pharmapro_sales');
    if (!sales) {
        localStorage.setItem('pharmapro_sales', JSON.stringify([]));
    }
}

// Logotipni bosganda bosh sahifaga (Dori Bazasi) o'tish
function navigateToHome() {
    state.searchQuery = '';
    const searchInput = document.getElementById('searchInput');
    if (searchInput) searchInput.value = '';

    state.selectedCategory = 'Barchasi';
    const catSelect = document.getElementById('categoryFilter');
    if (catSelect) catSelect.value = 'Barchasi';

    state.statusFilter = 'all';

    switchTab('baza');
    if (typeof renderMedicinesTable === 'function') {
        renderMedicinesTable();
    }
    showToast("PharmaPRO Dorixona - Bosh sahifa", "info");
}

// Tablarni almashtirish
function switchTab(tabId) {
    state.currentTab = tabId;

    document.querySelectorAll('.tab-btn').forEach(btn => {
        btn.classList.remove('bg-white', 'dark:bg-slate-800', 'text-emerald-600', 'dark:text-emerald-400', 'shadow-sm');
        btn.classList.add('text-slate-600', 'dark:text-slate-300');
    });

    const activeBtn = document.getElementById(`tabBtn-${tabId}`);
    if (activeBtn) {
        activeBtn.classList.remove('text-slate-600', 'dark:text-slate-300');
        activeBtn.classList.add('bg-white', 'dark:bg-slate-800', 'text-emerald-600', 'dark:text-emerald-400', 'shadow-sm');
    }

    document.querySelectorAll('.tab-pane').forEach(p => p.classList.add('hidden'));
    const activePane = document.getElementById(`tabContent-${tabId}`);
    if (activePane) {
        activePane.classList.remove('hidden');
    }

    if (tabId === 'pos') {
        renderPosMedicines();
        setTimeout(() => document.getElementById('posSearchInput')?.focus(), 100);
    } else if (tabId === 'kirim') {
        populateRefillSelect();
    } else if (tabId === 'hisobot') {
        loadSalesHistory();
    } else if (tabId === 'ogohlantirish') {
        renderAlertsTables();
    }
}

function switchTabAndFilter(tabId, status) {
    switchTab(tabId);
    if (tabId === 'baza') {
        setStatusFilter(status);
    }
}

// ==========================================
// MA'LUMOTLAR VA STATISTIKA
// ==========================================

async function loadStats() {
    if (!state.isOffline) {
        try {
            const stats = await fetch('/api/stats').then(r => r.json());
            state.stats = stats;
            applyStatsUI(stats);
            return;
        } catch (e) {
            state.isOffline = true;
        }
    }

    // Offline stats calculation
    const meds = JSON.parse(localStorage.getItem('pharmapro_medicines') || '[]');
    const sales = JSON.parse(localStorage.getItem('pharmapro_sales') || '[]');
    const todayStr = new Date().toISOString().split('T')[0];

    const todaySales = sales.filter(s => s.created_at && s.created_at.startsWith(todayStr));
    const todaySalesTotal = todaySales.reduce((sum, s) => sum + s.final_amount, 0);

    const cost = meds.reduce((sum, m) => sum + (m.buy_price * m.stock), 0);
    const value = meds.reduce((sum, m) => sum + (m.sell_price * m.stock), 0);

    const now = new Date();
    const stats = {
        total_medicines: meds.length,
        total_stock_count: meds.reduce((sum, m) => sum + m.stock, 0),
        inventory_cost: cost,
        inventory_value: value,
        expected_profit: value - cost,
        low_stock_count: meds.filter(m => m.stock <= (m.min_stock || 10)).length,
        expiring_soon_count: meds.filter(m => {
            const exp = new Date(m.expiry_date);
            const diff = (exp - now) / (1000 * 60 * 60 * 24);
            return diff <= 60;
        }).length,
        today_sales_count: todaySales.length,
        today_sales_total: todaySalesTotal,
        all_sales_count: sales.length,
        all_sales_total: sales.reduce((sum, s) => sum + s.final_amount, 0)
    };

    state.stats = stats;
    applyStatsUI(stats);
}

function applyStatsUI(stats) {
    document.getElementById('kpiTotalTypes').textContent = stats.total_medicines || 0;
    document.getElementById('kpiTotalStock').textContent = formatMoney(stats.total_stock_count);
    document.getElementById('kpiInventoryValue').textContent = formatMoney(stats.inventory_value);
    document.getElementById('kpiExpectedProfit').textContent = formatMoney(stats.expected_profit);
    document.getElementById('kpiLowStock').textContent = stats.low_stock_count || 0;
    document.getElementById('kpiTodaySales').textContent = formatMoney(stats.today_sales_total);
    document.getElementById('kpiTodaySalesCount').textContent = stats.today_sales_count || 0;

    const alertTotal = (stats.low_stock_count || 0) + (stats.expiring_soon_count || 0);
    const alertBadge = document.getElementById('alertBadgeNav');
    if (alertBadge) {
        alertBadge.textContent = alertTotal;
        alertBadge.style.display = alertTotal > 0 ? 'inline-block' : 'none';
    }

    const repCost = document.getElementById('repInventoryCost');
    if (repCost) repCost.textContent = formatMoney(stats.inventory_cost) + " so'm";
    const repVal = document.getElementById('repInventoryValue');
    if (repVal) repVal.textContent = formatMoney(stats.inventory_value) + " so'm";
    const repProf = document.getElementById('repExpectedProfit');
    if (repProf) repProf.textContent = formatMoney(stats.expected_profit) + " so'm";
    const repAll = document.getElementById('repAllSalesTotal');
    if (repAll) repAll.textContent = formatMoney(stats.all_sales_total) + " so'm";
}

async function loadCategories() {
    let cats = [];
    if (!state.isOffline) {
        try {
            cats = await fetch('/api/categories').then(r => r.json());
        } catch (e) {
            state.isOffline = true;
        }
    }

    if (state.isOffline || !cats.length) {
        const meds = JSON.parse(localStorage.getItem('pharmapro_medicines') || JSON.stringify(SEED_MEDICINES));
        cats = Array.from(new Set(meds.map(m => m.category))).sort();
    }

    state.categories = cats;
    let options = '<option value="Barchasi">Barcha Kategoriyalar</option>';
    cats.forEach(c => {
        options += `<option value="${c}">${c}</option>`;
    });

    const catSelect = document.getElementById('categorySelect');
    const posCatSelect = document.getElementById('posCategorySelect');
    if (catSelect) catSelect.innerHTML = options;
    if (posCatSelect) posCatSelect.innerHTML = options;
}

async function loadMedicines() {
    let data = [];
    if (!state.isOffline) {
        try {
            const params = new URLSearchParams();
            if (state.searchQuery) params.append('search', state.searchQuery);
            if (state.selectedCategory && state.selectedCategory !== 'Barchasi') params.append('category', state.selectedCategory);
            if (state.statusFilter && state.statusFilter !== 'all') params.append('status', state.statusFilter);
            if (state.sortBy) params.append('sort_by', state.sortBy);

            data = await fetch(`/api/medicines?${params.toString()}`).then(r => r.json());
        } catch (e) {
            state.isOffline = true;
        }
    }

    if (state.isOffline) {
        data = JSON.parse(localStorage.getItem('pharmapro_medicines') || '[]');

        if (state.searchQuery) {
            const q = state.searchQuery.toLowerCase();
            data = data.filter(m =>
                m.name.toLowerCase().includes(q) ||
                (m.barcode && m.barcode.toLowerCase().includes(q)) ||
                (m.generic_name && m.generic_name.toLowerCase().includes(q)) ||
                (m.manufacturer && m.manufacturer.toLowerCase().includes(q))
            );
        }

        if (state.selectedCategory && state.selectedCategory !== 'Barchasi') {
            data = data.filter(m => m.category === state.selectedCategory);
        }

        const now = new Date();
        if (state.statusFilter === 'in_stock') {
            data = data.filter(m => m.stock > 0);
        } else if (state.statusFilter === 'low_stock') {
            data = data.filter(m => m.stock <= (m.min_stock || 10));
        } else if (state.statusFilter === 'expiring_soon') {
            data = data.filter(m => {
                const diff = (new Date(m.expiry_date) - now) / (1000 * 60 * 60 * 24);
                return diff <= 60;
            });
        } else if (state.statusFilter === 'prescription') {
            data = data.filter(m => m.requires_prescription);
        }

        // Saralash
        if (state.sortBy === 'name_asc') data.sort((a, b) => a.name.localeCompare(b.name));
        else if (state.sortBy === 'name_desc') data.sort((a, b) => b.name.localeCompare(a.name));
        else if (state.sortBy === 'price_asc') data.sort((a, b) => a.sell_price - b.sell_price);
        else if (state.sortBy === 'price_desc') data.sort((a, b) => b.sell_price - a.sell_price);
        else if (state.sortBy === 'stock_desc') data.sort((a, b) => b.stock - a.stock);
        else if (state.sortBy === 'stock_asc') data.sort((a, b) => a.stock - b.stock);
        else if (state.sortBy === 'expiry_asc') data.sort((a, b) => new Date(a.expiry_date) - new Date(b.expiry_date));
    }

    state.medicines = data;
    renderMedicinesTable(data);
    renderPosMedicines();
    populateRefillSelect();
}

function renderMedicinesTable(medicines) {
    const tbody = document.getElementById('medicinesTableBody');
    const countDisplay = document.getElementById('medicinesCountDisplay');
    if (countDisplay) countDisplay.textContent = medicines.length;

    if (!medicines || medicines.length === 0) {
        tbody.innerHTML = `
            <tr>
                <td colspan="9" class="py-12 text-center text-slate-400">
                    <i class="fa-solid fa-box-open text-3xl mb-2 text-slate-300"></i>
                    <p class="font-medium">Hech qanday dori vositasi topilmadi</p>
                    <p class="text-xs text-slate-400 mt-1">Qidiruv so'zini o'zgartiring yoki yangi dori qo'shing</p>
                </td>
            </tr>
        `;
        return;
    }

    const today = new Date();

    const rowsHtml = medicines.map(m => {
        let stockBadge = '';
        if (m.stock <= 0) {
            stockBadge = `<span class="status-badge status-out-stock"><i class="fa-solid fa-circle-xmark"></i> Qolmagan (0)</span>`;
        } else if (m.stock <= (m.min_stock || 10)) {
            stockBadge = `<span class="status-badge status-low-stock"><i class="fa-solid fa-triangle-exclamation"></i> Kam: ${m.stock} dona</span>`;
        } else {
            stockBadge = `<span class="status-badge status-in-stock"><i class="fa-solid fa-check"></i> ${m.stock} dona</span>`;
        }

        const expDate = new Date(m.expiry_date);
        const diffDays = Math.ceil((expDate - today) / (1000 * 60 * 60 * 24));
        let expiryBadge = '';
        if (diffDays < 0) {
            expiryBadge = `<span class="text-xs font-bold text-rose-600 bg-rose-50 dark:bg-rose-950/40 px-2 py-0.5 rounded-md border border-rose-200">Muddati o'tgan!</span>`;
        } else if (diffDays <= 60) {
            expiryBadge = `<span class="text-xs font-semibold text-amber-600 bg-amber-50 dark:bg-amber-950/40 px-2 py-0.5 rounded-md border border-amber-200">${diffDays} kun qoldi</span>`;
        } else {
            expiryBadge = `<span class="text-xs text-slate-500 font-mono">${m.expiry_date}</span>`;
        }

        const markup = m.buy_price > 0 ? Math.round(((m.sell_price - m.buy_price) / m.buy_price) * 100) : 0;

        return `
            <tr class="hover:bg-slate-50/80 dark:hover:bg-slate-700/30 transition-colors">
                <td class="py-3 px-4">
                    <div class="font-bold text-slate-800 dark:text-slate-100 flex items-center gap-1.5">
                        ${m.name}
                        ${m.requires_prescription ? '<span class="text-[10px] px-1.5 py-0.2 rounded bg-purple-100 text-purple-700 dark:bg-purple-900/50 dark:text-purple-300 font-bold" title="Retsept bilan">Rx</span>' : ''}
                    </div>
                    <div class="text-xs text-slate-400 flex items-center gap-2 mt-0.5">
                        ${m.generic_name ? `<span>INN: <i>${m.generic_name}</i></span>` : ''}
                        ${m.barcode ? `<span class="font-mono text-[11px] bg-slate-100 dark:bg-slate-700 px-1.5 py-0.2 rounded"><i class="fa-solid fa-barcode mr-1"></i>${m.barcode}</span>` : ''}
                    </div>
                </td>
                <td class="py-3 px-3">
                    <span class="inline-block px-2 py-0.5 text-xs rounded-md bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300 font-medium">${m.category}</span>
                    <span class="text-xs text-slate-400 block mt-0.5">${m.dosage_form}</span>
                </td>
                <td class="py-3 px-3">
                    <div class="text-xs font-medium text-slate-700 dark:text-slate-300">${m.manufacturer}</div>
                    <div class="text-[11px] text-slate-400">${m.country}</div>
                </td>
                <td class="py-3 px-3 text-right font-mono text-xs text-slate-500">
                    ${formatMoney(m.buy_price)} so'm
                </td>
                <td class="py-3 px-3 text-right">
                    <span class="font-bold text-emerald-600 dark:text-emerald-400 font-mono text-sm">${formatMoney(m.sell_price)}</span>
                    <span class="text-[10px] text-slate-400 block">+${markup}% foyda</span>
                </td>
                <td class="py-3 px-3 text-center">
                    ${stockBadge}
                </td>
                <td class="py-3 px-3 text-center">
                    ${expiryBadge}
                </td>
                <td class="py-3 px-3 text-center">
                    <span class="text-xs font-mono font-bold text-slate-600 dark:text-slate-400 px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800">${m.shelf_location || 'A-1'}</span>
                </td>
                <td class="py-3 px-4 text-center">
                    <div class="flex items-center justify-center gap-1.5">
                        <button onclick="addToCartById(${m.id})" title="Kassa savatiga qo'shish" class="w-8 h-8 rounded-lg bg-emerald-50 dark:bg-emerald-950/40 text-emerald-600 hover:bg-emerald-600 hover:text-white transition-all flex items-center justify-center text-xs">
                            <i class="fa-solid fa-cart-plus"></i>
                        </button>
                        <button onclick="openEditModal(${m.id})" title="Tahrirlash" class="w-8 h-8 rounded-lg bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 hover:bg-blue-600 hover:text-white transition-all flex items-center justify-center text-xs">
                            <i class="fa-solid fa-pen-to-square"></i>
                        </button>
                        <button onclick="confirmDeleteMedicine(${m.id}, '${m.name.replace(/'/g, "\\'")}')" title="O'chirish" class="w-8 h-8 rounded-lg bg-slate-100 dark:bg-slate-700 text-slate-400 hover:bg-rose-600 hover:text-white transition-all flex items-center justify-center text-xs">
                            <i class="fa-solid fa-trash"></i>
                        </button>
                    </div>
                </td>
            </tr>
        `;
    }).join('');

    tbody.innerHTML = rowsHtml;
}

let searchTimer = null;
function handleSearch(val) {
    state.searchQuery = val;
    document.getElementById('clearSearchBtn').classList.toggle('hidden', !val);

    clearTimeout(searchTimer);
    searchTimer = setTimeout(() => {
        loadMedicines();
    }, 250);
}

function clearSearch() {
    const input = document.getElementById('searchInput');
    input.value = '';
    handleSearch('');
    input.focus();
}

function handleCategoryFilter(cat) {
    state.selectedCategory = cat;
    loadMedicines();
}

function handleSort(sort) {
    state.sortBy = sort;
    loadMedicines();
}

function setStatusFilter(status) {
    state.statusFilter = status;
    document.querySelectorAll('.status-filter-btn').forEach(btn => {
        btn.classList.remove('bg-emerald-100', 'dark:bg-emerald-900/60', 'text-emerald-800', 'dark:text-emerald-300');
    });
    event.currentTarget?.classList.add('bg-emerald-100', 'dark:bg-emerald-900/60', 'text-emerald-800', 'dark:text-emerald-300');
    loadMedicines();
}

// ==========================================
// KASSA (POS) FUNKSIYALARI
// ==========================================

function renderPosMedicines() {
    const container = document.getElementById('posMedicinesGrid');
    if (!container) return;

    let filtered = state.medicines;

    if (state.posSearchQuery) {
        const q = state.posSearchQuery.toLowerCase();
        filtered = filtered.filter(m => 
            m.name.toLowerCase().includes(q) ||
            (m.barcode && m.barcode.toLowerCase().includes(q)) ||
            (m.generic_name && m.generic_name.toLowerCase().includes(q))
        );
    }

    if (state.posSelectedCategory && state.posSelectedCategory !== 'Barchasi') {
        filtered = filtered.filter(m => m.category === state.posSelectedCategory);
    }

    if (filtered.length === 0) {
        container.innerHTML = `
            <div class="col-span-full py-12 text-center text-slate-400">
                <i class="fa-solid fa-magnifying-glass text-3xl mb-2 text-slate-300"></i>
                <p class="font-medium">Dori topilmadi</p>
            </div>
        `;
        return;
    }

    container.innerHTML = filtered.map(m => {
        const isOutOfStock = m.stock <= 0;
        return `
            <div onclick="${isOutOfStock ? '' : `addToCartById(${m.id})`}" 
                 class="pos-med-card p-3 rounded-2xl border ${isOutOfStock ? 'opacity-50 cursor-not-allowed bg-slate-100 dark:bg-slate-800/40 border-slate-200' : 'cursor-pointer bg-white dark:bg-slate-800 border-slate-200/80 dark:border-slate-700/80 hover:border-emerald-500'} flex flex-col justify-between">
                <div>
                    <div class="flex items-start justify-between gap-1">
                        <h4 class="font-bold text-sm text-slate-800 dark:text-slate-100 line-clamp-1">${m.name}</h4>
                        <span class="text-[11px] font-mono font-semibold px-1.5 py-0.5 rounded ${m.stock <= (m.min_stock || 10) ? 'bg-amber-100 text-amber-800 dark:bg-amber-900/50 dark:text-amber-300' : 'bg-slate-100 text-slate-600 dark:bg-slate-700 dark:text-slate-300'}">
                            ${m.stock} dona
                        </span>
                    </div>
                    <p class="text-xs text-slate-400 mt-0.5 line-clamp-1">${m.category} • ${m.dosage_form}</p>
                    ${m.barcode ? `<p class="text-[11px] text-slate-400 font-mono mt-0.5"><i class="fa-solid fa-barcode text-[10px]"></i> ${m.barcode}</p>` : ''}
                </div>

                <div class="flex items-center justify-between mt-3 pt-2 border-t border-slate-100 dark:border-slate-700/60">
                    <span class="text-xs text-slate-400 font-medium">Tokcha: ${m.shelf_location || 'A-1'}</span>
                    <span class="text-base font-extrabold text-emerald-600 dark:text-emerald-400 font-mono">${formatMoney(m.sell_price)} so'm</span>
                </div>
            </div>
        `;
    }).join('');
}

function handlePosSearch(val) {
    state.posSearchQuery = val;
    renderPosMedicines();
}

function handlePosCategoryFilter(val) {
    state.posSelectedCategory = val;
    renderPosMedicines();
}

function handleBarcodeEnter(event) {
    if (event.key === 'Enter') {
        event.preventDefault();
        const code = event.target.value.trim();
        if (!code) return;

        const found = state.medicines.find(m => m.barcode === code || m.name.toLowerCase() === code.toLowerCase());
        if (found) {
            addToCart(found);
            event.target.value = '';
            state.posSearchQuery = '';
            renderPosMedicines();
        } else {
            showToast(`Shtrix-kod "${code}" bo'yicha dori topilmadi!`, 'warning');
            playWarningSound();
        }
    }
}

function addToCartById(medId) {
    const med = state.medicines.find(m => m.id === medId);
    if (med) {
        addToCart(med);
    }
}

function addToCart(med) {
    if (med.stock <= 0) {
        showToast(`"${med.name}" zaxirada qolmagan!`, 'warning');
        playWarningSound();
        return;
    }

    const existingIndex = state.cart.findIndex(item => item.medicine.id === med.id);
    if (existingIndex >= 0) {
        const currentQty = state.cart[existingIndex].quantity;
        if (currentQty + 1 > med.stock) {
            showToast(`Zaxirada bor-yo'g'i ${med.stock} dona mavjud!`, 'warning');
            playWarningSound();
            return;
        }
        state.cart[existingIndex].quantity += 1;
    } else {
        state.cart.push({
            medicine: med,
            quantity: 1
        });
    }

    playSuccessSound();
    renderCart();
}

function updateCartQuantity(medId, delta) {
    const index = state.cart.findIndex(item => item.medicine.id === medId);
    if (index === -1) return;

    const item = state.cart[index];
    const newQty = item.quantity + delta;

    if (newQty <= 0) {
        state.cart.splice(index, 1);
    } else if (newQty > item.medicine.stock) {
        showToast(`Zaxirada bor-yo'g'i ${item.medicine.stock} dona mavjud!`, 'warning');
        playWarningSound();
        return;
    } else {
        item.quantity = newQty;
    }

    renderCart();
}

function removeCartItem(medId) {
    state.cart = state.cart.filter(item => item.medicine.id !== medId);
    renderCart();
}

function clearCart() {
    if (state.cart.length === 0) return;
    state.cart = [];
    hideAiInteractionUI();
    renderCart();
}

// ==============================================================================
// 🤖 SUN'IY INTELLEKT: DORI INKOMPATIBILLIGI (O'ZARO NOMUTANOSIBLIGI) NAZORATI
// ==============================================================================

const CLIENT_INTERACTION_RULES = [
    {
        id: "anticoagulant_nsaid",
        group1: ["acetylsalicylic acid", "aspirin", "kardiomagnil", "clopidogrel", "warfarin", "qon suyultiruvchi"],
        group2: ["ibuprofen", "nurofen", "nimesulide", "nimesil", "ketoprofen", "ketonal", "diclofenac", "diklofenak", "analgin", "metamizole"],
        severity: "CRITICAL",
        title: "Ichki qon ketish xavfi (Kritik inkompatibillik)!",
        message: "«Diqqat! Ushbu ikki preparatni birga qabul qilish ichki qon ketish xavfini oshiradi!»",
        description: "Atsetilsalitsil kislotasi / antikoagulyantlar va Nosteroid yallig'lanishga qarshi vositalar (NYAQV) birgalikda oshqozon-ichak shilliq qavatini shikastlaydi va qon ivish tizimini susaytirib, xavfli ichki qon ketishiga sabab bo'lishi mumkin.",
        recommendation: "Preparatlarni bir vaqtda ichmaslik tavsiya etiladi. Xaridorni ogohlantiring va zarur bo'lsa shifokor bilan maslahatlashishni tushuntiring."
    },
    {
        id: "paracetamol_duplication",
        group1: ["paracetamol", "paratsetamol", "efferalgan", "panadol"],
        group2: ["sitramon", "trimol", "antigrippin", "taylol xot", "teraflu", "coldrex", "fervex", "grippoft", "farmatsitron"],
        severity: "WARNING",
        title: "Paratsetamolning xavfli dozasi oshishi (Gepatotoksiklik)!",
        message: "«Diqqat! Tanlangan vositalar tarkibida bir xil faol modda (Paratsetamol) mavjud. Birga qabul qilish jigarni zaharlash xavfini yuzaga keltiradi!»",
        description: "Bir nechta tarkibida paratsetamol bo'lgan preparatlar birgalikda ichilganda sutkalik maksimal doza (4g) oshib ketishi va jigar to'qimalarining og'ir shikastlanishiga olib kelishi mumkin.",
        recommendation: "Xaridorga faqat bitta paratsetamol saqlovchi preparatni qabul qilishni maslahat bering."
    },
    {
        id: "ace_inhibitor_potassium",
        group1: ["captopril", "kaptopril", "enalapril", "lisinopril"],
        group2: ["asparkam", "panangin", "potassium", "kaliy"],
        severity: "WARNING",
        title: "Giperkaliyemiya xavfi!",
        message: "«Diqqat! APF ingibitorlari va Kaliy preparatlari birga qabul qilinganda qonda kaliy xavfli darajada ko'payib, yurak ritmi buzilishiga sabab bo'ladi!»",
        description: "Kaptopril kabi APF ingibitorlari organizmda kaliy chiqarilishini sekinlashtiradi. Kaliy preparatlari bilan birga ichilsa, yurak to'xtashigacha olib keluvchi giperkaliyemiya xavfi tug'iladi.",
        recommendation: "Preparatlar qabulini alohida vaqtga surish yoki kardiolog nazorati ostida dozani qayta ko'rib chiqish lozim."
    },
    {
        id: "steroid_nsaid",
        group1: ["dexamethasone", "deksametazon", "prednisolone", "prednizolon"],
        group2: ["nimesulide", "nimesil", "ketoprofen", "ketonal", "diclofenac", "ibuprofen", "analgin"],
        severity: "CRITICAL",
        title: "Oshqozon yara-eroziyasi xavfi!",
        message: "«Diqqat! Gormonal preparat va NYAQV vositalarini birgalikda ichish oshqozon shilliq qavati yemirilishi va yara paydo bo'lish xavfini 7 barobar oshiradi!»",
        description: "Gidrokortizon/Deksametazon va NYAQV og'riq qoldiruvchilar birgalikda oshqozon himoya shilliq qavatini keskin yemiradi va qonli yaralarni keltirib chiqaradi.",
        recommendation: "Zarurat bo'lsa, qat'iy ravishda oshqozon himoyalovchi proton pompasi ingibitori (Omeprazol) bilan ichilishi shart."
    },
    {
        id: "antibiotic_probiotic",
        group1: ["amoxicillin", "amoksitsillin", "chloramphenicol", "levomitsetin", "azithromycin", "azitromitsin", "ceftriaxone", "tseftriakson"],
        group2: ["lineks", "linex", "bifiform", "lacto", "probiotik"],
        severity: "INFO",
        title: "Dori samaradorligining keskin pasayishi!",
        message: "«Diqqat! Antibiotik probiotik (Lineks) tarkibidagi foydali tirik bakteriyalarni nobud qiladi. Birga ichish samarasizdir!»",
        description: "Antibiotik qabul qilinganda probiotik tarkibidagi tirik bakteriyalar oshqozon-ichakda so'rilishga ulgurmasdan o'ladi.",
        recommendation: "Lineks yoki boshqa probiotiklarni antibiotik ichilgandan kamida 2-3 soat keyin qabul qilishni tushuntiring."
    }
];

function checkLocalInteractions(cartItems) {
    if (!cartItems || cartItems.length < 2) {
        return { has_conflict: false, conflicts_count: 0, highest_severity: "NONE", conflicts: [] };
    }
    const medicines = cartItems.map(it => it.medicine);
    const conflicts = [];

    const matchesKeywords = (med, keywords) => {
        const text = `${med.name || ''} ${med.generic_name || ''} ${med.category || ''}`.toLowerCase();
        return keywords.some(k => text.includes(k.toLowerCase()));
    };

    for (let i = 0; i < medicines.length; i++) {
        for (let j = i + 1; j < medicines.length; j++) {
            const medA = medicines[i];
            const medB = medicines[j];

            for (const rule of CLIENT_INTERACTION_RULES) {
                const match1 = matchesKeywords(medA, rule.group1) && matchesKeywords(medB, rule.group2);
                const match2 = matchesKeywords(medB, rule.group1) && matchesKeywords(medA, rule.group2);

                if (match1 || match2) {
                    conflicts.push({
                        rule_id: rule.id,
                        severity: rule.severity,
                        title: rule.title,
                        message: rule.message,
                        description: rule.description,
                        recommendation: rule.recommendation,
                        medicine_a: { id: medA.id, name: medA.name, generic_name: medA.generic_name || '' },
                        medicine_b: { id: medB.id, name: medB.name, generic_name: medB.generic_name || '' }
                    });
                }
            }
        }
    }

    const hasConflict = conflicts.length > 0;
    let highestSeverity = "NONE";
    if (hasConflict) {
        const severities = conflicts.map(c => c.severity);
        if (severities.includes("CRITICAL")) highestSeverity = "CRITICAL";
        else if (severities.includes("WARNING")) highestSeverity = "WARNING";
        else highestSeverity = "INFO";
    }

    return {
        has_conflict: hasConflict,
        conflicts_count: conflicts.length,
        highest_severity: highestSeverity,
        conflicts: conflicts
    };
}

async function checkDrugInteractionsForCart() {
    const aiBox = document.getElementById('aiInteractionBox');
    const safeBox = document.getElementById('aiSafeBox');
    if (!aiBox || !safeBox) return;

    if (state.cart.length < 2) {
        aiBox.classList.add('hidden');
        safeBox.classList.add('hidden');
        state.activeInteractions = null;
        return;
    }

    // 1. Tezkor mijoz tomondagi tekshiruv (0 ms kechikish)
    const localResult = checkLocalInteractions(state.cart);
    renderAiInteractionUI(localResult);

    // 2. Server orqali rasmiy tekshiruv (agar online bo'lsa)
    if (!state.isOffline) {
        try {
            const resp = await fetch('/api/check-interactions', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ medicine_ids: state.cart.map(it => it.medicine.id) })
            });
            if (resp.ok) {
                const serverResult = await resp.json();
                renderAiInteractionUI(serverResult);
            }
        } catch (e) {
            console.log("AI Server interaction check fallback to local rules");
        }
    }
}

function renderAiInteractionUI(result) {
    const aiBox = document.getElementById('aiInteractionBox');
    const safeBox = document.getElementById('aiSafeBox');
    if (!aiBox || !safeBox) return;

    const hadPriorConflict = state.activeInteractions && state.activeInteractions.has_conflict;
    state.activeInteractions = result;

    if (result && result.has_conflict) {
        safeBox.classList.add('hidden');
        aiBox.classList.remove('hidden');

        // Ovozli ogohlantirish (faqat yangi xavf paydo bo'lganda)
        if (!hadPriorConflict) {
            playWarningSound();
        }

        const countBadge = document.getElementById('aiConflictCountBadge');
        if (countBadge) countBadge.textContent = `${result.conflicts_count} TA XAVF`;

        const msgElem = document.getElementById('aiConflictMessage');
        const primaryConflict = result.conflicts[0];
        if (msgElem && primaryConflict) {
            msgElem.textContent = primaryConflict.message;
        }

        const itemsList = document.getElementById('aiConflictItemsList');
        if (itemsList) {
            itemsList.innerHTML = result.conflicts.map(c => `
                <div class="p-2 rounded-lg bg-white/70 dark:bg-rose-900/30 border border-rose-300 dark:border-rose-800">
                    <div class="flex items-center gap-1 font-bold text-rose-800 dark:text-rose-200">
                        <span class="px-1.5 py-0.5 rounded bg-rose-200 dark:bg-rose-900 text-[10px] uppercase font-mono">${c.severity}</span>
                        <span>${c.medicine_a.name}</span>
                        <i class="fa-solid fa-arrows-left-right text-rose-400 mx-1"></i>
                        <span>${c.medicine_b.name}</span>
                    </div>
                    <p class="text-[11px] text-slate-600 dark:text-slate-300 mt-1">${c.description}</p>
                </div>
            `).join('');
        }
    } else {
        aiBox.classList.add('hidden');
        if (state.cart.length >= 2) {
            safeBox.classList.remove('hidden');
        } else {
            safeBox.classList.add('hidden');
        }
    }
}

function hideAiInteractionUI() {
    const aiBox = document.getElementById('aiInteractionBox');
    const safeBox = document.getElementById('aiSafeBox');
    if (aiBox) aiBox.classList.add('hidden');
    if (safeBox) safeBox.classList.add('hidden');
    state.activeInteractions = null;
    state.checkoutWarningDismissed = false;
}

function openAiDetailsModal() {
    const modal = document.getElementById('aiIncompatibilityModal');
    const content = document.getElementById('aiModalContent');
    if (!modal || !content) return;

    if (!state.activeInteractions || !state.activeInteractions.has_conflict) {
        showToast("Hozircha hech qanday dori nomutanosibligi aniqlanmadi", "info");
        return;
    }

    const conflicts = state.activeInteractions.conflicts;
    content.innerHTML = `
        <div class="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800 text-rose-900 dark:text-rose-100 font-medium">
            <i class="fa-solid fa-circle-exclamation mr-1.5 text-rose-600"></i>
            Kassa savatidagi dorilar tarkibi tahlil qilinganda kliniki xavf aniqlandi. Quyidagi tavsiyalar bilan tanishing va xaridorni ogohlantiring:
        </div>
        ${conflicts.map((c, idx) => `
            <div class="p-4 rounded-xl border-2 border-rose-200 dark:border-rose-800/80 bg-white dark:bg-slate-900 space-y-2">
                <div class="flex items-center justify-between">
                    <span class="text-xs font-bold text-rose-600 dark:text-rose-400 uppercase tracking-wide">
                        #${idx + 1}. ${c.title}
                    </span>
                    <span class="px-2 py-0.5 rounded-full text-[10px] font-bold ${c.severity === 'CRITICAL' ? 'bg-rose-600 text-white' : 'bg-amber-500 text-white'}">
                        ${c.severity}
                    </span>
                </div>
                <div class="text-xs font-semibold text-slate-800 dark:text-slate-100 flex items-center gap-2">
                    <span class="px-2 py-1 rounded bg-slate-100 dark:bg-slate-800 border">${c.medicine_a.name}</span>
                    <i class="fa-solid fa-plus text-rose-500"></i>
                    <span class="px-2 py-1 rounded bg-slate-100 dark:bg-slate-800 border">${c.medicine_b.name}</span>
                </div>
                <div class="p-2.5 rounded-lg bg-slate-50 dark:bg-slate-800/60 text-slate-700 dark:text-slate-300 leading-relaxed text-[11px]">
                    <strong>Xavf mexanizmi:</strong> ${c.description}
                </div>
                <div class="p-2.5 rounded-lg bg-emerald-50 dark:bg-emerald-950/30 text-emerald-800 dark:text-emerald-200 leading-relaxed text-[11px] border border-emerald-200/50">
                    <strong>Klinik tavsiya:</strong> ${c.recommendation}
                </div>
            </div>
        `).join('')}
    `;

    modal.classList.remove('hidden');
}

function closeAiModal() {
    const modal = document.getElementById('aiIncompatibilityModal');
    if (modal) modal.classList.add('hidden');
}

function confirmAiCheckoutWarning() {
    state.checkoutWarningDismissed = true;
    closeAiModal();
    showToast("Xaridor inkompatibillik haqida ogohlantirildi", "info");
    processCheckout();
}

function renderCart() {
    const list = document.getElementById('cartItemsList');
    const badge = document.getElementById('cartBadgeNav');
    const btnCheckout = document.getElementById('btnCheckout');

    const totalCount = state.cart.reduce((sum, it) => sum + it.quantity, 0);
    if (badge) {
        badge.textContent = totalCount;
        badge.style.display = totalCount > 0 ? 'inline-block' : 'none';
    }

    if (state.cart.length === 0) {
        hideAiInteractionUI();
        list.innerHTML = `
            <div class="h-full flex flex-col items-center justify-center text-center text-slate-400 p-6">
                <div class="w-16 h-16 rounded-full bg-slate-100 dark:bg-slate-700/50 flex items-center justify-center text-slate-300 dark:text-slate-500 mb-3 text-2xl">
                    <i class="fa-solid fa-basket-shopping"></i>
                </div>
                <p class="text-sm font-semibold text-slate-600 dark:text-slate-300">Savat hozircha bo'sh</p>
                <p class="text-xs text-slate-400 mt-1">Chapdagi ro'yxatdan dorilarni tanlang yoki shtrix-kodni skanerlang</p>
            </div>
        `;
        if (btnCheckout) btnCheckout.disabled = true;
        calculateCartTotals();
        return;
    }

    if (btnCheckout) btnCheckout.disabled = false;

    list.innerHTML = state.cart.map(item => {
        const m = item.medicine;
        const subtotal = m.sell_price * item.quantity;

        return `
            <div class="p-3 rounded-xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200/60 dark:border-slate-700/60 flex items-center justify-between gap-2">
                <div class="flex-1 min-w-0">
                    <h5 class="text-xs font-bold text-slate-800 dark:text-slate-100 truncate">${m.name}</h5>
                    <p class="text-[11px] text-slate-400 font-mono">${formatMoney(m.sell_price)} x ${item.quantity} = <span class="font-bold text-emerald-600 dark:text-emerald-400">${formatMoney(subtotal)} so'm</span></p>
                </div>
                <div class="flex items-center gap-1.5">
                    <button onclick="updateCartQuantity(${m.id}, -1)" class="w-6 h-6 rounded-md bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 flex items-center justify-center text-slate-600 dark:text-slate-300 hover:bg-slate-100 text-xs font-bold">-</button>
                    <span class="w-7 text-center font-bold text-xs font-mono">${item.quantity}</span>
                    <button onclick="updateCartQuantity(${m.id}, 1)" class="w-6 h-6 rounded-md bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 flex items-center justify-center text-slate-600 dark:text-slate-300 hover:bg-slate-100 text-xs font-bold">+</button>
                    <button onclick="removeCartItem(${m.id})" class="w-6 h-6 rounded-md text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-950/40 flex items-center justify-center text-xs ml-1">
                        <i class="fa-solid fa-xmark"></i>
                    </button>
                </div>
            </div>
        `;
    }).join('');

    calculateCartTotals();
    checkDrugInteractionsForCart();
}

function calculateCartTotals() {
    const rawTotal = state.cart.reduce((sum, it) => sum + (it.medicine.sell_price * it.quantity), 0);
    const discountInput = document.getElementById('cartDiscountInput');
    const discount = Math.max(0, parseFloat(discountInput?.value) || 0);
    state.discountAmount = discount;

    const finalAmount = Math.max(0, rawTotal - discount);
    const finalDisplay = document.getElementById('cartFinalAmount');
    if (finalDisplay) finalDisplay.textContent = formatMoney(finalAmount);

    const paidInput = document.getElementById('cartPaidInput');
    const paidAmount = parseFloat(paidInput?.value) || 0;
    state.paidAmount = paidAmount;

    const changeWrapper = document.getElementById('cashChangeWrapper');
    const changeDisplay = document.getElementById('cartChangeAmount');

    if (paidAmount > finalAmount && finalAmount > 0) {
        changeWrapper.classList.remove('hidden');
        changeDisplay.textContent = formatMoney(paidAmount - finalAmount) + " so'm";
    } else {
        changeWrapper.classList.add('hidden');
    }
}

function setPaymentMethod(method) {
    state.paymentMethod = method;

    document.querySelectorAll('.pay-method-btn').forEach(btn => {
        btn.classList.remove('border-emerald-500', 'bg-emerald-50', 'dark:bg-emerald-950/40', 'text-emerald-700', 'dark:text-emerald-300');
        btn.classList.add('border-slate-200', 'dark:border-slate-700', 'text-slate-600', 'dark:text-slate-300');
    });

    let btnId = 'payBtn-Naqd';
    if (method.includes('Karta')) btnId = 'payBtn-Karta';
    if (method.includes('Click')) btnId = 'payBtn-Online';

    const selectedBtn = document.getElementById(btnId);
    if (selectedBtn) {
        selectedBtn.classList.remove('border-slate-200', 'dark:border-slate-700', 'text-slate-600', 'dark:text-slate-300');
        selectedBtn.classList.add('border-emerald-500', 'bg-emerald-50', 'dark:bg-emerald-950/40', 'text-emerald-700', 'dark:text-emerald-300');
    }

    const cashWrapper = document.getElementById('cashPaidWrapper');
    if (cashWrapper) {
        cashWrapper.style.display = method === 'Naqd' ? 'flex' : 'none';
    }
}

// Savdo to'lovi (Server yoki LocalStorage)
async function processCheckout() {
    if (state.cart.length === 0) return;

    // AI Kritik inkompatibillik nazorati:
    if (state.activeInteractions && state.activeInteractions.highest_severity === 'CRITICAL' && !state.checkoutWarningDismissed) {
        openAiDetailsModal();
        return;
    }

    const btn = document.getElementById('btnCheckout');
    btn.disabled = true;
    btn.innerHTML = `<i class="fa-solid fa-spinner fa-spin"></i><span>To'lanmoqda...</span>`;

    try {
        const checkoutPayload = {
            items: state.cart.map(it => ({
                medicine_id: it.medicine.id,
                quantity: it.quantity
            })),
            discount_amount: state.discountAmount,
            payment_method: state.paymentMethod,
            paid_amount: state.paidAmount || 0,
            cashier_name: 'Farmatsevt'
        };

        let result = null;

        if (!state.isOffline) {
            try {
                const resp = await fetch('/api/sales', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(checkoutPayload)
                });
                if (!resp.ok) {
                    const err = await resp.json();
                    throw new Error(err.detail || 'Sotuv amalga oshmadi');
                }
                result = await resp.json();
            } catch (err) {
                if (err.message && !err.message.includes('fetch')) throw err;
                state.isOffline = true;
            }
        }

        if (state.isOffline) {
            const meds = JSON.parse(localStorage.getItem('pharmapro_medicines') || '[]');
            const sales = JSON.parse(localStorage.getItem('pharmapro_sales') || '[]');

            let total = 0;
            const saleItems = [];

            for (const it of checkoutPayload.items) {
                const med = meds.find(m => m.id === it.medicine_id);
                if (!med) throw new Error('Dori topilmadi');
                if (med.stock < it.quantity) throw new Error(`${med.name} zaxirada yetarli emas`);

                med.stock -= it.quantity;
                const subtotal = med.sell_price * it.quantity;
                total += subtotal;
                saleItems.push({
                    medicine_id: med.id,
                    medicine_name: med.name,
                    quantity: it.quantity,
                    unit_price: med.sell_price,
                    subtotal: subtotal
                });
            }

            const finalAmt = Math.max(0, total - checkoutPayload.discount_amount);
            const paidAmt = checkoutPayload.paid_amount || finalAmt;
            const changeAmt = Math.max(0, paidAmt - finalAmt);

            const receiptNo = `CHK-${new Date().toISOString().slice(0, 10).replace(/-/g, '')}-${String(sales.length + 1).padStart(4, '0')}`;
            result = {
                sale_id: sales.length + 1,
                receipt_number: receiptNo,
                total_amount: total,
                discount_amount: checkoutPayload.discount_amount,
                final_amount: finalAmt,
                paid_amount: paidAmt,
                change_amount: changeAmt,
                payment_method: checkoutPayload.payment_method,
                cashier_name: checkoutPayload.cashier_name,
                created_at: new Date().toLocaleString('uz-UZ'),
                items: saleItems
            };

            sales.unshift(result);
            localStorage.setItem('pharmapro_medicines', JSON.stringify(meds));
            localStorage.setItem('pharmapro_sales', JSON.stringify(sales));
        }

        playSuccessSound();
        showToast(`Sotuv muvaffaqiyatli yakunlandi! Chek: ${result.receipt_number}`, 'success');

        state.cart = [];
        renderCart();
        document.getElementById('cartDiscountInput').value = 0;
        document.getElementById('cartPaidInput').value = '';

        await loadMedicines();
        await loadStats();
        showReceiptModal(result);

    } catch (err) {
        playWarningSound();
        showToast(err.message || 'Sotuv jarayonida xatolik yuz berdi!', 'error');
    } finally {
        btn.disabled = false;
        btn.innerHTML = `<i class="fa-solid fa-print"></i><span>Sotish va Chek Chiqarish</span>`;
    }
}

// Chek modali
function showReceiptModal(receipt) {
    state.currentReceipt = receipt;
    const body = document.getElementById('receiptModalBody');
    const printArea = document.getElementById('receiptPrintArea');

    const itemsHtml = receipt.items.map(it => `
        <div class="flex justify-between py-1 border-b border-dashed border-slate-200 dark:border-slate-700">
            <div>
                <div>${it.medicine_name}</div>
                <div class="text-[10px] text-slate-400">${it.quantity} x ${formatMoney(it.unit_price)}</div>
            </div>
            <div class="font-bold text-right">${formatMoney(it.subtotal)} so'm</div>
        </div>
    `).join('');

    const receiptHtml = `
        <div class="text-center pb-2 border-b border-dashed border-slate-300 dark:border-slate-700">
            <h4 class="font-bold text-base">"SHIFO PHARMA" DORIXONASI</h4>
            <p class="text-[10px] text-slate-400">Toshkent sh., Navoiy ko'chasi 42-uy</p>
            <p class="text-[10px] text-slate-400">Tel: +998 (71) 200-00-00</p>
        </div>
        <div class="text-[11px] py-1 text-slate-500">
            <div>Chek №: <span class="font-bold text-slate-800 dark:text-slate-100">${receipt.receipt_number}</span></div>
            <div>Sana: ${receipt.created_at}</div>
            <div>Kassir: ${receipt.cashier_name}</div>
        </div>
        <div class="py-1">
            ${itemsHtml}
        </div>
        <div class="pt-2 border-t border-dashed border-slate-300 dark:border-slate-700 space-y-1 text-xs">
            ${receipt.discount_amount > 0 ? `<div class="flex justify-between text-slate-400"><span>Chegirma:</span> <span>-${formatMoney(receipt.discount_amount)} so'm</span></div>` : ''}
            <div class="flex justify-between font-extrabold text-sm">
                <span>JAMI:</span>
                <span class="text-emerald-600">${formatMoney(receipt.final_amount)} so'm</span>
            </div>
            <div class="flex justify-between text-[11px] text-slate-500">
                <span>To'lov shakli:</span>
                <span>${receipt.payment_method}</span>
            </div>
            ${receipt.payment_method === 'Naqd' && receipt.change_amount > 0 ? `
                <div class="flex justify-between text-[11px]">
                    <span>Berildi:</span>
                    <span>${formatMoney(receipt.paid_amount)} so'm</span>
                </div>
                <div class="flex justify-between text-[11px] font-bold text-emerald-600">
                    <span>Qaytim:</span>
                    <span>${formatMoney(receipt.change_amount)} so'm</span>
                </div>
            ` : ''}
        </div>
        <div class="text-center pt-3 text-[10px] text-slate-400 border-t border-dashed border-slate-200 mt-2">
            <p>Xaridingiz uchun rahmat!</p>
            <p>Salomat bo'ling!</p>
        </div>
    `;

    body.innerHTML = receiptHtml;
    printArea.innerHTML = receiptHtml;

    document.getElementById('receiptModal').classList.remove('hidden');
}

function closeReceiptModal() {
    document.getElementById('receiptModal').classList.add('hidden');
}

function printCurrentReceipt() {
    window.print();
}

// ==========================================
// KIRIM VA YANGI DORI FUNKSIYALARI
// ==========================================

function populateRefillSelect() {
    const select = document.getElementById('refillMedicineSelect');
    if (!select) return;

    let options = '<option value="">-- Dorini tanlang --</option>';
    state.medicines.forEach(m => {
        options += `<option value="${m.id}">${m.name} (Zaxirada: ${m.stock} dona)</option>`;
    });
    select.innerHTML = options;
}

function handleRefillMedicineChange(medId) {
    const details = document.getElementById('refillCurrentDetails');
    if (!medId) {
        details.classList.add('hidden');
        return;
    }

    const med = state.medicines.find(m => m.id === parseInt(medId));
    if (med) {
        details.classList.remove('hidden');
        document.getElementById('refillCurrentStock').textContent = `${med.stock} dona`;
        document.getElementById('refillCurrentBuyPrice').textContent = `${formatMoney(med.buy_price)} so'm`;
        document.getElementById('refillCurrentSellPrice').textContent = `${formatMoney(med.sell_price)} so'm`;

        document.getElementById('refillBuyPrice').value = med.buy_price;
        document.getElementById('refillSellPrice').value = med.sell_price;
    }
}

async function handleRefillSubmit(e) {
    e.preventDefault();
    const medId = parseInt(document.getElementById('refillMedicineSelect').value);
    const qty = parseInt(document.getElementById('refillQuantity').value);
    const buyPrice = document.getElementById('refillBuyPrice').value ? parseFloat(document.getElementById('refillBuyPrice').value) : null;
    const sellPrice = document.getElementById('refillSellPrice').value ? parseFloat(document.getElementById('refillSellPrice').value) : null;
    const note = document.getElementById('refillNote').value;

    try {
        if (!state.isOffline) {
            try {
                const resp = await fetch(`/api/medicines/${medId}/stock`, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ quantity: qty, buy_price: buyPrice, sell_price: sellPrice, note: note })
                });
                if (!resp.ok) throw new Error('Kirim xatoligi');
            } catch (err) {
                state.isOffline = true;
            }
        }

        if (state.isOffline) {
            const meds = JSON.parse(localStorage.getItem('pharmapro_medicines') || '[]');
            const med = meds.find(m => m.id === medId);
            if (med) {
                med.stock += qty;
                if (buyPrice !== null) med.buy_price = buyPrice;
                if (sellPrice !== null) med.sell_price = sellPrice;
                localStorage.setItem('pharmapro_medicines', JSON.stringify(meds));
            }
        }

        playSuccessSound();
        showToast('Zaxira muvaffaqiyatli to\'ldirildi!', 'success');
        document.getElementById('refillStockForm').reset();
        document.getElementById('refillCurrentDetails').classList.add('hidden');

        await loadMedicines();
        await loadStats();
    } catch (err) {
        showToast(err.message || 'Xatolik yuz berdi', 'error');
    }
}

async function handleNewMedicineSubmit(e) {
    e.preventDefault();

    const payload = {
        id: Date.now(),
        name: document.getElementById('newMedName').value,
        barcode: document.getElementById('newMedBarcode').value || null,
        generic_name: document.getElementById('newMedGeneric').value || '',
        category: document.getElementById('newMedCategory').value,
        dosage_form: document.getElementById('newMedForm').value,
        manufacturer: document.getElementById('newMedManufacturer').value,
        country: document.getElementById('newMedCountry').value,
        buy_price: parseFloat(document.getElementById('newMedBuyPrice').value),
        sell_price: parseFloat(document.getElementById('newMedSellPrice').value),
        stock: parseInt(document.getElementById('newMedStock').value),
        min_stock: 10,
        expiry_date: document.getElementById('newMedExpiry').value,
        shelf_location: document.getElementById('newMedShelf').value || 'A-1',
        requires_prescription: document.getElementById('newMedPrescription').checked ? 1 : 0,
        instructions: document.getElementById('newMedInstructions').value || ''
    };

    try {
        if (!state.isOffline) {
            try {
                const resp = await fetch('/api/medicines', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(payload)
                });
                if (!resp.ok) {
                    const err = await resp.json();
                    throw new Error(err.detail || 'Qo\'shish xatosi');
                }
            } catch (err) {
                if (err.message && !err.message.includes('fetch')) throw err;
                state.isOffline = true;
            }
        }

        if (state.isOffline) {
            const meds = JSON.parse(localStorage.getItem('pharmapro_medicines') || '[]');
            meds.push(payload);
            localStorage.setItem('pharmapro_medicines', JSON.stringify(meds));
        }

        playSuccessSound();
        showToast('Yangi dori vositasi muvaffaqiyatli qo\'shildi!', 'success');
        document.getElementById('newMedicineForm').reset();

        await loadMedicines();
        await loadCategories();
        await loadStats();

        switchTab('baza');
    } catch (err) {
        showToast(err.message || 'Dori qo\'shishda xatolik', 'error');
    }
}

function openAddMedicineModal() {
    switchTab('kirim');
    setTimeout(() => {
        document.getElementById('newMedName')?.focus();
    }, 100);
}

// ==========================================
// TAHRIRLASH VA O'CHIRISH FUNKSIYALARI
// ==========================================

function openEditModal(medId) {
    const med = state.medicines.find(m => m.id === medId);
    if (!med) return;

    document.getElementById('editMedId').value = med.id;
    document.getElementById('editMedName').value = med.name;
    document.getElementById('editMedBarcode').value = med.barcode || '';
    document.getElementById('editMedGeneric').value = med.generic_name || '';
    document.getElementById('editMedCategory').value = med.category;
    document.getElementById('editMedForm').value = med.dosage_form;
    document.getElementById('editMedManufacturer').value = med.manufacturer;
    document.getElementById('editMedCountry').value = med.country;
    document.getElementById('editMedBuyPrice').value = med.buy_price;
    document.getElementById('editMedSellPrice').value = med.sell_price;
    document.getElementById('editMedStock').value = med.stock;
    document.getElementById('editMedMinStock').value = med.min_stock;
    document.getElementById('editMedExpiry').value = med.expiry_date;
    document.getElementById('editMedShelf').value = med.shelf_location || 'A-1';
    document.getElementById('editMedPrescription').checked = !!med.requires_prescription;

    document.getElementById('editModal').classList.remove('hidden');
}

function closeEditModal() {
    document.getElementById('editModal').classList.add('hidden');
}

async function handleEditSubmit(e) {
    e.preventDefault();
    const medId = parseInt(document.getElementById('editMedId').value);

    const payload = {
        name: document.getElementById('editMedName').value,
        barcode: document.getElementById('editMedBarcode').value || null,
        generic_name: document.getElementById('editMedGeneric').value || '',
        category: document.getElementById('editMedCategory').value,
        dosage_form: document.getElementById('editMedForm').value,
        manufacturer: document.getElementById('editMedManufacturer').value,
        country: document.getElementById('editMedCountry').value,
        buy_price: parseFloat(document.getElementById('editMedBuyPrice').value),
        sell_price: parseFloat(document.getElementById('editMedSellPrice').value),
        stock: parseInt(document.getElementById('editMedStock').value),
        min_stock: parseInt(document.getElementById('editMedMinStock').value),
        expiry_date: document.getElementById('editMedExpiry').value,
        shelf_location: document.getElementById('editMedShelf').value,
        requires_prescription: document.getElementById('editMedPrescription').checked ? 1 : 0
    };

    try {
        if (!state.isOffline) {
            try {
                const resp = await fetch(`/api/medicines/${medId}`, {
                    method: 'PUT',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(payload)
                });
                if (!resp.ok) throw new Error('Tahrirlash xatoligi');
            } catch (err) {
                state.isOffline = true;
            }
        }

        if (state.isOffline) {
            const meds = JSON.parse(localStorage.getItem('pharmapro_medicines') || '[]');
            const idx = meds.findIndex(m => m.id === medId);
            if (idx !== -1) {
                meds[idx] = { ...meds[idx], ...payload };
                localStorage.setItem('pharmapro_medicines', JSON.stringify(meds));
            }
        }

        playSuccessSound();
        showToast('Dori ma\'lumotlari yangilandi!', 'success');
        closeEditModal();

        await loadMedicines();
        await loadStats();
    } catch (err) {
        showToast(err.message || 'Tahrirlashda xatolik', 'error');
    }
}

async function confirmDeleteMedicine(medId, name) {
    if (confirm(`Haqiqatan ham "${name}" dorisini bazadan butunlay o'chirmoqchimisiz?`)) {
        try {
            if (!state.isOffline) {
                try {
                    await fetch(`/api/medicines/${medId}`, { method: 'DELETE' });
                } catch (e) {
                    state.isOffline = true;
                }
            }

            if (state.isOffline) {
                let meds = JSON.parse(localStorage.getItem('pharmapro_medicines') || '[]');
                meds = meds.filter(m => m.id !== medId);
                localStorage.setItem('pharmapro_medicines', JSON.stringify(meds));
            }

            playSuccessSound();
            showToast('Dori muvaffaqiyatli o\'chirildi', 'success');

            state.cart = state.cart.filter(it => it.medicine.id !== medId);
            renderCart();

            await loadMedicines();
            await loadStats();
        } catch (err) {
            showToast('O\'chirishda xatolik yuz berdi', 'error');
        }
    }
}

// ==========================================
// HISOBOTLAR VA TARIX
// ==========================================

async function loadSalesHistory() {
    const tbody = document.getElementById('salesHistoryTableBody');
    if (!tbody) return;

    let sales = [];
    if (!state.isOffline) {
        try {
            sales = await fetch('/api/sales?limit=50').then(r => r.json());
        } catch (e) {
            state.isOffline = true;
        }
    }

    if (state.isOffline) {
        sales = JSON.parse(localStorage.getItem('pharmapro_sales') || '[]');
    }

    state.salesHistory = sales;

    if (!sales || sales.length === 0) {
        tbody.innerHTML = `
            <tr>
                <td colspan="7" class="py-8 text-center text-slate-400">Hozircha sotuvlar amalga oshirilmagan</td>
            </tr>
        `;
        return;
    }

    tbody.innerHTML = sales.map(s => `
        <tr class="hover:bg-slate-50 dark:hover:bg-slate-700/30">
            <td class="py-3 px-4 font-mono font-bold text-slate-800 dark:text-slate-100">${s.receipt_number}</td>
            <td class="py-3 px-3 text-xs text-slate-500">${s.created_at}</td>
            <td class="py-3 px-3 text-center"><span class="px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-700 text-xs">${s.items?.length || s.items_count || 1} xil</span></td>
            <td class="py-3 px-3 text-right font-mono font-bold text-emerald-600">${formatMoney(s.final_amount)} so'm</td>
            <td class="py-3 px-3 text-xs"><span class="px-2 py-0.5 rounded-full bg-blue-50 text-blue-700 border border-blue-200">${s.payment_method}</span></td>
            <td class="py-3 px-3 text-xs text-slate-500">${s.cashier_name}</td>
            <td class="py-3 px-4 text-center">
                <button onclick="viewPastReceipt(${s.sale_id || s.id})" class="px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-emerald-600 hover:text-white text-xs font-semibold transition-colors">
                    <i class="fa-solid fa-eye mr-1"></i> Chek
                </button>
            </td>
        </tr>
    `).join('');
}

async function viewPastReceipt(saleId) {
    let details = null;
    if (!state.isOffline) {
        try {
            details = await fetch(`/api/sales/${saleId}`).then(r => r.json());
        } catch (e) {
            state.isOffline = true;
        }
    }

    if (state.isOffline || !details) {
        const sales = JSON.parse(localStorage.getItem('pharmapro_sales') || '[]');
        details = sales.find(s => (s.sale_id || s.id) === saleId);
    }

    if (details) {
        showReceiptModal(details);
    } else {
        showToast('Chek ma\'lumotini yuklab bo\'lmadi', 'error');
    }
}

// ==========================================
// OGOHLANTIRISHLAR (ALERTS)
// ==========================================

function renderAlertsTables() {
    const lowStockTbody = document.getElementById('lowStockTableBody');
    const expiringTbody = document.getElementById('expiringTableBody');
    const today = new Date();

    const lowStockMeds = state.medicines.filter(m => m.stock <= (m.min_stock || 10));
    if (lowStockMeds.length === 0) {
        lowStockTbody.innerHTML = `<tr><td colspan="6" class="py-6 text-center text-emerald-600 font-semibold"><i class="fa-solid fa-check-circle mr-1"></i> Barcha dorilar zaxirasi yetarli darajada!</td></tr>`;
    } else {
        lowStockTbody.innerHTML = lowStockMeds.map(m => `
            <tr class="hover:bg-amber-50/40 dark:hover:bg-amber-950/20">
                <td class="py-2.5 px-3 font-bold">${m.name}</td>
                <td class="py-2.5 px-3 text-xs text-slate-500">${m.category}</td>
                <td class="py-2.5 px-3 text-center font-bold text-amber-600 font-mono">${m.stock} dona</td>
                <td class="py-2.5 px-3 text-center text-xs text-slate-400 font-mono">${m.min_stock || 10} dona</td>
                <td class="py-2.5 px-3 text-center text-xs font-mono font-bold">${m.shelf_location || 'A-1'}</td>
                <td class="py-2.5 px-3 text-center">
                    <button onclick="quickRefillFromAlert(${m.id})" class="px-2.5 py-1 rounded-lg bg-blue-600 text-white text-xs font-semibold hover:bg-blue-700">
                        <i class="fa-solid fa-plus mr-1"></i> Kirim qilish
                    </button>
                </td>
            </tr>
        `).join('');
    }

    const expiringMeds = state.medicines.filter(m => {
        const expDate = new Date(m.expiry_date);
        const diffDays = Math.ceil((expDate - today) / (1000 * 60 * 60 * 24));
        return diffDays <= 60;
    }).sort((a, b) => new Date(a.expiry_date) - new Date(b.expiry_date));

    if (expiringMeds.length === 0) {
        expiringTbody.innerHTML = `<tr><td colspan="5" class="py-6 text-center text-emerald-600 font-semibold"><i class="fa-solid fa-check-circle mr-1"></i> Muddati o'tish arafasidagi dorilar yo'q!</td></tr>`;
    } else {
        expiringTbody.innerHTML = expiringMeds.map(m => {
            const expDate = new Date(m.expiry_date);
            const diffDays = Math.ceil((expDate - today) / (1000 * 60 * 60 * 24));
            let badge = '';
            if (diffDays < 0) {
                badge = `<span class="text-xs font-bold text-rose-600 bg-rose-100 px-2 py-0.5 rounded">Muddati o'tgan! (${Math.abs(diffDays)} kun oldin)</span>`;
            } else {
                badge = `<span class="text-xs font-bold text-amber-600 bg-amber-100 px-2 py-0.5 rounded">${diffDays} kun qoldi</span>`;
            }

            return `
                <tr class="hover:bg-rose-50/40 dark:hover:bg-rose-950/20">
                    <td class="py-2.5 px-3 font-bold">${m.name}</td>
                    <td class="py-2.5 px-3 font-mono text-xs">${m.expiry_date}</td>
                    <td class="py-2.5 px-3 text-center">${badge}</td>
                    <td class="py-2.5 px-3 text-center font-bold font-mono">${m.stock} dona</td>
                    <td class="py-2.5 px-3 text-right font-mono text-xs font-semibold">${formatMoney(m.buy_price * m.stock)} so'm</td>
                </tr>
            `;
        }).join('');
    }
}

function quickRefillFromAlert(medId) {
    switchTab('kirim');
    const select = document.getElementById('refillMedicineSelect');
    if (select) {
        select.value = medId;
        handleRefillMedicineChange(medId);
        document.getElementById('refillQuantity')?.focus();
    }
}

// ==========================================
// TOAST BILDIRISHNOMALARI
// ==========================================

function showToast(message, type = 'info') {
    const container = document.getElementById('toastContainer');
    if (!container) return;

    const toast = document.createElement('div');
    toast.className = `px-4 py-3 rounded-xl shadow-xl text-white text-xs font-semibold flex items-center gap-2 transform transition-all duration-300 translate-y-2 opacity-0 pointer-events-auto max-w-sm ${
        type === 'success' ? 'bg-emerald-600' :
        type === 'error' ? 'bg-rose-600' :
        type === 'warning' ? 'bg-amber-600' : 'bg-slate-800'
    }`;

    const icon = 
        type === 'success' ? 'fa-circle-check' :
        type === 'error' ? 'fa-circle-exclamation' :
        type === 'warning' ? 'fa-triangle-exclamation' : 'fa-info-circle';

    toast.innerHTML = `
        <i class="fa-solid ${icon} text-sm"></i>
        <span class="flex-1">${message}</span>
        <button onclick="this.parentElement.remove()" class="text-white/80 hover:text-white ml-2">
            <i class="fa-solid fa-xmark"></i>
        </button>
    `;

    container.appendChild(toast);

    setTimeout(() => {
        toast.classList.remove('translate-y-2', 'opacity-0');
    }, 10);

    setTimeout(() => {
        toast.classList.add('opacity-0', 'translate-y-2');
        setTimeout(() => toast.remove(), 300);
    }, 4000);
}
