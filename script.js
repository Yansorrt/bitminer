/* ============================================================
   NEON MINER v4 — исправлены покупки улучшений и ферм
   ============================================================ */

const SAVE_KEY = 'neonMiner_v4_save';
const SAVE_INTERVAL = 5000;

// ========== КАТАЛОГ МАГАЗИНА ==========
const SHOP_ITEMS = [
    { id: 'boost2x', name: 'Буст 2x на 2 мин', desc: 'Удваивает весь доход на 2 минуты', icon: '⚡', price: 500, category: 'boosts', type: 'timedBoost', duration: 120000, multiplier: 2 },
    { id: 'boost5x', name: 'Мега-буст 5x на 1 мин', desc: 'Пятикратный доход на 60 секунд', icon: '🔥', price: 2500, category: 'boosts', type: 'timedBoost', duration: 60000, multiplier: 5 },
    { id: 'clickStorm', name: 'Клик-шторм', desc: 'Каждый клик даёт x10 на 30 секунд', icon: '🌪️', price: 1000, category: 'boosts', type: 'clickBoost', duration: 30000, multiplier: 10 },
    { id: 'instantCash', name: 'Мгновенный кэш', desc: 'Моментально даёт 10% от текущего баланса', icon: '💸', price: 800, category: 'boosts', type: 'instantCash', percent: 0.1 },

    { id: 'permMult1', name: 'Множитель дохода I', desc: 'Постоянно +10% ко всему доходу', icon: '📈', price: 5000, category: 'multipliers', type: 'permanentMult', value: 0.1 },
    { id: 'permMult2', name: 'Множитель дохода II', desc: 'Постоянно +25% ко всему доходу', icon: '📊', price: 25000, category: 'multipliers', type: 'permanentMult', value: 0.25 },
    { id: 'permMult3', name: 'Множитель дохода III', desc: 'Постоянно +50% ко всему доходу', icon: '🚀', price: 100000, category: 'multipliers', type: 'permanentMult', value: 0.5 },
    { id: 'clickMult', name: 'Усиление клика', desc: '+100% к силе клика навсегда', icon: '👆', price: 15000, category: 'multipliers', type: 'clickMult', value: 1 },
    { id: 'farmMult', name: 'Усиление ферм', desc: '+100% к доходу ферм навсегда', icon: '🏭', price: 30000, category: 'multipliers', type: 'farmMult', value: 1 },

    { id: 'skin_gold', name: 'Золотая кнопка', desc: 'Золотое свечение кнопки майнинга', icon: '🥇', price: 3000, category: 'skins', type: 'skin', skin: 'gold' },
    { id: 'skin_red', name: 'Красный неон', desc: 'Агрессивный красный стиль', icon: '🔴', price: 5000, category: 'skins', type: 'skin', skin: 'red' },
    { id: 'skin_green', name: 'Матрица', desc: 'Зелёный хакерский стиль', icon: '🟢', price: 7000, category: 'skins', type: 'skin', skin: 'green' },
    { id: 'skin_rainbow', name: 'Радужная кнопка', desc: 'Легендарный переливающийся скин', icon: '🌈', price: 50000, category: 'skins', type: 'skin', skin: 'rainbow' },

    { id: 'autoClicker', name: 'Авто-кликер', desc: 'Автоматически кликает 1 раз/сек', icon: '🤖', price: 20000, category: 'special', type: 'autoClicker' },
    { id: 'luckCharm', name: 'Талисман удачи', desc: '+5% к силе клика за каждое достижение', icon: '🍀', price: 15000, category: 'special', type: 'luckCharm' },
    { id: 'offlineMaster', name: 'Мастер оффлайна', desc: 'Оффлайн-доход до 8 часов вместо 2', icon: '💤', price: 10000, category: 'special', type: 'offlineMaster' },
    { id: 'critChance', name: 'Критический клик', desc: '15% шанс двойного клика', icon: '💥', price: 25000, category: 'special', type: 'critChance' },
];

// ========== ДЕФОЛТНОЕ СОСТОЯНИЕ ==========
function getDefaultState() {
    return {
        balance: 0,
        totalClicks: 0,
        totalEarned: 0,
        totalEarnedAllTime: 0,
        playTime: 0,
        prestigeLevel: 0,
        prestigePoints: 0,
        clickUpgrades: [
            { id: 'pickaxe', name: 'Кибер-кирка', desc: '+1 NEON за клик', baseCost: 10, costMult: 1.15, effect: 1, owned: 0, icon: '⛏️' },
            { id: 'gpu', name: 'Нейро-GPU', desc: '+5 NEON за клик', baseCost: 100, costMult: 1.18, effect: 5, owned: 0, icon: '🖥️' },
            { id: 'quantum', name: 'Квантовый чип', desc: '+25 NEON за клик', baseCost: 1000, costMult: 1.22, effect: 25, owned: 0, icon: '⚛️' },
            { id: 'ai', name: 'ИИ-майнер', desc: '+150 NEON за клик', baseCost: 12000, costMult: 1.28, effect: 150, owned: 0, icon: '🤖' },
            { id: 'singularity', name: 'Сингулярность', desc: '+1000 NEON за клик', baseCost: 150000, costMult: 1.35, effect: 1000, owned: 0, icon: '🌌' },
        ],
        farms: [
            { id: 'rig', name: 'Майнинг-риг', desc: '+1 NEON/сек', baseCost: 50, costMult: 1.16, effect: 1, owned: 0, icon: '🖲️' },
            { id: 'farm', name: 'Ферма видеокарт', desc: '+8 NEON/сек', baseCost: 500, costMult: 1.19, effect: 8, owned: 0, icon: '🏭' },
            { id: 'datacenter', name: 'Дата-центр', desc: '+50 NEON/сек', baseCost: 5000, costMult: 1.24, effect: 50, owned: 0, icon: '🏢' },
            { id: 'orbital', name: 'Орбитальная станция', desc: '+400 NEON/сек', baseCost: 60000, costMult: 1.30, effect: 400, owned: 0, icon: '🛰️' },
            { id: 'dyson', name: 'Сфера Дайсона', desc: '+3000 NEON/сек', baseCost: 800000, costMult: 1.35, effect: 3000, owned: 0, icon: '☀️' },
        ],
        achievements: [],
        purchasedItems: [],
        activeBoosts: [],
        currentSkin: 'default',
        settings: { sound: true, bgParticles: true, autoSave: true },
        boostActive: false,
        boostEndTime: 0,
        lastBoostTime: 0,
        lastSave: Date.now(),
    };
}

