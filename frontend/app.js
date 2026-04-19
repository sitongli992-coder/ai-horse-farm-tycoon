// Determine the API base URL dynamically so it works over LAN
const currentHost = window.location.hostname;
const API_BASE = `http://${currentHost}:3000/api`;

// DOM Elements
const dayDisplay = document.getElementById('day-display');
const moneyDisplay = document.getElementById('money-display');
const horsesList = document.getElementById('horses-list');
const marketHorsesList = document.getElementById('market-horses-list');
const trendDisplay = document.getElementById('trend-display');
const eventDisplay = document.getElementById('event-display');
const nextDayBtn = document.getElementById('next-day-btn');

const sireSelect = document.getElementById('sire-select');
const damSelect = document.getElementById('dam-select');
const breedBtn = document.getElementById('breed-btn');

const chatHistory = document.getElementById('chat-history');
const chatInput = document.getElementById('chat-input');
const sendChatBtn = document.getElementById('send-chat-btn');

const npcStatsContainer = document.getElementById('npc-stats-container');
const npcPatienceVal = document.getElementById('npc-patience-val');
const npcPatienceBar = document.getElementById('npc-patience-bar');
const npcDesireVal = document.getElementById('npc-desire-val');
const npcDesireBar = document.getElementById('npc-desire-bar');

const gameOverOverlay = document.getElementById('game-over-overlay');
const gameOverTitle = document.getElementById('game-over-title');
const gameOverDesc = document.getElementById('game-over-desc');

// Fetch and render game state
async function fetchState() {
    try {
        const res = await fetch(`${API_BASE}/state`);
        const state = await res.json();
        renderState(state);
    } catch (err) {
        console.error('Failed to fetch state:', err);
    }
}

// Render game state to DOM
function renderState(state) {
    if (state.gameOver) {
        showGameOver(state.endingReason);
        return;
    }

    dayDisplay.innerText = `第 ${state.day} 天`;
    const dailyCost = state.horses.length * 50;
    moneyDisplay.innerText = `${state.money} (日耗: -${dailyCost})`;
    
    // Render Market
    trendDisplay.innerText = state.market.trend === 'rising' ? '上涨' : 
                             state.market.trend === 'crashing' ? '下跌' : '平稳';
    
    // Update trend color
    trendDisplay.className = `uppercase tracking-widest font-black ${
        state.market.trend === 'rising' ? 'text-primary' : 
        state.market.trend === 'crashing' ? 'text-error' : 'text-tertiary'
    }`;
    
    eventDisplay.innerText = state.market.events;

    // Render Horses
    horsesList.innerHTML = '';
    sireSelect.innerHTML = '<option value="">选择公马 (父亲)</option>';
    damSelect.innerHTML = '<option value="">选择母马 (母亲)</option>';

    state.horses.forEach(horse => {
        // Add to list
        const card = createHorseCard(horse);
        horsesList.appendChild(card);

        // Add to breeding select
        const option = document.createElement('option');
        option.value = horse.id;
        option.innerText = `${horse.name} (${horse.bloodline} | 速度:${horse.speed} | 耐力:${horse.stamina})`;
        if (horse.gender === 'male') {
            sireSelect.appendChild(option);
        } else {
            damSelect.appendChild(option);
        }
    });

    // Render Market Horses
    marketHorsesList.innerHTML = '';
    if (state.marketHorses && state.marketHorses.length > 0) {
        state.marketHorses.forEach(horse => {
            const card = createHorseCard(horse, true);
            marketHorsesList.appendChild(card);
        });
    } else {
        marketHorsesList.innerHTML = '<div class="bg-surface p-6 pixel-border-inner text-center"><p class="text-on-surface-variant font-medium">市场上目前没有马匹出售。</p></div>';
    }
}

