import { sound } from '../audio.js';
import { generateCodingLevel } from '../questions.js';

const CMD_META = {
  UP: { icon: '⬆️', label: 'Atas', dr: -1, dc: 0 },
  DOWN: { icon: '⬇️', label: 'Bawah', dr: 1, dc: 0 },
  LEFT: { icon: '⬅️', label: 'Kiri', dr: 0, dc: -1 },
  RIGHT: { icon: '➡️', label: 'Kanan', dr: 0, dc: 1 }
};

export function renderCodingGame({ container, ageMode, onAnswer }) {
  let levelNum = 1;
  let level = null;
  let program = [];
  let heroPos = null;
  let collectedStars = new Set();
  let isRunning = false;
  let statusMsg = '';

  function loadLevel() {
    level = generateCodingLevel(ageMode, levelNum);
    program = [];
    collectedStars = new Set();
    isRunning = false;
    if (level.mode === 'maze') {
      heroPos = { ...level.start };
      statusMsg = `Bantu ${level.theme.name} menuju ${level.theme.goalName}!`;
      sound.speak(statusMsg);
    } else {
      sound.speak(level.speech);
    }
    render();
  }

  function addCommand(cmd) {
    if (isRunning) return;
    if (cmd === 'LOOP2') {
      if (program.length === 0) {
        sound.playWrong();
        statusMsg = 'Pilih arah dulu sebelum Ulangi 2x!';
        updateStatus();
        return;
      }
      const last = program[program.length - 1];
      if (program.length < level.maxSteps) {
        program.push(last);
        sound.playPop();
      }
    } else if (program.length < level.maxSteps) {
      program.push(cmd);
      sound.playPop();
    } else {
      sound.playWrong();
      statusMsg = 'Langkah sudah penuh!';
      updateStatus();
    }
    renderQueue();
  }

  function removeCommand(idx) {
    if (isRunning) return;
    sound.playPop();
    program.splice(idx, 1);
    renderQueue();
  }

  function resetHero() {
    if (isRunning) return;
    heroPos = { ...level.start };
    collectedStars = new Set();
    statusMsg = `Bantu ${level.theme.name} menuju ${level.theme.goalName}!`;
    renderGrid();
    updateStatus();
  }

  async function runProgram() {
    if (isRunning || program.length === 0) {
      if (program.length === 0) {
        sound.playWrong();
        sound.speak('Tambahkan langkah panah dulu ya!');
      }
      return;
    }

    isRunning = true;
    heroPos = { ...level.start };
    collectedStars = new Set();
    renderGrid();

    for (let i = 0; i < program.length; i++) {
      const cmd = program[i];
      const meta = CMD_META[cmd];
      const nextR = heroPos.r + meta.dr;
      const nextC = heroPos.c + meta.dc;

      // Highlight active command
      const queueItems = container.querySelectorAll('.queue-chip');
      queueItems.forEach((el, idx) => el.classList.toggle('active-step', idx === i));

      await new Promise((r) => setTimeout(r, 380));

      // Bounds check
      if (nextR < 0 || nextR >= level.size || nextC < 0 || nextC >= level.size) {
        sound.playWrong();
        statusMsg = 'Ups! Keluar jalur! Coba lagi ya.';
        sound.speak('Ups, keluar jalur!');
        updateStatus();
        isRunning = false;
        onAnswer(false);
        return;
      }

      // Obstacle check
      if (level.obstacles.some((o) => o.r === nextR && o.c === nextC)) {
        sound.playWrong();
        statusMsg = `Ups! Menabrak ${level.theme.obstacle}! Coba ubah langkah.`;
        sound.speak('Ups, menabrak rintangan!');
        updateStatus();
        isRunning = false;
        onAnswer(false);
        return;
      }

      heroPos = { r: nextR, c: nextC };
      sound.playStep();

      // Bonus star check
      const starKey = `${nextR},${nextC}`;
      if (level.stars.some((s) => s.r === nextR && s.c === nextC)) {
        collectedStars.add(starKey);
        sound.playStar();
      }

      renderGrid();

      // Goal check
      if (heroPos.r === level.goal.r && heroPos.c === level.goal.c) {
        sound.playSuccess();
        sound.speak('Yeay! Berhasil sampai tujuan!', { pitch: 1.2 });
        statusMsg = 'Yeay! Berhasil! ⭐';
        updateStatus();
        const bonus = collectedStars.size;
        onAnswer(true, 1 + bonus);
        levelNum += 1;
        setTimeout(loadLevel, 1300);
        return;
      }
    }

    // Finished queue without reaching goal
    sound.playWrong();
    statusMsg = 'Belum sampai tujuan, tambah langkah lagi ya!';
    sound.speak('Belum sampai, ayo tambah langkah lagi!');
    updateStatus();
    isRunning = false;
  }

  function updateStatus() {
    const el = container.querySelector('#coding-status');
    if (el) el.textContent = statusMsg;
  }

  function renderGrid() {
    const gridEl = container.querySelector('#coding-grid');
    if (!gridEl) return;

    let html = '';
    for (let r = 0; r < level.size; r++) {
      for (let c = 0; c < level.size; c++) {
        const isHero = heroPos.r === r && heroPos.c === c;
        const isGoal = level.goal.r === r && level.goal.c === c;
        const isObs = level.obstacles.some((o) => o.r === r && o.c === c);
        const isStar = level.stars.some((s) => s.r === r && s.c === c) && !collectedStars.has(`${r},${c}`);

        let content = '';
        let cls = 'grid-cell';
        if (isHero) {
          content = level.theme.hero;
          cls += ' cell-hero';
        } else if (isGoal) {
          content = level.theme.target;
          cls += ' cell-goal';
        } else if (isObs) {
          content = level.theme.obstacle;
          cls += ' cell-obs';
        } else if (isStar) {
          content = '⭐';
          cls += ' cell-star';
        }
        html += `<div class="${cls}">${content}</div>`;
      }
    }
    gridEl.innerHTML = html;
  }

  function renderQueue() {
    const qEl = container.querySelector('#coding-queue');
    if (!qEl) return;
    if (program.length === 0) {
      qEl.innerHTML = '<span class="queue-placeholder">Ketuk panah di bawah untuk menyusun kode...</span>';
      return;
    }
    qEl.innerHTML = program
      .map(
        (cmd, idx) => `
        <button class="queue-chip" data-idx="${idx}" title="Ketuk untuk hapus">
          ${CMD_META[cmd].icon}
        </button>
      `
      )
      .join('');
    qEl.querySelectorAll('.queue-chip').forEach((chip) => {
      chip.addEventListener('click', () => removeCommand(Number(chip.dataset.idx)));
    });
  }

  function render() {
    if (level.mode === 'logic-quiz') {
      container.innerHTML = `
        <div class="quiz-card">
          <div class="coding-top">
            <span class="level-badge">Level ${levelNum}</span>
            <button class="btn-speak" id="btn-coding-speak">🔊</button>
          </div>
          <h2 class="quiz-prompt">${level.prompt}</h2>
          <pre class="code-snippet-box">${level.visual}</pre>
          <div class="options-grid ${level.options.length <= 2 ? 'cols-2' : 'cols-2'}">
            ${level.options
              .map(
                (opt) => `
              <button class="btn-3d btn-option" data-val="${opt}">
                <span class="opt-main" style="font-size:1.15rem">${opt}</span>
              </button>
            `
              )
              .join('')}
          </div>
        </div>
      `;

      container.querySelector('#btn-coding-speak').addEventListener('click', () => sound.speak(level.speech));
      container.querySelectorAll('.btn-option').forEach((btn) => {
        btn.addEventListener('click', () => {
          if (btn.dataset.val === level.answer) {
            btn.classList.add('correct');
            sound.playSuccess();
            sound.speak('Logika kamu hebat!', { pitch: 1.15 });
            onAnswer(true);
            levelNum += 1;
            setTimeout(loadLevel, 1100);
          } else {
            btn.classList.add('wrong');
            sound.playWrong();
            sound.speak('Coba periksa lagi logikanya!');
            onAnswer(false);
            setTimeout(() => btn.classList.remove('wrong'), 500);
          }
        });
      });
      return;
    }

    if (level.mode === 'pattern') {
      container.innerHTML = `
        <div class="quiz-card">
          <div class="prompt-row">
            <button class="btn-speak" id="btn-coding-speak">🔊</button>
            <h2 class="quiz-prompt toddler-text">${level.prompt}</h2>
          </div>
          <div class="pattern-row">
            ${level.seq.map((s) => `<div class="pattern-box ${s === '?' ? 'pattern-q' : ''}">${s}</div>`).join('')}
          </div>
          <div class="options-grid cols-3">
            ${level.options
              .map(
                (opt) => `
              <button class="btn-3d btn-option btn-option-lg btn-emoji-opt" data-val="${opt}">
                <span class="opt-main">${opt}</span>
              </button>
            `
              )
              .join('')}
          </div>
        </div>
      `;

      container.querySelector('#btn-coding-speak').addEventListener('click', () => sound.speak(level.speech));
      container.querySelectorAll('.btn-option').forEach((btn) => {
        btn.addEventListener('click', () => {
          if (btn.dataset.val === level.answer) {
            btn.classList.add('correct');
            sound.playSuccess();
            sound.speak('Hebat! Pola benar!', { pitch: 1.2 });
            onAnswer(true);
            levelNum += 1;
            setTimeout(loadLevel, 1100);
          } else {
            btn.classList.add('wrong');
            sound.playWrong();
            sound.speak('Coba lagi ya!');
            onAnswer(false);
            setTimeout(() => btn.classList.remove('wrong'), 500);
          }
        });
      });
      return;
    }

    // Maze mode
    container.innerHTML = `
      <div class="coding-card">
        <div class="coding-top">
          <span class="level-badge">Level ${levelNum}</span>
          <span class="coding-status" id="coding-status">${statusMsg}</span>
        </div>

        <div class="coding-grid size-${level.size}" id="coding-grid" style="grid-template-columns: repeat(${level.size}, 1fr);"></div>

        <div class="coding-queue-box">
          <div class="queue-label">Program (${program.length}/${level.maxSteps}):</div>
          <div class="coding-queue" id="coding-queue"></div>
        </div>

        <div class="coding-controls">
          <div class="arrow-pad">
            <button class="btn-3d btn-cmd" data-cmd="UP">⬆️</button>
            <button class="btn-3d btn-cmd" data-cmd="DOWN">⬇️</button>
            <button class="btn-3d btn-cmd" data-cmd="LEFT">⬅️</button>
            <button class="btn-3d btn-cmd" data-cmd="RIGHT">➡️</button>
            ${level.allowLoop ? `<button class="btn-3d btn-cmd btn-loop" data-cmd="LOOP2">🔁 2x</button>` : ''}
          </div>
          <div class="run-pad">
            <button class="btn-3d btn-secondary btn-small" id="btn-code-clear">🗑️ Hapus</button>
            <button class="btn-3d btn-success" id="btn-code-run">▶️ Jalankan!</button>
          </div>
        </div>
      </div>
    `;

    renderGrid();
    renderQueue();

    container.querySelectorAll('.btn-cmd').forEach((btn) => {
      btn.addEventListener('click', () => addCommand(btn.dataset.cmd));
    });
    container.querySelector('#btn-code-clear').addEventListener('click', () => {
      if (isRunning) return;
      sound.playPop();
      program = [];
      resetHero();
      renderQueue();
    });
    container.querySelector('#btn-code-run').addEventListener('click', runProgram);
  }

  loadLevel();
}