// ========== ДОСТИЖЕНИЯ ==========
const ACHIEVEMENTS = [
    { id: 'first_click', name: 'Первый клик', desc: 'Сделай первый клик', icon: '👆', check: (s) => s.totalClicks >= 1 },
    { id: 'clicks_100', name: 'Кликер-новичок', desc: '100 кликов', icon: '💪', check: (s) => s.totalClicks >= 100 },
    { id: 'clicks_1000', name: 'Кликер-про', desc: '1000 кликов', icon: '🔥', check: (s) => s.totalClicks >= 1000 },
    { id: 'clicks_10000', name: 'Кликер-легенда', desc: '10000 кликов', icon: '👑', check: (s) => s.totalClicks >= 10000 },
    { id: 'balance_100', name: 'Первая сотня', desc: 'Накопи 100 NEON', icon: '💵', check: (s) => s.balance >= 100 },
    { id: 'balance_1k', name: 'Тысячник', desc: 'Накопи 1000 NEON', icon: '💰', check: (s) => s.balance >= 1000 },
    { id: 'balance_10k', name: 'Крипто-магнат', desc: 'Накопи 10000 NEON', icon: '💎', check: (s) => s.balance >= 10000 },
    { id: 'balance_1m', name: 'Миллионер', desc: 'Накопи 1M NEON', icon: '🏆', check: (s) => s.balance >= 1e6 },
    { id: 'first_farm', name: 'Фермер', desc: 'Купи первую ферму', icon: '🏭', check: (s) => s.farms.some(f => f.owned > 0) },
    { id: 'first_upgrade', name: 'Апгрейд', desc: 'Купи первое улучшение клика', icon: '⚡', check: (s) => s.clickUpgrades.some(u => u.owned > 0) },
    { id: 'first_shop', name: 'Шопоголик', desc: 'Купи первый товар в магазине', icon: '🛒', check: (s) => s.purchasedItems.length > 0 },
    { id: 'shop_5', name: 'Коллекционер', desc: 'Купи 5 товаров в магазине', icon: '🎁', check: (s) => s.purchasedItems.length >= 5 },
    { id: 'perSecond_100', name: 'Поток дохода', desc: '100 NEON/сек', icon: '🌊', check: (s) => getPerSecond(s) >= 100 },
    { id: 'perSecond_10k', name: 'Завод', desc: '10000 NEON/сек', icon: '🏗️', check: (s) => getPerSecond(s) >= 10000 },
    { id: 'prestige_1', name: 'Перерождение', desc: 'Сделай первый престиж', icon: '✦', check: (s) => s.prestigeLevel >= 1 },
    { id: 'prestige_5', name: 'Мастер престижа', desc: '5 уровней престижа', icon: '🌟', check: (s) => s.prestigeLevel >= 5 },
    { id: 'prestige_10', name: 'Бессмертный', desc: '10 уровней престижа', icon: '♾️', check: (s) => s.prestigeLevel >= 10 },
];

let state = getDefaultState();
let boostTimer = null;
let currentShopCat = 'boosts';

const el = {};
function cacheDOM() {
    el.balance = document.getElementById('balance');
    el.clickValue = document.getElementById('clickValue');
    el.perSecond = document.getElementById('perSecond');
    el.totalClicks = document.getElementById('totalClicks');
    el.prestigeBonus = document.getElementById('prestigeBonus');
    el.prestigeLevel = document.getElementById('prestigeLevel');
    el.clickBtn = document.getElementById('clickBtn');
    el.clickUpgrades = document.getElementById('clickUpgrades');
    el.farmUpgrades = document.getElementById('farmUpgrades');
    el.cryptoIcon = document.getElementById('cryptoIcon');
    el.boostBtn = document.getElementById('boostBtn');
    el.boostText = document.getElementById('boostText');
    el.pLevel = document.getElementById('pLevel');
    el.pMultiplier = document.getElementById('pMultiplier');
    el.pCores = document.getElementById('pCores');
    el.prestigeBtn = document.getElementById('prestigeBtn');
    el.achievementsList = document.getElementById('achievementsList');
    el.statsGrid = document.getElementById('statsGrid');
    el.toastContainer = document.getElementById('toastContainer');
    el.floatContainer = document.getElementById('floatContainer');
    el.balanceDisplay = document.querySelector('.balance-display');
    el.bgCanvas = document.getElementById('bgCanvas');
    el.shopList = document.getElementById('shopList');
}