function createHorseCard(horse, isMarket = false) {
    const card = document.createElement('div');
    card.className = `p-1 rounded-sm shadow-sm transition-transform hover:scale-[1.02] ${horse.isLegendary ? 'bg-[#f39c12]' : 'bg-outline-variant'}`;
    
    const genderIcon = horse.gender === 'male' ? 'male' : 'female';
    const genderColor = horse.gender === 'male' ? 'text-primary' : 'text-[#e91e63]';
    
    const bgClass = horse.isLegendary ? 'bg-[#fff9e6] border-2 border-[#f39c12]' : 'bg-surface-container-high border-2 border-outline-variant/30';
    const titleColor = horse.isLegendary ? 'text-[#d35400]' : 'text-on-surface';
    const badgeClass = horse.isLegendary ? 'bg-[#f39c12] text-white' : 'bg-surface text-on-surface';
    
    // Default horse avatar based on legendary status
    const imgUrl = horse.isLegendary 
        ? './assets/horse_legendary.png'
        : './assets/horse_default.png';

    const actionBtn = isMarket 
        ? `<button onclick="startBuying('${horse.name}')" class="w-full mt-3 bg-primary text-on-primary font-headline font-bold py-2 pixel-border-inner uppercase text-xs active:scale-95 transition-transform">向商人询价</button>`
        : `<button onclick="startSelling('${horse.name}')" class="w-full mt-3 bg-error text-on-error font-headline font-bold py-2 pixel-border-inner uppercase text-xs active:scale-95 transition-transform">卖给商人</button>`;

    card.innerHTML = `
        <div class="${bgClass} h-full p-4 flex flex-col gap-3 relative overflow-hidden wood-texture">
            ${horse.isLegendary ? '<div class="absolute -right-2 -top-2 opacity-20"><span class="material-symbols-outlined text-6xl text-[#f39c12]">stars</span></div>' : ''}
            
            <div class="flex gap-3 relative z-10">
                <div class="w-16 h-16 bg-surface-dim pixel-border-inner flex-shrink-0">
                    <img src="${imgUrl}" class="w-full h-full object-cover grayscale-[0.2]" alt="Horse avatar" />
                </div>
                <div class="flex-1">
                    <div class="flex justify-between items-start">
                        <h3 class="font-headline font-black text-lg uppercase tracking-tight ${titleColor}">${horse.name}</h3>
                        <span class="material-symbols-outlined ${genderColor}">${genderIcon}</span>
                    </div>
                    <span class="inline-block px-2 py-0.5 text-[10px] font-black uppercase tracking-widest pixel-border-inner ${badgeClass} mt-1">
                        ${horse.bloodline} ${horse.isLegendary ? '✨' : ''}
                    </span>
                </div>
            </div>
            
            <p class="text-on-surface-variant text-xs italic line-clamp-2 mt-1">"${horse.description}"</p>
            
            <div class="mt-auto pt-3 border-t-2 border-dotted border-outline-variant/50 grid grid-cols-2 gap-2">
                <div class="bg-surface px-2 py-1 flex items-center justify-between pixel-border-inner">
                    <span class="material-symbols-outlined text-[16px] text-tertiary">speed</span>
                    <span class="font-headline font-bold text-sm">${horse.speed}</span>
                </div>
                <div class="bg-surface px-2 py-1 flex items-center justify-between pixel-border-inner">
                    <span class="material-symbols-outlined text-[16px] text-tertiary">exercise</span>
                    <span class="font-headline font-bold text-sm">${horse.stamina}</span>
                </div>
            </div>
            
            <div class="mt-2 bg-secondary-container px-3 py-2 flex items-center justify-between pixel-border-inner">
                <span class="font-label text-[10px] font-black uppercase text-on-secondary-container tracking-widest">${isMarket ? '挂牌价' : '当前估值'}</span>
                <span class="font-headline font-black text-on-secondary-container text-sm">${horse.value}</span>
            </div>
            ${actionBtn}
        </div>
    `;
    return card;
}

function showGameOver(reason) {
    gameOverOverlay.classList.remove('hidden');
    if (reason.includes('传奇')) {
        gameOverTitle.innerText = "🏆 传奇达成";
        gameOverTitle.className = "font-headline font-black text-4xl mb-4 text-primary uppercase tracking-widest";
    } else {
        gameOverTitle.innerText = "💀 破产清算";
        gameOverTitle.className = "font-headline font-black text-4xl mb-4 text-error uppercase tracking-widest";
    }
    gameOverDesc.innerText = reason;
}

