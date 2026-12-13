document.getElementById('splash-msg').textContent =
  SPLASH_TEXTS[Math.floor(Math.random() * SPLASH_TEXTS.length)];

function playXpSound() {
  try {
    const ctx = new (window.AudioContext || window.webkitAudioContext)();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    const baseFreq = 620 + Math.random() * 320;
    osc.frequency.setValueAtTime(baseFreq, ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(baseFreq * 1.45, ctx.currentTime + 0.12);
    gain.gain.setValueAtTime(0.07, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.14);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 0.15);
  } catch (e) {}
}

function showToast(msg) {
  playXpSound();
  const toast = document.getElementById('mc-toast');
  document.getElementById('toast-msg').textContent = msg;
  toast.style.display = 'flex';
  clearTimeout(window.toastTimer);
  window.toastTimer = setTimeout(() => { toast.style.display = 'none'; }, 2200);
}

function copyText(text, msg = 'Copied to Clipboard!') {
  navigator.clipboard.writeText(text).then(() => showToast(msg));
}

function switchTab(tabId, btn) {
  document.querySelectorAll('.tab-panel').forEach(p => p.classList.remove('active'));
  document.querySelectorAll('.nav-bar .mc-btn').forEach(b => b.classList.remove('active-tab'));
  document.getElementById(tabId).classList.add('active');
  btn.classList.add('active-tab');
  playXpSound();
  if (tabId === 'tab-chunks') drawChunkMap();
}

// --- COLOR & MOTD ---
const swatchContainer = document.getElementById('color-swatches');
MC_COLORS.forEach(c => {
  const btn = document.createElement('button');
  btn.className = 'swatch-btn';
  btn.innerHTML = `<span class="swatch-box" style="background:${c.hex};"></span><span>&amp;${c.code} ${c.name}</span>`;
  btn.onclick = () => {
    insertCode('&' + c.code);
    copyText('&' + c.code, `Inserted & Copied &${c.code} (${c.name})`);
  };
  swatchContainer.appendChild(btn);
});

function insertCode(code) {
  const ta = document.getElementById('motd-input');
  const s = ta.selectionStart, e = ta.selectionEnd;
  ta.value = ta.value.slice(0, s) + code + ta.value.slice(e);
  ta.focus();
  ta.selectionStart = ta.selectionEnd = s + code.length;
  renderMotdPreview();
}

function parseMcText(raw, defaultColor = '#FFFFFF') {
  const map = Object.fromEntries(MC_COLORS.map(c => [c.code, c.hex]));
  let html = '', color = defaultColor, bold = false, italic = false, underline = false, strike = false, obf = false;
  for (let i = 0; i < raw.length; i++) {
    if ((raw[i] === '&' || raw[i] === '§') && i + 1 < raw.length) {
      const ch = raw[i + 1].toLowerCase();
      if (map[ch]) { color = map[ch]; bold = italic = underline = strike = obf = false; i++; continue; }
      if (ch === 'l') { bold = true; i++; continue; }
      if (ch === 'o') { italic = true; i++; continue; }
      if (ch === 'n') { underline = true; i++; continue; }
      if (ch === 'm') { strike = true; i++; continue; }
      if (ch === 'k') { obf = true; i++; continue; }
      if (ch === 'r') { color = defaultColor; bold = italic = underline = strike = obf = false; i++; continue; }
    }
    if (raw[i] === '\n') html += '<br>';
    else {
      const style = `color:${color};${bold ? 'font-weight:bold;' : ''}${italic ? 'font-style:italic;' : ''}text-decoration:${underline ? 'underline ' : ''}${strike ? 'line-through' : ''};`;
      const ch = raw[i] === ' ' ? '&nbsp;' : raw[i].replace(/</g, '&lt;').replace(/>/g, '&gt;');
      html += `<span class="${obf ? 'mc-obf' : ''}" style="${style}">${ch}</span>`;
    }
  }
  return html;
}