// ========== УТИЛИТЫ ==========
function formatNumber(num) {
    if (num >= 1e15) return (num / 1e15).toFixed(2) + 'Qa';
    if (num >= 1e12) return (num / 1e12).toFixed(2) + 'T';
    if (num >= 1e9) return (num / 1e9).toFixed(2) + 'B';
    if (num >= 1e6) return (num / 1e6).toFixed(2) + 'M';
    if (num >= 1e3) return (num / 1e3).toFixed(2) + 'K';
    return Math.floor(num).toString();
}
function formatTime(ms) {
    const s = Math.floor(ms / 1000);
    const h = Math.floor(s / 3600);
    const m = Math.floor((s % 3600) / 60);
    const sec = s % 60;
    if (h > 0) return `${h}ч ${m}м`;
    if (m > 0) return `${m}м ${sec}с`;
    return `${sec}с`;
}
function getCost(upgrade) {
    return Math.floor(upgrade.baseCost * Math.pow(upgrade.costMult, upgrade.owned));
}
function getPrestigeMultiplier(s = state) {
    return 1 + s.prestigeLevel * 0.25;
}
function getShopMultiplier(s = state) {
    let mult = 1;
    s.purchasedItems.forEach(id => {
        const item = SHOP_ITEMS.find(i => i.id === id);
        if (item && item.type === 'permanentMult') mult += item.value;
    });
    return mult;
}
function getActiveBoostMultiplier(s = state) {
    let mult = 1;
    const now = Date.now();
    s.activeBoosts.forEach(b => {
        if (b.endTime > now && b.type === 'timedBoost') mult *= b.multiplier;
    });
    return mult;
}
function getClickPower(s = state) {
    let power = 1;
    s.clickUpgrades.forEach(u => power += u.effect * u.owned);
    s.purchasedItems.forEach(id => {
        const item = SHOP_ITEMS.find(i => i.id === id);
        if (item?.type === 'clickMult') power *= (1 + item.value);
    });
    if (s.purchasedItems.includes('luckCharm')) {
        power *= (1 + s.achievements.length * 0.05);
    }
    const now = Date.now();
    s.activeBoosts.forEach(b => {
        if (b.endTime > now && b.type === 'clickBoost') power *= b.multiplier;
    });
    return power * getPrestigeMultiplier(s) * getShopMultiplier(s);
}
function getPerSecond(s = state) {
    let ps = 0;
    s.farms.forEach(f => ps += f.effect * f.owned);
    s.purchasedItems.forEach(id => {
        const item = SHOP_ITEMS.find(i => i.id === id);
        if (item?.type === 'farmMult') ps *= (1 + item.value);
    });
    return ps * getPrestigeMultiplier(s) * getShopMultiplier(s) * getActiveBoostMultiplier(s);
}

// ========== ЗВУКИ ==========
let audioCtx = null;
function playSound(type) {
    if (!state.settings.sound) return;
    try {
        if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.connect(gain); gain.connect(audioCtx.destination);
        const now = audioCtx.currentTime;
        if (type === 'click') {
            osc.type = 'triangle';
            osc.frequency.setValueAtTime(600 + Math.random() * 200, now);
            osc.frequency.exponentialRampToValueAtTime(300, now + 0.08);
            gain.gain.setValueAtTime(0.08, now);
            gain.gain.exponentialRampToValueAtTime(0.001, now + 0.1);
            osc.start(now); osc.stop(now + 0.1);
        } else if (type === 'buy') {
            osc.type = 'sine';
            osc.frequency.setValueAtTime(400, now);
            osc.frequency.exponentialRampToValueAtTime(900, now + 0.15);
            gain.gain.setValueAtTime(0.1, now);
            gain.gain.exponentialRampToValueAtTime(0.001, now + 0.2);
            osc.start(now); osc.stop(now + 0.2);
        } else if (type === 'achievement') {
            osc.type = 'sine';
            osc.frequency.setValueAtTime(523, now);
            osc.frequency.setValueAtTime(659, now + 0.1);
            osc.frequency.setValueAtTime(784, now + 0.2);
            gain.gain.setValueAtTime(0.12, now);
            gain.gain.exponentialRampToValueAtTime(0.001, now + 0.4);
            osc.start(now); osc.stop(now + 0.4);
        } else if (type === 'prestige') {
            osc.type = 'sawtooth';
            osc.frequency.setValueAtTime(200, now);
            osc.frequency.exponentialRampToValueAtTime(1200, now + 0.5);
            gain.gain.setValueAtTime(0.15, now);
            gain.gain.exponentialRampToValueAtTime(0.001, now + 0.6);
            osc.start(now); osc.stop(now + 0.6);
        } else if (type === 'error') {
            osc.type = 'square';
            osc.frequency.setValueAtTime(200, now);
            osc.frequency.exponentialRampToValueAtTime(100, now + 0.15);
            gain.gain.setValueAtTime(0.1, now);
            gain.gain.exponentialRampToValueAtTime(0.001, now + 0.15);
            osc.start(now); osc.stop(now + 0.15);
        }
    } catch (e) {}
}

function showToast(msg, type = 'success') {
    const t = document.createElement('div');
    t.className = `toast ${type}`;
    t.textContent = msg;
    el.toastContainer.appendChild(t);
    setTimeout(() => t.remove(), 3500);
}

