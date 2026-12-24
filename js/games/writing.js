import { sound } from '../audio.js';
import { getWritingItems } from '../questions.js';

const BRUSH_COLORS = [
  { id: 'blue', hex: '#0EA5E9', label: 'Biru' },
  { id: 'red', hex: '#F43F5E', label: 'Merah' },
  { id: 'green', hex: '#10B981', label: 'Hijau' },
  { id: 'orange', hex: '#F97316', label: 'Oranye' },
  { id: 'purple', hex: '#8B5CF6', label: 'Ungu' },
  { id: 'rainbow', hex: 'rainbow', label: 'Pelangi' }
];

export function renderWritingGame({ container, ageMode, onAnswer }) {
  const items = getWritingItems(ageMode);
  let currentIndex = 0;
  let activeColor = 'rainbow';
  let showGuide = true;
  let isDrawing = false;
  let strokePoints = 0;
  let hue = 0;

  let canvas, ctx;

  function render() {
    const item = items[currentIndex];
    container.innerHTML = `
      <div class="writing-card">
        <div class="writing-header">
          <button class="btn-3d btn-small btn-nav" id="btn-prev-write">⬅️</button>
          <div class="writing-title">
            <button class="btn-speak" id="btn-speak-write">🔊</button>
            <span>Tulis: <strong>${item.name}</strong></span>
          </div>
          <button class="btn-3d btn-small btn-nav" id="btn-next-write">➡️</button>
        </div>

        <div class="canvas-wrapper" id="canvas-wrapper">
          <canvas id="write-canvas"></canvas>
          <div class="canvas-hint" id="canvas-hint">Tebalkan dengan jarimu! 👆</div>
        </div>

        <div class="color-palette">
          ${BRUSH_COLORS.map(
            (c) => `
            <button class="color-dot ${c.hex === activeColor ? 'active' : ''} ${c.hex === 'rainbow' ? 'rainbow-dot' : ''}"
              data-color="${c.hex}"
              style="${c.hex !== 'rainbow' ? `background:${c.hex}` : ''}"
              aria-label="${c.label}">
            </button>
          `
          ).join('')}
        </div>

        <div class="writing-actions">
          <button class="btn-3d btn-secondary btn-small" id="btn-clear-canvas">🗑️ Hapus</button>
          <button class="btn-3d btn-secondary btn-small" id="btn-toggle-guide">${showGuide ? '👁️ Pola: ON' : '👁️ Pola: OFF'}</button>
          <button class="btn-3d btn-success" id="btn-done-write">Selesai! ⭐</button>
        </div>
      </div>
    `;

    canvas = container.querySelector('#write-canvas');
    ctx = canvas.getContext('2d');
    setupCanvas();
    bindEvents();

    sound.speak(`Ayo menulis ${item.name}`);
  }

  function setupCanvas() {
    const wrapper = container.querySelector('#canvas-wrapper');
    const rect = wrapper.getBoundingClientRect();
    const size = Math.min(rect.width || 320, 380);
    const height = ageMode === 'age_1_2' || ageMode === 'age_3_4' ? 280 : 260;

    const dpr = window.devicePixelRatio || 1;
    canvas.width = size * dpr;
    canvas.height = height * dpr;
    canvas.style.width = `${size}px`;
    canvas.style.height = `${height}px`;
    ctx.scale(dpr, dpr);

    strokePoints = 0;
    drawGuide(size, height);
  }

  function drawGuide(w, h) {
    ctx.clearRect(0, 0, w, h);
    if (!showGuide) return;

    const item = items[currentIndex];
    ctx.save();
    ctx.strokeStyle = '#CBD5E1';
    ctx.fillStyle = '#E2E8F0';
    ctx.lineWidth = 4;
    ctx.setLineDash([10, 10]);
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';

    const cx = w / 2;
    const cy = h / 2;

    if (item.kind === 'shape') {
      ctx.beginPath();
      if (item.id === 'circle') {
        ctx.arc(cx, cy, 85, 0, Math.PI * 2);
      } else if (item.id === 'line-v') {
        ctx.moveTo(cx, 35);
        ctx.lineTo(cx, h - 35);
      } else if (item.id === 'line-h') {
        ctx.moveTo(45, cy);
        ctx.lineTo(w - 45, cy);
      } else if (item.id === 'triangle') {
        ctx.moveTo(cx, 35);
        ctx.lineTo(cx + 95, h - 40);
        ctx.lineTo(cx - 95, h - 40);
        ctx.closePath();
      }
      ctx.stroke();
    } else {
      const len = item.label.length;
      const fontSize = item.kind === 'word' ? (len > 7 ? 52 : len > 5 ? 68 : 88) : 175;
      ctx.font = `700 ${fontSize}px Fredoka, Nunito, sans-serif`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(item.label, cx, cy + 6);
      ctx.setLineDash([8, 8]);
      ctx.strokeStyle = '#94A3B8';
      ctx.lineWidth = 2.5;
      ctx.strokeText(item.label, cx, cy + 6);
    }
    ctx.restore();
  }

  function getPos(e) {
    const rect = canvas.getBoundingClientRect();
    return {
      x: e.clientX - rect.left,
      y: e.clientY - rect.top
    };
  }

  function startDraw(e) {
    e.preventDefault();
    isDrawing = true;
    const hint = container.querySelector('#canvas-hint');
    if (hint) hint.style.opacity = '0';

    const pos = getPos(e);
    ctx.beginPath();
    ctx.moveTo(pos.x, pos.y);
    canvas.setPointerCapture(e.pointerId);
  }

  function moveDraw(e) {
    if (!isDrawing) return;
    e.preventDefault();
    const pos = getPos(e);
    strokePoints += 1;

    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.lineWidth = ageMode === 'age_1_2' || ageMode === 'age_3_4' ? 18 : 13;

    if (activeColor === 'rainbow') {
      hue = (hue + 4) % 360;
      ctx.strokeStyle = `hsl(${hue}, 88%, 55%)`;
    } else {
      ctx.strokeStyle = activeColor;
    }

    ctx.lineTo(pos.x, pos.y);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(pos.x, pos.y);
  }

  function endDraw() {
    isDrawing = false;
    ctx.beginPath();
  }

  function bindEvents() {
    canvas.addEventListener('pointerdown', startDraw);
    canvas.addEventListener('pointermove', moveDraw);
    canvas.addEventListener('pointerup', endDraw);
    canvas.addEventListener('pointercancel', endDraw);

    container.querySelector('#btn-speak-write').addEventListener('click', () => {
      sound.playPop();
      sound.speak(`Ayo menulis ${items[currentIndex].name}`);
    });

    container.querySelector('#btn-prev-write').addEventListener('click', () => {
      sound.playPop();
      currentIndex = (currentIndex - 1 + items.length) % items.length;
      render();
    });

    container.querySelector('#btn-next-write').addEventListener('click', () => {
      sound.playPop();
      currentIndex = (currentIndex + 1) % items.length;
      render();
    });

    container.querySelectorAll('.color-dot').forEach((dot) => {
      dot.addEventListener('click', () => {
        sound.playPop();
        activeColor = dot.dataset.color;
        container.querySelectorAll('.color-dot').forEach((d) => d.classList.remove('active'));
        dot.classList.add('active');
      });
    });

    container.querySelector('#btn-clear-canvas').addEventListener('click', () => {
      sound.playPop();
      setupCanvas();
    });

    container.querySelector('#btn-toggle-guide').addEventListener('click', () => {
      sound.playPop();
      showGuide = !showGuide;
      setupCanvas();
      container.querySelector('#btn-toggle-guide').textContent = showGuide ? '👁️ Pola: ON' : '👁️ Pola: OFF';
    });

    container.querySelector('#btn-done-write').addEventListener('click', () => {
      if (strokePoints < 8) {
        sound.playWrong();
        sound.speak('Ayo coret-coret dulu di papan tulisnya ya!');
        return;
      }
      sound.playSuccess();
      sound.speak('Bagus sekali! Kamu pintar menulis!', { pitch: 1.2 });
      onAnswer(true);
      setTimeout(() => {
        currentIndex = (currentIndex + 1) % items.length;
        render();
      }, 1100);
    });
  }

  render();
}