function renderMotdPreview() {
  const raw = document.getElementById('motd-input').value;
  document.getElementById('preview-motd').innerHTML = parseMcText(raw, '#AAAAAA');
}

setInterval(() => {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%';
  document.querySelectorAll('.mc-obf').forEach(el => {
    el.textContent = chars[Math.floor(Math.random() * chars.length)];
  });
}, 60);

function copyFormatted(type) {
  let val = document.getElementById('motd-input').value;
  if (type === 'sec') val = val.replace(/&([0-9a-fk-or])/gi, '§$1');
  if (type === 'unicode') val = val.replace(/&([0-9a-fk-or])/gi, '\\u00A7$1').replace(/\n/g, '\\n');
  copyText(val, 'Formatted Text Copied!');
}

// --- GRADIENT ---
function generateGradient() {
  const text = document.getElementById('grad-text').value;
  const c1 = document.getElementById('grad-start').value;
  const c2 = document.getElementById('grad-end').value;
  const bold = document.getElementById('grad-bold').checked;
  const fmt = document.getElementById('grad-format').value;
  const r1 = parseInt(c1.slice(1, 3), 16), g1 = parseInt(c1.slice(3, 5), 16), b1 = parseInt(c1.slice(5, 7), 16);
  const r2 = parseInt(c2.slice(1, 3), 16), g2 = parseInt(c2.slice(3, 5), 16), b2 = parseInt(c2.slice(5, 7), 16);

  let prev = '', out = fmt === 'mini' ? `<gradient:${c1}:${c2}>${bold ? '<b>' : ''}${text}${bold ? '</b>' : ''}</gradient>` : '';
  for (let i = 0; i < text.length; i++) {
    const t = text.length > 1 ? i / (text.length - 1) : 0;
    const hex = [r1 + (r2 - r1) * t, g1 + (g2 - g1) * t, b1 + (b2 - b1) * t]
      .map(v => Math.round(v).toString(16).padStart(2, '0')).join('').toUpperCase();
    prev += `<span style="color:#${hex};${bold ? 'font-weight:bold;' : ''}">${text[i] === ' ' ? '&nbsp;' : text[i]}</span>`;
    if (fmt === 'amp') out += `&#${hex}${bold ? '&l' : ''}${text[i]}`;
    if (fmt === 'sec') out += `§x§${hex.split('').join('§')}${bold ? '§l' : ''}${text[i]}`;
  }
  document.getElementById('grad-preview').innerHTML = prev;
  document.getElementById('grad-output').value = out;
}

// --- COORDS ---
function calcCoords(src) {
  if (src === 'ow') {
    const x = parseFloat(document.getElementById('ow-x').value) || 0;
    const y = parseFloat(document.getElementById('ow-y').value) || 64;
    const z = parseFloat(document.getElementById('ow-z').value) || 0;
    document.getElementById('ne-x').value = Math.round(x / 8);
    document.getElementById('ne-y').value = y;
    document.getElementById('ne-z').value = Math.round(z / 8);
  } else {
    const x = parseFloat(document.getElementById('ne-x').value) || 0;
    const y = parseFloat(document.getElementById('ne-y').value) || 64;
    const z = parseFloat(document.getElementById('ne-z').value) || 0;
    document.getElementById('ow-x').value = Math.round(x * 8);
    document.getElementById('ow-y').value = y;
    document.getElementById('ow-z').value = Math.round(z * 8);
  }
}

function copyTp(dim) {
  const x = document.getElementById(`${dim}-x`).value;
  const y = document.getElementById(`${dim}-y`).value;
  const z = document.getElementById(`${dim}-z`).value;
  copyText(`/tp @s ${x} ${y} ${z}`, `Copied /tp @s ${x} ${y} ${z}`);
}

// --- CHUNK & SLIME MAP ---
function parseSeedBigInt(str) {
  str = str.trim();
  if (/^-?\d+$/.test(str)) {
    try { return BigInt.asIntN(64, BigInt(str)); } catch (e) {}
  }
  let h = 0n;
  for (let i = 0; i < str.length; i++) h = BigInt.asIntN(32, 31n * h + BigInt(str.charCodeAt(i)));
  return BigInt.asIntN(64, h);
}