function spawnFloatNumber(x, y, text, color = '#00ffff') {
    const d = document.createElement('div');
    d.className = 'float-num';
    d.textContent = text;
    d.style.left = x + 'px';
    d.style.top = y + 'px';
    d.style.color = color;
    d.style.textShadow = `0 0 15px ${color}, 0 0 30px ${color}`;
    document.getElementById('floatContainer').appendChild(d);
    setTimeout(() => d.remove(), 1100);
}

// ========== РЕНДЕР УЛУЧШЕНИЙ (главное исправление) ==========
// Создаём карточки ОДИН РАЗ, потом только обновляем текст и disabled
function buildUpgradeList(list, container, type) {
    container.innerHTML = '';
    list.forEach(upgrade => {
        const card = document.createElement('div');
        card.className = 'upgrade-card';
        card.dataset.id = upgrade.id;
        card.dataset.type = type;
        card.innerHTML = `
            <div class="upgrade-info">
                <div class="upgrade-name">${upgrade.icon} ${upgrade.name}</div>
                <div class="upgrade-desc">${upgrade.desc}</div>
                <div class="upgrade-owned">Куплено: <span class="owned-count">0</span></div>
            </div>
            <button class="buy-btn" data-id="${upgrade.id}" data-type="${type}">
                <span class="buy-cost">0</span> NEON
            </button>
        `;
        container.appendChild(card);
    });

    // Один раз навешиваем обработчик через делегирование
    container.addEventListener('click', (e) => {
        const btn = e.target.closest('.buy-btn');
        if (!btn) return;
        buyUpgrade(btn.dataset.id, btn.dataset.type);
    });
}

function updateUpgradeList(list, container, type) {
    list.forEach(upgrade => {
        const card = container.querySelector(`.upgrade-card[data-id="${upgrade.id}"]`);
        if (!card) return;
        const cost = getCost(upgrade);
        const canAfford = state.balance >= cost;
        const ownedEl = card.querySelector('.owned-count');
        const costEl = card.querySelector('.buy-cost');
        const btn = card.querySelector('.buy-btn');

        if (ownedEl) ownedEl.textContent = upgrade.owned;
        if (costEl) costEl.textContent = formatNumber(cost);
        if (btn) btn.disabled = !canAfford;
    });
}

// ========== МАГАЗИН (тоже через делегирование) ==========
function renderShop() {
    if (!el.shopList) return;
    const items = SHOP_ITEMS.filter(i => i.category === currentShopCat);
    el.shopList.innerHTML = '';

    items.forEach(item => {
        const owned = state.purchasedItems.includes(item.id);
        const canAfford = state.balance >= item.price;
        const isTimed = item.type === 'timedBoost' || item.type === 'clickBoost';
        const isInstant = item.type === 'instantCash';
        const isSkin = item.type === 'skin';
        const isEquipped = isSkin && state.currentSkin === item.skin;

        let btnText, btnDisabled, btnClass = '';
        if (isTimed || isInstant) {
            btnText = 'КУПИТЬ';
            btnDisabled = !canAfford;
        } else if (owned) {
            if (isSkin) {
                if (isEquipped) {
                    btnText = '✓ АКТИВЕН';
                    btnDisabled = true;
                    btnClass = 'owned-btn';
                } else {
                    btnText = 'ПРИМЕНИТЬ';
                    btnDisabled = false;
                }
            } else {
                btnText = '✓ КУПЛЕНО';
                btnDisabled = true;
                btnClass = 'owned-btn';
            }
        } else {
            btnText = 'КУПИТЬ';
            btnDisabled = !canAfford;
        }

        const card = document.createElement('div');
        card.className = 'shop-item' + (owned && !isTimed && !isInstant ? ' owned' : '');
        card.innerHTML = `
            <div class="shop-item-icon">${item.icon}</div>
            <div class="shop-item-name">${item.name}</div>
            <div class="shop-item-desc">${item.desc}</div>
            <div class="shop-item-price">💰 ${formatNumber(item.price)} NEON</div>
            <button class="shop-buy-btn ${btnClass}" data-id="${item.id}" ${btnDisabled ? 'disabled' : ''}>
                ${btnText}
            </button>
        `;
        el.shopList.appendChild(card);
    });
}

// Один обработчик на весь магазин (делегирование)
document.addEventListener('DOMContentLoaded', () => {
    el.shopList?.addEventListener('click', (e) => {
        const btn = e.target.closest('.shop-buy-btn');
        if (!btn || btn.disabled) return;
        const item = SHOP_ITEMS.find(i => i.id === btn.dataset.id);
        if (item) buyShopItem(item);
    });
});

