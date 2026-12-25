import { sound } from '../audio.js';

export function renderTesKoranGame({ container, onAnswer }) {
  const DURATION = 60;
  let timeLeft = DURATION;
  let timerId = null;
  let started = false;
  let finished = false;
  let numbers = [];
  let index = 0;
  let correctCount = 0;
  let totalCount = 0;

  function generateStrip(len = 250) {
    return Array.from({ length: len }, () => Math.floor(Math.random() * 9) + 1);
  }

  function startRound() {
    clearInterval(timerId);
    numbers = generateStrip();
    index = 0;
    correctCount = 0;
    totalCount = 0;
    timeLeft = DURATION;
    started = true;
    finished = false;
    render();

    timerId = setInterval(() => {
      if (!document.body.contains(container)) {
        clearInterval(timerId);
        return;
      }
      timeLeft -= 1;
      const timerEl = container.querySelector('#koran-timer');
      if (timerEl) timerEl.textContent = `⏱️ ${timeLeft}d`;
      if (timeLeft <= 0) {
        clearInterval(timerId);
        finished = true;
        sound.playFanfare();
        renderResult();
      }
    }, 1000);
  }

  function handleDigit(digit) {
    if (!started || finished) return;
    const a = numbers[index];
    const b = numbers[index + 1];
    const expected = (a + b) % 10;
    const isCorrect = digit === expected;

    totalCount += 1;
    if (isCorrect) {
      correctCount += 1;
      sound.playPop();
      onAnswer(true, 1);
    } else {
      sound.playWrong();
      onAnswer(false, 0);
    }

    index += 1;
    if (index >= numbers.length - 2) {
      numbers = numbers.concat(generateStrip(100));
    }
    updateStripUI();
  }

  function updateStripUI() {
    const stripEl = container.querySelector('#koran-strip');
    const scoreEl = container.querySelector('#koran-score');
    if (scoreEl) {
      const acc = totalCount > 0 ? Math.round((correctCount / totalCount) * 100) : 100;
      scoreEl.textContent = `✅ ${correctCount}/${totalCount} (${acc}%)`;
    }
    if (!stripEl) return;

    const a = numbers[index];
    const b = numbers[index + 1];
    const next1 = numbers[index + 2];
    const next2 = numbers[index + 3];

    stripEl.innerHTML = `
      <div class="koran-active-pair">
        <span class="koran-num">${a}</span>
        <span class="koran-plus">+</span>
        <span class="koran-num">${b}</span>
        <span class="koran-eq">=</span>
        <span class="koran-q">?</span>
      </div>
      <div class="koran-upcoming">
        <span>Berikutnya: ${b} + ${next1}</span>
        <span>lalu ${next1} + ${next2}</span>
      </div>
    `;
  }

  function renderResult() {
    const acc = totalCount > 0 ? Math.round((correctCount / totalCount) * 100) : 0;
    container.innerHTML = `
      <div class="quiz-card">
        <div class="koran-result">
          <div class="visual-emoji">📰</div>
          <h2>Hasil Tes Koran (Kraepelin)</h2>
          <div class="koran-stats-grid">
            <div class="koran-stat-box"><strong>${correctCount}</strong><span>Benar</span></div>
            <div class="koran-stat-box"><strong>${totalCount}</strong><span>Total Dijawab</span></div>
            <div class="koran-stat-box"><strong>${acc}%</strong><span>Akurasi</span></div>
          </div>
          <p class="help-text">Kecepatan: <strong>${totalCount} soal / menit</strong></p>
          <button class="btn-3d btn-success full-width" id="btn-koran-restart">🔄 Main Lagi (60 Detik)</button>
        </div>
      </div>
    `;
    container.querySelector('#btn-koran-restart').addEventListener('click', () => {
      sound.playPop();
      startRound();
    });
  }

  function render() {
    if (!started) {
      container.innerHTML = `
        <div class="quiz-card">
          <div class="koran-intro">
            <div class="visual-emoji">📰</div>
            <h2>Tes Koran (Pauli / Kraepelin)</h2>
            <p>Jumlahkan 2 angka yang tampil, lalu ketuk <strong>digit satuannya saja</strong> secepat mungkin dalam 60 detik!</p>
            <div class="koran-example">Contoh: <strong>7 + 8 = 15</strong> → Ketuk <strong>5</strong></div>
            <button class="btn-3d btn-success full-width" id="btn-koran-start">▶️ Mulai Tes (60 Detik)</button>
          </div>
        </div>
      `;
      container.querySelector('#btn-koran-start').addEventListener('click', () => {
        sound.playPop();
        startRound();
      });
      return;
    }

    container.innerHTML = `
      <div class="quiz-card">
        <div class="koran-topbar">
          <span class="level-badge" id="koran-timer">⏱️ ${timeLeft}d</span>
          <span class="streak-badge" id="koran-score">✅ 0/0 (100%)</span>
        </div>

        <div class="koran-strip" id="koran-strip"></div>

        <div class="koran-keypad" id="koran-keypad">
          ${[1, 2, 3, 4, 5, 6, 7, 8, 9, 0]
            .map((d) => `<button class="btn-3d btn-keypad" data-digit="${d}">${d}</button>`)
            .join('')}
        </div>
      </div>
    `;

    updateStripUI();
    container.querySelectorAll('.btn-keypad').forEach((btn) => {
      btn.addEventListener('click', () => handleDigit(Number(btn.dataset.digit)));
    });
  }

  render();
}