function isJavaSlimeChunk(seedBig, cx, cz) {
  const x = BigInt.asIntN(64, BigInt(cx));
  const z = BigInt.asIntN(64, BigInt(cz));
  const t1 = BigInt.asIntN(64, BigInt.asIntN(32, x * x * 0x4c1906n));
  const t2 = BigInt.asIntN(64, BigInt.asIntN(32, x * 0x5ac0dbn));
  const t3 = BigInt.asIntN(64, BigInt.asIntN(32, z * z) * 0x4307a7n);
  const t4 = BigInt.asIntN(64, BigInt.asIntN(32, z * 0x5f24fn));
  const s = BigInt.asIntN(64, seedBig + t1 + t2 + t3 + t4) ^ 0x3ad8025fn;
  let rnd = (s ^ 0x5DEECE66Dn) & ((1n << 48n) - 1n);
  rnd = (rnd * 0x5DEECE66Dn + 0xBn) & ((1n << 48n) - 1n);
  return (Number(rnd >> 17n) % 10) === 0;
}

function isBedrockSlimeChunk(cx, cz) {
  const x = cx >>> 0;
  const z = cz >>> 0;
  const seed = (Math.imul(x, 0x1f1f1f1f) ^ z) >>> 0;
  const mt = new Uint32Array(624);
  mt[0] = seed;
  for (let i = 1; i < 624; i++) {
    mt[i] = (Math.imul(1812433253, mt[i - 1] ^ (mt[i - 1] >>> 30)) + i) >>> 0;
  }
  const UPPER = 0x80000000 >>> 0;
  const LOWER = 0x7fffffff >>> 0;
  const mag = [0, 0x9908b0df >>> 0];
  for (let i = 0; i < 624; i++) {
    const y = ((mt[i] & UPPER) | (mt[(i + 1) % 624] & LOWER)) >>> 0;
    mt[i] = (mt[(i + 397) % 624] ^ (y >>> 1) ^ mag[y & 1]) >>> 0;
  }
  let y = mt[0];
  y ^= (y >>> 11);
  y ^= ((y << 7) & 0x9d2c5680) >>> 0;
  y ^= ((y << 15) & 0xefc60000) >>> 0;
  y ^= (y >>> 18);
  return ((y >>> 0) % 10) === 0;
}

function isSlimeChunk(cx, cz) {
  const mode = document.getElementById('slime-edition')?.value || 'java';
  if (mode === 'bedrock') return isBedrockSlimeChunk(cx, cz);
  const seedBig = parseSeedBigInt(document.getElementById('world-seed').value || '0');
  return isJavaSlimeChunk(seedBig, cx, cz);
}

let gridRadius = 8;
let dragState = { active: false, lastX: 0, lastY: 0 };

function panMap(dxBlocks, dzBlocks) {
  document.getElementById('chk-bx').value = (parseInt(document.getElementById('chk-bx').value) || 0) + dxBlocks;
  document.getElementById('chk-bz').value = (parseInt(document.getElementById('chk-bz').value) || 0) + dzBlocks;
  refreshChunkMap();
}

function zoomMap(delta) {
  gridRadius = Math.max(4, Math.min(16, gridRadius - delta));
  drawChunkMap();
}

function findNearestSlimeChunk() {
  const bx = parseInt(document.getElementById('chk-bx').value) || 0;
  const bz = parseInt(document.getElementById('chk-bz').value) || 0;
  const startCx = Math.floor(bx / 16), startCz = Math.floor(bz / 16);

  let best = null, bestDist = Infinity;
  for (let r = 0; r <= 64; r++) {
    for (let dx = -r; dx <= r; dx++) {
      for (let dz = -r; dz <= r; dz++) {
        if (Math.abs(dx) !== r && Math.abs(dz) !== r) continue;
        const cx = startCx + dx, cz = startCz + dz;
        if (isSlimeChunk(cx, cz)) {
          const dist = Math.hypot(dx, dz);
          if (dist < bestDist) { bestDist = dist; best = { cx, cz }; }
        }
      }
    }
    if (best) break;
  }
  if (best) {
    document.getElementById('chk-bx').value = best.cx * 16 + 8;
    document.getElementById('chk-bz').value = best.cz * 16 + 8;
    refreshChunkMap();
    showToast(`Nearest Slime Chunk at (${best.cx}, ${best.cz}) -> X=${best.cx * 16 + 8}, Z=${best.cz * 16 + 8}`);
  }
}