// ========== ПОКУПКА В МАГАЗИНЕ ==========
function buyShopItem(item) {
    const owned = state.purchasedItems.includes(item.id);
    const isSkin = item.type === 'skin';
    const isEquipped = isSkin && state.currentSkin === item.skin;

    if (isSkin && owned && !isEquipped) {
        state.currentSkin = item.skin;
        applySkin(item.skin);
        showToast(`🎨 Скин "${item.name}" применён!`, 'success');
        playSound('buy');
        renderShop();
        saveGame();
        return;
    }

    if (state.balance < item.price) {
        showToast('❌ Недостаточно NEON', 'error');
        playSound('error');
        return;
    }

    state.balance -= item.price;
    playSound('buy');

    switch (item.type) {
        case 'timedBoost':
        case 'clickBoost':
            state.activeBoosts.push({
                id: item.id + '_' + Date.now(),
                type: item.type,
                multiplier: item.multiplier,
                endTime: Date.now() + item.duration,
            });
            showToast(`⚡ ${item.name} активирован!`, 'success');
            break;
        case 'instantCash': {
            const gain = state.balance * item.percent;
            state.balance += gain;
            state.totalEarned += gain;
            state.totalEarnedAllTime += gain;
            showToast(`💸 +${formatNumber(gain)} NEON!`, 'success');
            break;
        }
        case 'skin':
            state.currentSkin = item.skin;
            state.purchasedItems.push(item.id);
            applySkin(item.skin);
            showToast(`🎨 Скин "${item.name}" применён!`, 'success');
            break;
        default:
            state.purchasedItems.push(item.id);
            showToast(`✅ "${item.name}" куплено навсегда!`, 'success');
    }

    checkAchievements();
    updateUI();
    renderShop();
    saveGame();
}

function applySkin(skin) {
    const btn = el.clickBtn;
    btn.style.borderColor = '';
    btn.style.boxShadow = '';
    btn.style.animation = '';
    el.cryptoIcon.style.filter = '';

    switch (skin) {
        case 'gold':
            btn.style.borderColor = '#ffaa00';
            btn.style.boxShadow = '0 0 50px #ffaa00, 0 0 100px #ff8800, inset 0 0 50px rgba(255,170,0,0.5)';
            break;
        case 'red':
            btn.style.borderColor = '#ff0033';
            btn.style.boxShadow = '0 0 50px #ff0033, 0 0 100px #ff0055, inset 0 0 50px rgba(255,0,50,0.5)';
            break;
        case 'green':
            btn.style.borderColor = '#00ff44';
            btn.style.boxShadow = '0 0 50px #00ff44, 0 0 100px #00cc33, inset 0 0 50px rgba(0,255,68,0.5)';
            el.cryptoIcon.style.filter = 'drop-shadow(0 0 25px #00ff44) drop-shadow(0 0 50px #00cc33)';
            break;
        case 'rainbow':
            btn.style.borderColor = '#ff00ff';
            btn.style.boxShadow = '0 0 50px #ff00ff, 0 0 100px #00ffff, 0 0 150px #ffaa00, inset 0 0 50px rgba(255,0,255,0.5)';
            break;
    }
}

// ========== ДЕЙСТВИЯ ==========
function mine(e) {
    let power = getClickPower();
    let crit = false;
    if (state.purchasedItems.includes('critChance') && Math.random() < 0.15) {
        power *= 2;
        crit = true;
    }

    state.balance += power;
    state.totalClicks++;
    state.totalEarned += power;
    state.totalEarnedAllTime += power;

    const rect = el.clickBtn.getBoundingClientRect();
    const x = rect.left + rect.width / 2 + (Math.random() - 0.5) * 100;
    const y = rect.top + rect.height / 2;
    spawnFloatNumber(x, y, (crit ? 'КРИТ! +' : '+') + formatNumber(power), crit ? '#ff00ff' : (state.boostActive ? '#ffaa00' : '#00ffff'));

    el.balanceDisplay.classList.add('bump');
    setTimeout(() => el.balanceDisplay.classList.remove('bump'), 150);

    playSound('click');
    checkAchievements();
    updateStatsUI(); // только числа, без пересоздания карточек
}

// ⚠️ ГЛАВНОЕ: покупка улучшения клика/фермы
function buyUpgrade(id, type) {
    const list = type === 'farm' ? state.farms : state.clickUpgrades;
    const upgrade = list.find(u => u.id === id);
    if (!upgrade) return;
    const cost = getCost(upgrade);
    if (state.balance < cost) {
        playSound('error');
        showToast('❌ Недостаточно NEON', 'error');
        return;
    }
    state.balance -= cost;
    upgrade.owned++;
    playSound('buy');
    showToast(`✅ ${upgrade.name} куплено! (теперь ${upgrade.owned})`, 'success');
    checkAchievements();
    updateUI(); // обновит и карточки, и числа
    saveGame();
}

function activateBoost() {
    if (state.boostActive) return;
    if (Date.now() < state.lastBoostTime + 60000) return;
    state.boostActive = true;
    state.boostEndTime = Date.now() + 30000;
    state.lastBoostTime = Date.now();
    showToast('⚡ БУСТ АКТИВИРОВАН! x3 на 30 секунд', 'success');
    playSound('buy');
    clearTimeout(boostTimer);
    boostTimer = setTimeout(() => {
        state.boostActive = false;
        updateBoostUI();
        showToast('Буст закончился', 'prestige');
    }, 30000);
    updateBoostUI();
}

function getPrestigeCores() {
    if (state.balance < 10000) return 0;
    return Math.floor(Math.pow(state.balance / 10000, 0.5));
}