// Next Day action
nextDayBtn.addEventListener('click', async () => {
    try {
        nextDayBtn.disabled = true;
        const originalText = nextDayBtn.innerHTML;
        nextDayBtn.innerHTML = '<span class="material-symbols-outlined animate-spin">hourglass_empty</span> 处理中...';
        
        const res = await fetch(`${API_BASE}/next-day`, { method: 'POST' });
        const data = await res.json();
        
        if (!res.ok) {
            alert(data.error || data.details || "处理失败，请稍后再试（可能是 AI 接口调用频繁）");
        } else if (data.state.gameOver) {
            showGameOver(data.state.endingReason);
        } else {
            renderState(data.state);
            addChatMessage('系统', data.message, 'system');
        }
        
        nextDayBtn.innerHTML = originalText;
    } catch (err) {
        console.error('Failed to trigger next day:', err);
        alert('请求失败，请检查网络或后端日志。');
        nextDayBtn.innerHTML = '<span class="material-symbols-outlined">wb_sunny</span> 进入下一天';
    } finally {
        nextDayBtn.disabled = false;
    }
});

// Breeding action
breedBtn.addEventListener('click', async () => {
    const sireId = sireSelect.value;
    const damId = damSelect.value;

    if (!sireId || !damId) {
        alert("请选择一匹公马和一匹母马进行繁育！");
        return;
    }

    if (!confirm("繁育将花费 1000 金币，是否继续？")) {
        return;
    }

    try {
        breedBtn.disabled = true;
        const originalText = breedBtn.innerText;
        breedBtn.innerText = "AI 繁育计算中...";
        
        const res = await fetch(`${API_BASE}/breed`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ sireId, damId })
        });
        const data = await res.json();

        if (res.ok) {
            if (data.state.gameOver) {
                showGameOver(data.state.endingReason);
            } else {
                renderState(data.state);
                // Optionally add a non-intrusive notification or rely on the UI update
            }
        } else {
            alert(data.error || "繁育失败");
        }
        
        breedBtn.innerText = originalText;
    } catch (err) {
        console.error('Breeding failed:', err);
        breedBtn.innerText = "进行繁育 (AI生成)";
    } finally {
        breedBtn.disabled = false;
    }
});

// Chat action
function addChatMessage(sender, text, type) {
    const msgDiv = document.createElement('div');
    
    if (type === 'player') {
        msgDiv.className = `max-w-[85%] self-end bg-primary text-on-primary p-3 pixel-border-inner rounded-bl-lg rounded-tr-lg rounded-tl-lg relative`;
        msgDiv.innerHTML = `
            <p class="font-body text-sm font-medium">${text}</p>
            <span class="absolute -bottom-2 -right-2 material-symbols-outlined text-primary text-sm">face</span>
        `;
    } else if (type === 'system') {
        msgDiv.className = `max-w-[90%] self-center bg-surface-variant text-on-surface-variant p-2 text-xs font-bold uppercase tracking-widest text-center rounded-sm border border-outline-variant/50`;
        msgDiv.innerText = text;
    } else {
        // NPC
        msgDiv.className = `max-w-[85%] self-start bg-surface text-on-surface p-3 pixel-border-inner rounded-br-lg rounded-tr-lg rounded-tl-lg relative`;
        msgDiv.innerHTML = `
            <p class="font-body text-sm font-medium">${text}</p>
            <span class="absolute -bottom-2 -left-2 material-symbols-outlined text-tertiary text-sm">person</span>
        `;
    }
    
    // Remove default initial message if this is the first real chat
    const initialMsg = chatHistory.querySelector('.msg.npc');
    if (initialMsg && chatHistory.children.length === 1) {
        // Keep it for now, let it scroll naturally
    }
    
    chatHistory.appendChild(msgDiv);
    chatHistory.scrollTop = chatHistory.scrollHeight;
}

function updateNPCStats(patience, desire) {
    npcStatsContainer.classList.remove('hidden');
    
    npcPatienceVal.innerText = patience;
    npcPatienceBar.style.width = `${patience}%`;
    
    if (patience > 60) {
        npcPatienceBar.className = 'h-full bg-primary transition-all duration-500';
        npcPatienceVal.className = 'text-primary';
    } else if (patience > 30) {
        npcPatienceBar.className = 'h-full bg-[#f39c12] transition-all duration-500';
        npcPatienceVal.className = 'text-[#f39c12]';
    } else {
        npcPatienceBar.className = 'h-full bg-error transition-all duration-500';
        npcPatienceVal.className = 'text-error';
    }

    npcDesireVal.innerText = desire;
    npcDesireBar.style.width = `${desire}%`;
}