function refreshChunkMap() {
  const bx = parseInt(document.getElementById('chk-bx').value) || 0;
  const bz = parseInt(document.getElementById('chk-bz').value) || 0;
  const cx = Math.floor(bx / 16), cz = Math.floor(bz / 16);
  const rx = Math.floor(cx / 32), rz = Math.floor(cz / 32);
  const slimeHere = isSlimeChunk(cx, cz);

  document.getElementById('chk-out').textContent = `Chunk (${cx}, ${cz})`;
  document.getElementById('chk-bounds').textContent = `X: ${cx * 16}..${cx * 16 + 15} | Z: ${cz * 16}..${cz * 16 + 15}`;
  document.getElementById('chk-region').textContent = `r.${rx}.${rz}.mca`;
  document.getElementById('slime-status').innerHTML = slimeHere
    ? '<span style="color:#55FF55;">YES — Slime Chunk (Below Y=40)</span>'
    : '<span style="color:#FF5555;">NO — Normal Chunk</span>';

  drawChunkMap();
}

function drawChunkMap() {
  const canvas = document.getElementById('chunk-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const bx = parseInt(document.getElementById('chk-bx').value) || 0;
  const bz = parseInt(document.getElementById('chk-bz').value) || 0;
  const centerCx = Math.floor(bx / 16), centerCz = Math.floor(bz / 16);

  const count = gridRadius * 2 + 1;
  const cell = canvas.width / count;

  ctx.clearRect(0, 0, canvas.width, canvas.height);
  for (let gy = 0; gy < count; gy++) {
    for (let gx = 0; gx < count; gx++) {
      const cx = centerCx + (gx - gridRadius);
      const cz = centerCz + (gy - gridRadius);
      const slime = isSlimeChunk(cx, cz);

      ctx.fillStyle = slime ? '#4ADE80' : '#263244';
      ctx.fillRect(gx * cell, gy * cell, cell, cell);
      ctx.strokeStyle = '#111827';
      ctx.lineWidth = 1;
      ctx.strokeRect(gx * cell, gy * cell, cell, cell);

      if (cx === centerCx && cz === centerCz) {
        ctx.strokeStyle = '#FFFF55';
        ctx.lineWidth = 3;
        ctx.strokeRect(gx * cell + 1.5, gy * cell + 1.5, cell - 3, cell - 3);
      }
    }
  }
}

const chunkCanvas = document.getElementById('chunk-canvas');
chunkCanvas.addEventListener('mousedown', e => {
  dragState = { active: true, lastX: e.offsetX, lastY: e.offsetY };
});
window.addEventListener('mouseup', () => { dragState.active = false; });
chunkCanvas.addEventListener('mousemove', e => {
  const count = gridRadius * 2 + 1;
  const cell = chunkCanvas.width / count;
  const gx = Math.floor(e.offsetX / cell);
  const gy = Math.floor(e.offsetY / cell);
  const bx = parseInt(document.getElementById('chk-bx').value) || 0;
  const bz = parseInt(document.getElementById('chk-bz').value) || 0;
  const cx = Math.floor(bx / 16) + (gx - gridRadius);
  const cz = Math.floor(bz / 16) + (gy - gridRadius);
  const slime = isSlimeChunk(cx, cz);

  document.getElementById('map-hover-info').textContent =
    `Chunk (${cx}, ${cz}) | Center X=${cx * 16 + 8}, Z=${cz * 16 + 8} | ${slime ? 'SLIME CHUNK' : 'Normal'}`;

  if (dragState.active) {
    const dx = Math.round((dragState.lastX - e.offsetX) / cell) * 16;
    const dz = Math.round((dragState.lastY - e.offsetY) / cell) * 16;
    if (dx !== 0 || dz !== 0) {
      dragState.lastX = e.offsetX;
      dragState.lastY = e.offsetY;
      panMap(dx, dz);
    }
  }
});
chunkCanvas.addEventListener('click', e => {
  const count = gridRadius * 2 + 1;
  const cell = chunkCanvas.width / count;
  const gx = Math.floor(e.offsetX / cell);
  const gy = Math.floor(e.offsetY / cell);
  const bx = parseInt(document.getElementById('chk-bx').value) || 0;
  const bz = parseInt(document.getElementById('chk-bz').value) || 0;
  const cx = Math.floor(bx / 16) + (gx - gridRadius);
  const cz = Math.floor(bz / 16) + (gy - gridRadius);
  copyText(`/tp @s ${cx * 16 + 8} 35 ${cz * 16 + 8}`, `Copied /tp to Chunk (${cx}, ${cz})`);
});

// --- COMMANDS ---
function buildGive() {
  const item = document.getElementById('give-item').value.trim() || 'netherite_spear';
  const count = parseInt(document.getElementById('give-count').value) || 1;
  const name = document.getElementById('give-name').value.trim();
  const ench = document.getElementById('give-ench').value.trim();
  const lvl = parseInt(document.getElementById('give-lvl').value) || 1;
  const unbreakable = document.getElementById('give-unbreakable').checked;

  const comps = [];
  if (name) comps.push(`custom_name='{"text":"${name}","italic":false,"color":"gold"}'`);
  if (ench) comps.push(`enchantments={levels:{"minecraft:${ench}":${lvl}}}`);
  if (unbreakable) comps.push(`unbreakable={}`);
  document.getElementById('give-out').value =
    `/give @p minecraft:${item}${comps.length ? '[' + comps.join(',') + ']' : ''} ${count}`;
}

function buildTellraw() {
  const text = document.getElementById('tr-text').value;
  const color = document.getElementById('tr-color').value;
  const cmd = document.getElementById('tr-cmd').value;
  const type = document.getElementById('tr-type').value;

  if (type === 'tellraw') {
    document.getElementById('tr-out').value =
      `/tellraw @a ${JSON.stringify({ text, color, clickEvent: { action: 'run_command', value: cmd } })}`;
  } else if (type === 'title') {
    document.getElementById('tr-out').value =
      `/title @a title ${JSON.stringify({ text, color, bold: true })}`;
  } else {
    document.getElementById('tr-out').value =
      `/title @a actionbar ${JSON.stringify({ text, color })}`;
  }
}

function filterCommands() {
  const q = document.getElementById('cmd-search').value.toLowerCase();
  const list = document.getElementById('cmd-library-list');
  list.innerHTML = '';
  COMMAND_LIST.filter(c => c.cmd.toLowerCase().includes(q) || c.desc.toLowerCase().includes(q)).forEach(c => {
    const div = document.createElement('div');
    div.className = 'cmd-card';
    div.innerHTML = `
      <div>
        <div style="font-family:'JetBrains Mono',monospace; color:#55FFFF; font-weight:600; font-size:13px;">${c.cmd}</div>
        <div style="color:#D1D5DB; font-size:13px; margin-top:2px;">${c.desc}</div>
      </div>
      <button class="mc-btn" onclick="copyText('${c.cmd.replace(/'/g, "\\'")}', 'Command Copied!')">📋 Copy</button>
    `;
    list.appendChild(div);
  });
}

// --- TICKS, ANVIL XP OPTIMIZER & PIXEL SPRITES ---
function calcTicks(src) {
  let gt = 0;
  if (src === 'game') gt = parseFloat(document.getElementById('tick-game').value) || 0;
  if (src === 'rs') gt = (parseFloat(document.getElementById('tick-rs').value) || 0) * 2;
  if (src === 'sec') gt = (parseFloat(document.getElementById('tick-sec').value) || 0) * 20;
  if (src !== 'game') document.getElementById('tick-game').value = gt;
  if (src !== 'rs') document.getElementById('tick-rs').value = gt / 2;
  if (src !== 'sec') document.getElementById('tick-sec').value = gt / 20;
}

function renderMcSpriteSVG(key, liquidColor = '#38BDF8') {
  const blade = '#4FD1C5';
  const bladeDark = '#234E52';
  const handle = '#8B5A2B';
  const gold = '#FBBF24';

  const gearSprites = {
    spear: `
      <rect x="12" y="1" width="3" height="1" fill="${blade}"/>
      <rect x="11" y="2" width="4" height="2" fill="${blade}"/>
      <rect x="10" y="4" width="4" height="2" fill="${bladeDark}"/>
      <rect x="9" y="6" width="3" height="2" fill="${gold}"/>
      <rect x="7" y="8" width="3" height="2" fill="${handle}"/>
      <rect x="5" y="10" width="3" height="2" fill="${handle}"/>
      <rect x="3" y="12" width="3" height="2" fill="${handle}"/>
      <rect x="2" y="14" width="2" height="1" fill="${gold}"/>`,
    sword: `
      <rect x="11" y="2" width="3" height="3" fill="${blade}"/>
      <rect x="9" y="4" width="3" height="3" fill="${blade}"/>
      <rect x="7" y="6" width="3" height="3" fill="${bladeDark}"/>
      <rect x="5" y="7" width="5" height="2" fill="${gold}"/>
      <rect x="4" y="9" width="2" height="2" fill="${handle}"/>
      <rect x="2" y="11" width="3" height="3" fill="${handle}"/>`,
    axe: `
      <rect x="9" y="2" width="5" height="3" fill="${blade}"/>
      <rect x="10" y="5" width="4" height="3" fill="${bladeDark}"/>
      <rect x="8" y="5" width="2" height="2" fill="${handle}"/>
      <rect x="6" y="7" width="2" height="2" fill="${handle}"/>
      <rect x="4" y="9" width="2" height="3" fill="${handle}"/>
      <rect x="2" y="12" width="2" height="3" fill="${handle}"/>`,
    mace: `
      <rect x="8" y="2" width="5" height="4" fill="#9CA3AF"/>
      <rect x="9" y="3" width="3" height="2" fill="#E5E7EB"/>
      <rect x="9" y="6" width="3" height="2" fill="${gold}"/>
      <rect x="9" y="8" width="2" height="6" fill="${handle}"/>`,
    trident: `
      <rect x="9" y="2" width="2" height="12" fill="${blade}"/>
      <rect x="6" y="3" width="8" height="2" fill="${blade}"/>
      <rect x="6" y="5" width="2" height="2" fill="${blade}"/>
      <rect x="12" y="5" width="2" height="2" fill="${blade}"/>`,
    bow: `
      <rect x="10" y="2" width="2" height="2" fill="${handle}"/>
      <rect x="12" y="4" width="2" height="8" fill="${handle}"/>
      <rect x="10" y="12" width="2" height="2" fill="${handle}"/>
      <line x1="10" y1="3" x2="10" y2="13" stroke="#E5E7EB" stroke-width="1"/>
      <line x1="4" y1="8" x2="13" y2="8" stroke="#D1D5DB" stroke-width="1"/>`,
    crossbow: `
      <rect x="4" y="3" width="8" height="2" fill="#9CA3AF"/>
      <rect x="7" y="5" width="2" height="9" fill="${handle}"/>
      <rect x="5" y="9" width="6" height="2" fill="${gold}"/>`,
    shield: `
      <rect x="4" y="2" width="8" height="2" fill="${handle}"/>
      <rect x="3" y="4" width="10" height="7" fill="${handle}"/>
      <rect x="4" y="11" width="8" height="2" fill="${handle}"/>
      <rect x="6" y="13" width="4" height="2" fill="${handle}"/>
      <rect x="6" y="5" width="4" height="5" fill="${blade}"/>`,
    pickaxe: `
      <rect x="4" y="2" width="8" height="2" fill="${blade}"/>
      <rect x="2" y="4" width="3" height="2" fill="${bladeDark}"/>
      <rect x="11" y="4" width="3" height="2" fill="${bladeDark}"/>
      <rect x="7" y="4" width="2" height="10" fill="${handle}"/>`,
    shovel: `
      <rect x="9" y="2" width="4" height="4" fill="${blade}"/>
      <rect x="7" y="6" width="2" height="2" fill="${handle}"/>
      <rect x="5" y="8" width="2" height="2" fill="${handle}"/>
      <rect x="3" y="10" width="3" height="3" fill="${handle}"/>`,
    hoe: `
      <rect x="5" y="2" width="8" height="2" fill="${blade}"/>
      <rect x="11" y="4" width="2" height="3" fill="${bladeDark}"/>
      <rect x="7" y="4" width="2" height="10" fill="${handle}"/>`,
    helmet: `
      <rect x="4" y="3" width="8" height="2" fill="${blade}"/>
      <rect x="3" y="5" width="10" height="6" fill="${blade}"/>
      <rect x="5" y="8" width="6" height="3" fill="#1F2937"/>`,
    chestplate: `
      <rect x="2" y="3" width="3" height="5" fill="${blade}"/>
      <rect x="11" y="3" width="3" height="5" fill="${blade}"/>
      <rect x="5" y="3" width="6" height="10" fill="${blade}"/>
      <rect x="7" y="4" width="2" height="3" fill="${bladeDark}"/>`,
    leggings: `
      <rect x="4" y="3" width="8" height="4" fill="${blade}"/>
      <rect x="4" y="7" width="3" height="6" fill="${bladeDark}"/>
      <rect x="9" y="7" width="3" height="6" fill="${bladeDark}"/>`,
    boots: `
      <rect x="3" y="4" width="3" height="6" fill="${blade}"/>
      <rect x="3" y="10" width="5" height="3" fill="${bladeDark}"/>
      <rect x="9" y="4" width="3" height="6" fill="${blade}"/>
      <rect x="9" y="10" width="5" height="3" fill="${bladeDark}"/>`,
    elytra: `
      <rect x="2" y="3" width="5" height="10" fill="#6366F1"/>
      <rect x="9" y="3" width="5" height="10" fill="#6366F1"/>
      <rect x="3" y="4" width="3" height="8" fill="#818CF8"/>
      <rect x="10" y="4" width="3" height="8" fill="#818CF8"/>`,
    potion: `
      <rect x="6" y="1" width="4" height="2" fill="#A07040"/>
      <rect x="5" y="3" width="6" height="1" fill="#D8E8F8"/>
      <rect x="6" y="4" width="4" height="2" fill="#D8E8F8"/>
      <rect x="4" y="6" width="8" height="2" fill="#D8E8F8"/>
      <rect x="3" y="8" width="10" height="6" fill="#D8E8F8"/>
      <rect x="4" y="14" width="8" height="1" fill="#D8E8F8"/>
      <rect x="4" y="8" width="8" height="5" fill="${liquidColor}"/>
      <rect x="5" y="13" width="6" height="1" fill="${liquidColor}"/>
      <rect x="5" y="8" width="2" height="3" fill="#FFFFFF" fill-opacity="0.45"/>`
  };

  const body = gearSprites[key] || gearSprites.sword;
  return `<svg width="34" height="34" viewBox="0 0 16 16" shape-rendering="crispEdges">${body}</svg>`;
}

function loadGearEnchants() {
  const gear = document.getElementById('ench-gear').value;
  const spriteBox = document.getElementById('gear-sprite-preview');
  if (spriteBox) spriteBox.innerHTML = renderMcSpriteSVG(gear);

  const box = document.getElementById('ench-checkboxes');
  box.innerHTML = '';
  GEAR_ENCHANTS[gear].forEach((e, idx) => {
    const lbl = document.createElement('label');
    lbl.style.cssText = 'display:flex; align-items:center; gap:6px; background:#333; padding:6px 8px; border:1px solid #555; color:#fff; font-weight:500; cursor:pointer; margin:0;';
    lbl.innerHTML = `<input type="checkbox" ${e.checked ? 'checked' : ''} onchange="calculateAnvilOrder()"> ${e.name}`;
    lbl.dataset.idx = idx;
    box.appendChild(lbl);
  });
  calculateAnvilOrder();
}

function calculateAnvilOrder() {
  const sel = document.getElementById('ench-gear');
  const gearKey = sel.value;
  const gearName = sel.options[sel.selectedIndex].text.split(' (')[0];
  const inputs = document.querySelectorAll('#ench-checkboxes input');

  const books = [];
  inputs.forEach((inp, i) => {
    if (inp.checked) {
      const e = GEAR_ENCHANTS[gearKey][i];
      books.push({ label: `${e.name} Book`, baseCost: e.mult * e.lvl, pwp: 0 });
    }
  });

  books.sort((a, b) => b.baseCost - a.baseCost);
  let pool = [{ label: `Clean ${gearName}`, baseCost: 0, pwp: 0 }, ...books];
  const steps = [];
  let totalLevels = 0, maxStepCost = 0;

  while (pool.length > 1) {
    const nextPool = [];
    for (let i = 0; i < pool.length; i += 2) {
      if (i + 1 < pool.length) {
        const left = pool[i], right = pool[i + 1];
        const penalty = ((1 << left.pwp) - 1) + ((1 << right.pwp) - 1);
        const cost = Math.max(1, right.baseCost + penalty);
        totalLevels += cost;
        maxStepCost = Math.max(maxStepCost, cost);
        steps.push({ left: left.label, right: right.label, cost });
        nextPool.push({
          label: `${left.label} + ${right.label}`,
          baseCost: left.baseCost + right.baseCost,
          pwp: Math.max(left.pwp, right.pwp) + 1
        });
      } else {
        nextPool.push(pool[i]);
      }
    }
    pool = nextPool;
  }

  document.getElementById('anvil-summary').innerHTML = `
    <strong>Total XP Cost:</strong> <span style="color:#80FF20; font-size:16px;">${totalLevels} Levels</span> &nbsp;|&nbsp;
    <strong>Peak Step:</strong> <span style="color:${maxStepCost > 39 ? '#FF5555' : '#55FFFF'};">${maxStepCost} Levels ${maxStepCost > 39 ? '(Too Expensive!)' : '(Safe ✓)'}</span>
  `;

  const list = document.getElementById('anvil-steps-list');
  list.innerHTML = steps.length
    ? steps.map((s, idx) => `
        <div class="anvil-step">
          <div style="font-size:13px;"><strong style="color:#FFFF55;">Step ${idx + 1}:</strong> [<strong>${s.left}</strong>] + [<strong>${s.right}</strong>]</div>
          <span class="badge-xp">${s.cost} XP Lvl</span>
        </div>`).join('')
    : '<div style="color:#AAA;">Select at least one enchantment book.</div>';
}

const potionGrid = document.getElementById('potion-grid');
ALL_POTIONS.forEach(p => {
  const card = document.createElement('div');
  card.className = 'potion-card';
  card.innerHTML = `
    <div class="potion-bottle">${renderMcSpriteSVG('potion', p.color)}</div>
    <div style="font-size:13px;">
      <div style="font-weight:700; color:#FFFF55; font-size:14px;">${p.name}</div>
      <div style="color:#55FFFF; margin-top:2px;"><strong>Recipe:</strong> ${p.base} + <u>${p.ing}</u></div>
      <div style="color:#D1D5DB; margin-top:3px;">${p.effect}</div>
    </div>`;
  potionGrid.appendChild(card);
});

// Init
renderMotdPreview();
generateGradient();
refreshChunkMap();
buildGive();
buildTellraw();
filterCommands();
loadGearEnchants();