function doPrestige() {
    if (state.balance < 10000) {
        showToast('Нужно минимум 10 000 NEON', 'error');
        playSound('error');
        return;
    }
    if (!confirm(`Сбросить прогресс и получить ${getPrestigeCores().toFixed(0)} ядер престижа?\n\n+${(getPrestigeCores() * 25).toFixed(0)}% к доходу навсегда.`)) return;

    const cores = getPrestigeCores();
    state.prestigePoints += cores;
    state.prestigeLevel += 1;
    state.balance = 0;
    state.totalClicks = 0;
    state.clickUpgrades.forEach(u => u.owned = 0);
    state.farms.forEach(f => f.owned = 0);

    playSound('prestige');
    showToast(`✦ Престиж! Уровень ${state.prestigeLevel}, +${(cores * 25).toFixed(0)}% дохода`, 'prestige');
    checkAchievements();
    updateUI();
    saveGame();
}

// ========== ДОСТИЖЕНИЯ ==========
function checkAchievements() {
    ACHIEVEMENTS.forEach(ach => {
        if (!state.achievements.includes(ach.id) && ach.check(state)) {
            state.achievements.push(ach.id);
            showToast(`🏆 Достижение: ${ach.name}`, 'achievement');
            playSound('achievement');
        }
    });
}

function renderAchievements() {
    if (!el.achievementsList) return;
    el.achievementsList.innerHTML = '';
    ACHIEVEMENTS.forEach(ach => {
        const unlocked = state.achievements.includes(ach.id);
        const div = document.createElement('div');
        div.className = 'achievement' + (unlocked ? ' unlocked' : '');
        div.innerHTML = `
            <div class="achievement-icon">${ach.icon}</div>
            <div class="achievement-info">
                <div class="achievement-name">${ach.name}</div>
                <div class="achievement-desc">${ach.desc}</div>
            </div>
        `;
        el.achievementsList.appendChild(div);
    });
}

function renderStats() {
    if (!el.statsGrid) return;
    const stats = [
        { label: 'Баланс', value: formatNumber(state.balance) },
        { label: 'Всего кликов', value: formatNumber(state.totalClicks) },
        { label: 'Заработано всего', value: formatNumber(state.totalEarnedAllTime) },
        { label: 'Доход/сек', value: formatNumber(getPerSecond()) },
        { label: 'Сила клика', value: formatNumber(getClickPower()) },
        { label: 'Уровень престижа', value: state.prestigeLevel },
        { label: 'Ядер престижа', value: formatNumber(state.prestigePoints) },
        { label: 'Достижений', value: `${state.achievements.length}/${ACHIEVEMENTS.length}` },
        { label: 'Товаров куплено', value: state.purchasedItems.length },
        { label: 'Время в игре', value: formatTime(state.playTime) },
    ];
    el.statsGrid.innerHTML = stats.map(s => `
        <div class="stat-box">
            <div class="stat-box-label">${s.label}</div>
            <div class="stat-box-value">${s.value}</div>
        </div>
    `).join('');
}

// ========== СОХРАНЕНИЕ ==========
function saveGame() {
    try {
        state.lastSave = Date.now();
        localStorage.setItem(SAVE_KEY, JSON.stringify(state));
    } catch (e) { console.warn('Save failed', e); }
}

function loadGame() {
    try {
        const raw = localStorage.getItem(SAVE_KEY);
        if (!raw) return false;
        const saved = JSON.parse(raw);
        const def = getDefaultState();
        state = { ...def, ...saved };
        state.clickUpgrades = def.clickUpgrades.map(defU => {
            const s = (saved.clickUpgrades || []).find(u => u.id === defU.id);
            return s ? { ...defU, owned: s.owned } : defU;
        });
        state.farms = def.farms.map(defF => {
            const s = (saved.farms || []).find(f => f.id === defF.id);
            return s ? { ...defF, owned: s.owned } : defF;
        });
        state.settings = { ...def.settings, ...(saved.settings || {}) };
        state.achievements = saved.achievements || [];
        state.purchasedItems = saved.purchasedItems || [];
        state.activeBoosts = saved.activeBoosts || [];
        state.currentSkin = saved.currentSkin || 'default';

        const now = Date.now();
        const offlineMax = state.purchasedItems.includes('offlineMaster') ? 8 : 2;
        const offlineTime = Math.min(now - (saved.lastSave || now), offlineMax * 60 * 60 * 1000);
        if (offlineTime > 60000) {
            const offlineEarn = (getPerSecond() * offlineTime) / 1000;
            if (offlineEarn > 0) {
                state.balance += offlineEarn;
                state.totalEarned += offlineEarn;
                state.totalEarnedAllTime += offlineEarn;
                setTimeout(() => showToast(`💤 Оффлайн-доход: +${formatNumber(offlineEarn)} NEON за ${formatTime(offlineTime)}`, 'success'), 500);
            }
        }

        if (state.currentSkin) setTimeout(() => applySkin(state.currentSkin), 100);
        return true;
    } catch (e) {
        console.warn('Load failed', e);
        return false;
    }
}

// ========== ФОНОВЫЕ ЧАСТИЦЫ ==========
let particles = [];
let bgCtx = null;
let bgAnim = null;

