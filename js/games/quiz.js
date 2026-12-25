import { sound } from '../audio.js';
import {
  generateLetterQuestion,
  generateNumberQuestion,
  generateReadingQuestion,
  generateMathQuestion
} from '../questions.js';
import { generateAdvancedQuestion } from '../questions_advanced.js';

export function renderQuizGame({ container, subject, ageMode, onAnswer }) {
  let currentQ = null;
  let locked = false;
  let builtSyllables = [];

  function nextQuestion() {
    locked = false;
    builtSyllables = [];
    if (ageMode.startsWith('level_')) {
      currentQ = generateAdvancedQuestion(ageMode, subject);
    } else if (subject === 'huruf') currentQ = generateLetterQuestion(ageMode);
    else if (subject === 'angka') currentQ = generateNumberQuestion(ageMode);
    else if (subject === 'membaca') currentQ = generateReadingQuestion(ageMode);
    else currentQ = generateMathQuestion(ageMode);

    render();
    if (currentQ.speech) {
      const lang = currentQ.speechLang || 'id-ID';
      setTimeout(() => sound.speak(currentQ.speech, { lang, rate: lang.startsWith('en') ? 0.94 : 0.92, pitch: lang.startsWith('en') ? 1.0 : 1.12 }), 180);
    }
  }

  function renderVisual() {
    if (currentQ.visualCount) {
      const items = Array.from({ length: currentQ.visualCount.count }, () => currentQ.visualCount.emoji);
      return `<div class="visual-count-grid">${items.map((e) => `<span class="count-item pop-in">${e}</span>`).join('')}</div>`;
    }
    if (currentQ.visualEquation) {
      const { emoji, a, op, b } = currentQ.visualEquation;
      return `
        <div class="visual-equation">
          <div class="eq-group">${emoji.repeat(a)}</div>
          <div class="eq-op">${op}</div>
          <div class="eq-group">${emoji.repeat(b)}</div>
        </div>
        <div class="eq-numbers">${a} ${op} ${b} = ?</div>
      `;
    }
    if (currentQ.visualBigText) {
      return `<div class="visual-big-text">${currentQ.visual}</div>`;
    }
    if (currentQ.visualReadingBox) {
      return `<div class="visual-reading-box">${currentQ.visual}</div>`;
    }
    if (currentQ.visualSequence) {
      return `<div class="visual-sequence">${currentQ.visual}</div>`;
    }
    if (currentQ.visual) {
      const isLabel = String(currentQ.visual).length > 4;
      return `
        <div class="${isLabel ? 'visual-badge-text' : 'visual-emoji'}">${currentQ.visual}</div>
        ${currentQ.visualSub ? `<div class="visual-sub">${currentQ.visualSub}</div>` : ''}
        ${currentQ.visualHint ? `<div class="visual-hint">${currentQ.visualHint}</div>` : ''}
      `;
    }
    return '';
  }

  function handleChoice(btn, value) {
    if (locked) return;
    const isCorrect = value === currentQ.answer;

    if (isCorrect) {
      locked = true;
      btn.classList.add('correct');
      sound.playSuccess();
      sound.speak('Hebat! Benar!', { pitch: 1.2 });
      onAnswer(true);
      setTimeout(nextQuestion, 1150);
    } else {
      btn.classList.add('wrong');
      sound.playWrong();
      sound.speak('Coba lagi ya!');
      onAnswer(false);
      setTimeout(() => btn.classList.remove('wrong'), 550);
    }
  }

  function handleSyllableTap(tileBtn, syl) {
    if (locked) return;
    sound.playPop();
    builtSyllables.push({ syl, btn: tileBtn });
    tileBtn.disabled = true;
    tileBtn.classList.add('used');
    updateSyllableSlots();

    if (builtSyllables.length === currentQ.targetSyllables.length) {
      const formed = builtSyllables.map((x) => x.syl).join('');
      if (formed === currentQ.targetWord) {
        locked = true;
        sound.playSuccess();
        sound.speak(`Pintar! ${currentQ.targetWord.toLowerCase()}!`, { pitch: 1.2 });
        document.querySelectorAll('.syllable-slot').forEach((el) => el.classList.add('correct'));
        onAnswer(true);
        setTimeout(nextQuestion, 1250);
      } else {
        sound.playWrong();
        sound.speak('Belum tepat, ayo susun lagi!');
        onAnswer(false);
        setTimeout(() => {
          builtSyllables.forEach((x) => {
            x.btn.disabled = false;
            x.btn.classList.remove('used');
          });
          builtSyllables = [];
          updateSyllableSlots();
        }, 700);
      }
    }
  }

  function updateSyllableSlots() {
    const slotsEl = container.querySelector('#syllable-slots');
    if (!slotsEl) return;
    slotsEl.innerHTML = currentQ.targetSyllables
      .map((_, i) => {
        const item = builtSyllables[i];
        return `<div class="syllable-slot ${item ? 'filled' : ''}">${item ? item.syl : '?'}</div>`;
      })
      .join('');
  }

  function render() {
    const isToddler = ageMode === 'age_1_2' || ageMode === 'age_3_4';
    const hasLongText = currentQ.options ? currentQ.options.some((o) => String(o.label).length > 10) : false;
    const gridCls = hasLongText ? 'cols-1' : currentQ.options && currentQ.options.length <= 3 ? 'cols-3' : 'cols-2';
    container.innerHTML = `
      <div class="quiz-card">
        <div class="prompt-row">
          <button class="btn-speak" id="btn-repeat-speech" aria-label="Dengarkan soal">🔊</button>
          <h2 class="quiz-prompt ${isToddler ? 'toddler-text' : ''}">${currentQ.prompt}</h2>
        </div>

        <div class="visual-stage">
          ${renderVisual()}
        </div>

        ${
          currentQ.type === 'syllable-builder'
            ? `
              <div class="syllable-slots" id="syllable-slots"></div>
              <div class="syllable-tiles" id="syllable-tiles">
                ${currentQ.tiles
                  .map((t, idx) => `<button class="btn-3d btn-tile" data-idx="${idx}" data-syl="${t}">${t}</button>`)
                  .join('')}
              </div>
              <button class="btn-3d btn-secondary btn-small" id="btn-reset-syl">🔄 Ulangi Susunan</button>
            `
            : `
              <div class="options-grid ${gridCls}">
                ${currentQ.options
                  .map(
                    (opt) => `
                    <button class="btn-3d btn-option ${isToddler ? 'btn-option-lg' : ''} ${opt.isEmojiOption ? 'btn-emoji-opt' : ''} ${hasLongText ? 'btn-option-text' : ''}" data-val="${opt.value}">
                      <span class="opt-main">${opt.label}</span>
                      ${opt.subLabel ? `<span class="opt-sub">${opt.subLabel}</span>` : ''}
                    </button>
                  `
                  )
                  .join('')}
              </div>
            `
        }
      </div>
    `;

    container.querySelector('#btn-repeat-speech').addEventListener('click', () => {
      sound.playPop();
      const lang = currentQ.speechLang || 'id-ID';
      sound.speak(currentQ.speech || currentQ.prompt, { lang, rate: lang.startsWith('en') ? 0.94 : 0.92, pitch: lang.startsWith('en') ? 1.0 : 1.12 });
    });

    if (currentQ.type === 'syllable-builder') {
      updateSyllableSlots();
      container.querySelectorAll('.btn-tile').forEach((btn) => {
        btn.addEventListener('click', () => handleSyllableTap(btn, btn.dataset.syl));
      });
      container.querySelector('#btn-reset-syl').addEventListener('click', () => {
        sound.playPop();
        builtSyllables.forEach((x) => {
          x.btn.disabled = false;
          x.btn.classList.remove('used');
        });
        builtSyllables = [];
        updateSyllableSlots();
      });
    } else {
      container.querySelectorAll('.btn-option').forEach((btn) => {
        btn.addEventListener('click', () => handleChoice(btn, btn.dataset.val));
      });
    }
  }

  nextQuestion();
}