function resetNPCStats() {
    npcStatsContainer.classList.add('hidden');
}

async function sendChat(clearHistory = false) {
    const text = chatInput.value.trim();
    if (!text) return;

    if (clearHistory) {
        resetNPCStats();
    }

    // Add player msg
    addChatMessage('我', text, 'player');
    chatInput.value = '';
    chatInput.disabled = true;
    sendChatBtn.disabled = true;

    try {
        const res = await fetch(`${API_BASE}/chat`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ message: text, clearHistory })
        });
        const data = await res.json();
        
        // Add NPC reply
        addChatMessage('马商', data.reply, 'npc');
        
        // Update stats
        if (data.patience !== undefined && data.desire !== undefined) {
            updateNPCStats(data.patience, data.desire);
        }
        
        // Re-render state in case trade was successful (money and horses changed)
        if (data.state) {
            renderState(data.state);
        }
    } catch (err) {
        console.error('Chat failed:', err);
        addChatMessage('系统', '连接失败，商人没听清。', 'system');
    } finally {
        chatInput.disabled = false;
        sendChatBtn.disabled = false;
        chatInput.focus();
    }
}

sendChatBtn.addEventListener('click', () => sendChat(false));
chatInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') sendChat(false);
});

// Global functions for initiating trades from buttons
window.startBuying = function(horseName) {
    switchView('market');
    chatHistory.innerHTML = ''; // Clear chat UI
    chatInput.value = `老板，我对你的【${horseName}】很感兴趣，开个价吧？`;
    sendChat(true); // send with clearHistory flag
};

window.startSelling = async function(horseName) {
    if (!confirm(`确定要将【${horseName}】直接卖给商人吗？\n（将以当前估值直接售出）`)) {
        return;
    }

    try {
        const res = await fetch(`${API_BASE}/sell`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ horseName })
        });
        const data = await res.json();
        
        if (res.ok) {
            alert(data.message);
            renderState(data.state);
        } else {
            alert(data.error || "售卖失败");
        }
    } catch (err) {
        console.error('Failed to sell horse:', err);
        alert('请求失败，请检查网络。');
    }
};

// Init
fetchState();
const navStables = document.getElementById('nav-stables');
const navMarket = document.getElementById('nav-market');
const viewStables = document.getElementById('view-stables');
const viewMarket = document.getElementById('view-market');

function switchView(viewName) {
    if (viewName === 'stables') {
        viewStables.classList.remove('hidden');
        viewStables.classList.add('block');
        viewMarket.classList.add('hidden');
        viewMarket.classList.remove('block');
        
        // Update nav styles
        navStables.classList.add('bg-primary', 'text-on-primary', 'scale-[1.02]', 'shadow-[0_4px_0_#1f5c00]');
        navStables.classList.remove('text-on-surface', 'hover:bg-surface-container-high');
        
        navMarket.classList.remove('bg-primary', 'text-on-primary', 'scale-[1.02]', 'shadow-[0_4px_0_#1f5c00]');
        navMarket.classList.add('text-on-surface', 'hover:bg-surface-container-high');
    } else {
        viewMarket.classList.remove('hidden');
        viewMarket.classList.add('grid');
        viewStables.classList.add('hidden');
        viewStables.classList.remove('block');
        
        // Update nav styles
        navMarket.classList.add('bg-primary', 'text-on-primary', 'scale-[1.02]', 'shadow-[0_4px_0_#1f5c00]');
        navMarket.classList.remove('text-on-surface', 'hover:bg-surface-container-high');
        
        navStables.classList.remove('bg-primary', 'text-on-primary', 'scale-[1.02]', 'shadow-[0_4px_0_#1f5c00]');
        navStables.classList.add('text-on-surface', 'hover:bg-surface-container-high');
    }
}

navStables.addEventListener('click', () => switchView('stables'));
navMarket.addEventListener('click', () => switchView('market'));

// Init
fetchState();