function initBgCanvas() {
    if (!el.bgCanvas) return;
    bgCtx = el.bgCanvas.getContext('2d');
    resizeBg();
    window.addEventListener('resize', resizeBg);
    spawnParticles(60);
    animateBg();
}
function resizeBg() {
    if (!el.bgCanvas) return;
    el.bgCanvas.width = window.innerWidth;
    el.bgCanvas.height = window.innerHeight;
}
function spawnParticles(n) {
    particles = [];
    for (let i = 0; i < n; i++) {
        particles.push({
            x: Math.random() * window.innerWidth,
            y: Math.random() * window.innerHeight,
            r: Math.random() * 2 + 0.5,
            vx: (Math.random() - 0.5) * 0.3,
            vy: (Math.random() - 0.5) * 0.3,
            color: Math.random() > 0.5 ? '#00ffff' : '#ff00ff',
            alpha: Math.random() * 0.5 + 0.2,
        });
    }
}
function animateBg() {
    if (!bgCtx) return;
    if (!state.settings.bgParticles) {
        bgCtx.clearRect(0, 0, el.bgCanvas.width, el.bgCanvas.height);
        bgAnim = requestAnimationFrame(animateBg);
        return;
    }
    bgCtx.clearRect(0, 0, el.bgCanvas.width, el.bgCanvas.height);
    for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
            const dx = particles[i].x - particles[j].x;
            const dy = particles[i].y - particles[j].y;
            const dist = Math.sqrt(dx * dx + dy * dy);
            if (dist < 140) {
                bgCtx.beginPath();
                bgCtx.strokeStyle = `rgba(0, 255, 255, ${0.15 * (1 - dist / 140)})`;
                bgCtx.lineWidth = 0.5;
                bgCtx.moveTo(particles[i].x, particles[i].y);
                bgCtx.lineTo(particles[j].x, particles[j].y);
                bgCtx.stroke();
            }
        }
    }
    particles.forEach(p => {
        p.x += p.vx; p.y += p.vy;
        if (p.x < 0 || p.x > el.bgCanvas.width) p.vx *= -1;
        if (p.y < 0 || p.y > el.bgCanvas.height) p.vy *= -1;
        bgCtx.beginPath();
        bgCtx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        bgCtx.fillStyle = p.color;
        bgCtx.globalAlpha = p.alpha;
        bgCtx.fill();
        bgCtx.globalAlpha = 1;
    });
    bgAnim = requestAnimationFrame(animateBg);
}

// ========== ТАБЫ ==========
function initTabs() {
    document.querySelectorAll('.tab').forEach(tab => {
        tab.addEventListener('click', () => {
            document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
            document.querySelectorAll('.tab-content').forEach(c => c.classList.remove('active'));
            tab.classList.add('active');
            document.getElementById('tab-' + tab.dataset.tab).classList.add('active');
            if (tab.dataset.tab === 'achievements') renderAchievements();
            if (tab.dataset.tab === 'stats') renderStats();
            if (tab.dataset.tab === 'shop') renderShop();
        });
    });

    document.querySelectorAll('.shop-cat').forEach(cat => {
        cat.addEventListener('click', () => {
            document.querySelectorAll('.shop-cat').forEach(c => c.classList.remove('active'));
            cat.classList.add('active');
            currentShopCat = cat.dataset.cat;
            renderShop();
        });
    });
}

// ========== НАСТРОЙКИ ==========
function initSettings() {
    const s = state.settings;
    const soundToggle = document.getElementById('soundToggle');
    const bgToggle = document.getElementById('bgToggle');
    const autoSaveToggle = document.getElementById('autoSaveToggle');

    if (soundToggle) {
        soundToggle.checked = s.sound;
        soundToggle.addEventListener('change', () => { state.settings.sound = soundToggle.checked; saveGame(); });
    }
    if (bgToggle) {
        bgToggle.checked = s.bgParticles;
        bgToggle.addEventListener('change', () => { state.settings.bgParticles = bgToggle.checked; saveGame(); });
    }
    if (autoSaveToggle) {
        autoSaveToggle.checked = s.autoSave;
        autoSaveToggle.addEventListener('change', () => { state.settings.autoSave = autoSaveToggle.checked; saveGame(); });
    }

    document.getElementById('hardResetBtn')?.addEventListener('click', () => {
        if (confirm('Полностью сбросить игру?')) {
            localStorage.removeItem(SAVE_KEY);
            state = getDefaultState();
            updateUI();
            renderAchievements();
            renderShop();
            showToast('Игра сброшена', 'error');
        }
    });

    document.getElementById('exportBtn')?.addEventListener('click', () => {
        const data = btoa(JSON.stringify(state));
        navigator.clipboard.writeText(data).then(() => showToast('📤 Сохранение скопировано', 'success'));
    });

    document.getElementById('importBtn')?.addEventListener('click', () => {
        const data = prompt('Вставь код сохранения:');
        if (!data) return;
        try {
            const parsed = JSON.parse(atob(data));
            localStorage.setItem(SAVE_KEY, JSON.stringify(parsed));
            showToast('📥 Загружено, перезагрузка...', 'success');
            setTimeout(() => location.reload(), 800);
        } catch (e) {
            showToast('❌ Неверный код', 'error');
        }
    });
}

// ========== UI ==========
function updateStatsUI() {
    el.balance.textContent = formatNumber(state.balance);
    el.clickValue.textContent = formatNumber(getClickPower());
    el.perSecond.textContent = formatNumber(getPerSecond());
    el.totalClicks.textContent = formatNumber(state.totalClicks);
    el.prestigeBonus.textContent = '×' + getPrestigeMultiplier().toFixed(2);
    el.prestigeLevel.textContent = state.prestigeLevel;
}

function updateUI() {
    updateStatsUI();

    const icons = ['💎', '💠', '🔷', '🔶', '🌟', '🏆'];
    const idx = Math.min(icons.length - 1, Math.floor(Math.log10(Math.max(1, state.balance)) / 2));
    el.cryptoIcon.textContent = icons[idx] || '💎';

    // Обновляем существующие карточки, НЕ пересоздаём
    updateUpgradeList(state.clickUpgrades, el.clickUpgrades, 'click');
    updateUpgradeList(state.farms, el.farmUpgrades, 'farm');

    if (el.pLevel) {
        el.pLevel.textContent = state.prestigeLevel;
        el.pMultiplier.textContent = '×' + getPrestigeMultiplier().toFixed(2);
        el.pCores.textContent = getPrestigeCores().toFixed(0);
        const canPrestige = state.balance >= 10000;
        el.prestigeBtn.disabled = !canPrestige;
        el.prestigeBtn.textContent = canPrestige
            ? `ПРЕСТИЖ (+${getPrestigeCores().toFixed(0)} ядер)`
            : `НУЖНО ${formatNumber(10000)} NEON`;
    }

    updateBoostUI();
    if (document.getElementById('tab-shop').classList.contains('active')) renderShop();
}

function updateBoostUI() {
    if (state.boostActive) {
        const left = Math.max(0, state.boostEndTime - Date.now());
        el.boostBtn.disabled = false;
        el.boostBtn.style.borderColor = '#00ff88';
        el.boostText.textContent = `⚡ 3x ${Math.ceil(left / 1000)}с`;
    } else {
        const cd = Math.max(0, (state.lastBoostTime + 60000) - Date.now());
        if (cd > 0) {
            el.boostBtn.disabled = true;
            el.boostText.textContent = `Перезарядка ${Math.ceil(cd / 1000)}с`;
        } else {
            el.boostBtn.disabled = false;
            el.boostText.textContent = 'БУСТ 3x (30с)';
        }
    }
}

// ========== ГЛАВНЫЙ ЦИКЛ ==========
let lastTick = Date.now();
let saveTimer = 0;
let autoClickTimer = 0;
let uiTimer = 0;

function gameLoop() {
    const now = Date.now();
    const dt = (now - lastTick) / 1000;
    lastTick = now;

    const perSecond = getPerSecond();
    if (perSecond > 0) {
        const gain = perSecond * dt;
        state.balance += gain;
        state.totalEarned += gain;
        state.totalEarnedAllTime += gain;
    }

    state.playTime += dt * 1000;

    if (state.boostActive && now >= state.boostEndTime) {
        state.boostActive = false;
        updateBoostUI();
    }

    if (state.purchasedItems.includes('autoClicker')) {
        autoClickTimer += dt * 1000;
        if (autoClickTimer >= 1000) {
            autoClickTimer = 0;
            const power = getClickPower();
            state.balance += power;
            state.totalClicks++;
            state.totalEarned += power;
            state.totalEarnedAllTime += power;
        }
    }

    state.activeBoosts = state.activeBoosts.filter(b => b.endTime > now);

    saveTimer += dt * 1000;
    if (saveTimer > 1000) {
        checkAchievements();
        saveTimer = 0;
    }

    // Обновляем UI 10 раз в секунду (а не 60) — чтобы кнопки не мигали
    uiTimer += dt * 1000;
    if (uiTimer > 100) {
        uiTimer = 0;
        updateStatsUI();
        updateBoostUI();
        // Лёгкое обновление disabled у кнопок покупки
        updateUpgradeList(state.clickUpgrades, el.clickUpgrades, 'click');
        updateUpgradeList(state.farms, el.farmUpgrades, 'farm');
        if (document.getElementById('tab-shop').classList.contains('active')) {
            // магазин обновляем реже, только цены/disabled
            el.shopList.querySelectorAll('.shop-buy-btn').forEach(btn => {
                const item = SHOP_ITEMS.find(i => i.id === btn.dataset.id);
                if (!item) return;
                const owned = state.purchasedItems.includes(item.id);
                const isTimed = item.type === 'timedBoost' || item.type === 'clickBoost';
                const isInstant = item.type === 'instantCash';
                if (!owned || isTimed || isInstant) {
                    btn.disabled = state.balance < item.price;
                }
            });
        }
    }

    requestAnimationFrame(gameLoop);
}

// ========== ИНИЦИАЛИЗАЦИЯ ==========
function init() {
    cacheDOM();
    loadGame();
    initBgCanvas();
    initTabs();
    initSettings();

    // Создаём карточки ОДИН РАЗ
    buildUpgradeList(state.clickUpgrades, el.clickUpgrades, 'click');
    buildUpgradeList(state.farms, el.farmUpgrades, 'farm');

    renderAchievements();
    renderStats();
    renderShop();
    updateUI();
    updateBoostUI();

    el.clickBtn.addEventListener('click', mine);
    el.boostBtn.addEventListener('click', activateBoost);
    if (el.prestigeBtn) el.prestigeBtn.addEventListener('click', doPrestige);

    setInterval(() => { if (state.settings.autoSave) saveGame(); }, SAVE_INTERVAL);
    window.addEventListener('beforeunload', saveGame);

    lastTick = Date.now();
    requestAnimationFrame(gameLoop);

    setTimeout(() => {
        if (state.totalClicks === 0 && state.prestigeLevel === 0) {
            showToast('⛏️ Добро пожаловать в NEON MINER!', 'success');
            setTimeout(() => showToast('Кликай по кнопке, чтобы получать NEON!', 'success'), 1500);
        }
    }, 600);
}

document.addEventListener('DOMContentLoaded', init);