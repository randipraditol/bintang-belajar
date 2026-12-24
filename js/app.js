import { sound } from './audio.js';
import { storage, STICKER_CATALOG } from './storage.js';
import { renderQuizGame } from './games/quiz.js';
import { renderWritingGame } from './games/writing.js';
import { renderCodingGame } from './games/coding.js';

const SUBJECT_LABELS = {
  huruf: '🔤 Mengenal Huruf',
  angka: '🔢 Mengenal Angka',
  menulis: '✏️ Belajar Menulis',
  membaca: '📖 Belajar Membaca',
  berhitung: '🧮 Berhitung Seru',
  coding: '🤖 Coding Anak'
};

let currentSubject = null;
let gateAnswer = 0;

// Register Service Worker for Android PWA
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./sw.js').catch(() => {});
  });
}

function $(id) {
  return document.getElementById(id);
}

function showScreen(screenId) {
  document.querySelectorAll('.screen').forEach((s) => s.classList.remove('active'));
  $(screenId).classList.add('active');
  const isHome = screenId === 'screen-home';
  $('btn-home').classList.toggle('hidden', isHome);
  $('brand-pill').classList.toggle('hidden', !isHome);
}

function launchConfetti() {
  const layer = $('confetti-layer');
  const colors = ['#F43F5E', '#0EA5E9', '#FACC15', '#10B981', '#8B5CF6', '#F97316'];
  for (let i = 0; i < 28; i++) {
    const piece = document.createElement('div');
    piece.className = 'confetti-piece';
    piece.style.left = `${Math.random() * 100}%`;
    piece.style.background = colors[i % colors.length];
    piece.style.animationDelay = `${Math.random() * 0.35}s`;
    layer.appendChild(piece);
    setTimeout(() => piece.remove(), 1800);
  }
}

function showStickerToast(sticker) {
  $('toast-emoji').textContent = sticker.emoji;
  $('toast-text').textContent = `${sticker.name} (${sticker.cost} ⭐)`;
  $('sticker-toast').classList.remove('hidden');
  sound.playFanfare();
  launchConfetti();
  setTimeout(() => $('sticker-toast').classList.add('hidden'), 3200);
}

function refreshUI() {
  const profile = storage.getActiveProfile();
  $('star-count').textContent = profile.stars;
  $('game-streak-badge').textContent = `🔥 ${profile.streak}`;
  $('sticker-badge').textContent = `${profile.stickers.length}/${STICKER_CATALOG.length}`;

  $('name-adik').textContent = storage.state.profiles.adik.name;
  $('name-kakak').textContent = storage.state.profiles.kakak.name;

  $('card-adik').classList.toggle('active', profile.id === 'adik');
  $('card-kakak').classList.toggle('active', profile.id === 'kakak');

  $('hero-mascot').textContent = profile.avatar;
  $('hero-greeting').textContent = `Halo ${profile.name}! Ayo Main!`;
  $('hero-sub').textContent =
    profile.ageMode === 'toddler'
      ? 'Mode Balita (2,5 Thn) • Sentuh gambar yang seru!'
      : 'Mode Prasekolah (5,5 Thn) • Siap jadi juara?';

  $('btn-mute').textContent = storage.state.muted ? '🔇' : '🔊';
  sound.setMuted(storage.state.muted);
}

function handleGameAnswer(isCorrect, starsEarned = 1) {
  const { profile, newlyUnlocked } = storage.recordAnswer(currentSubject, isCorrect, starsEarned);
  $('star-count').textContent = profile.stars;
  $('game-streak-badge').textContent = `🔥 ${profile.streak}`;

  if (isCorrect && profile.streak > 0 && profile.streak % 5 === 0) {
    launchConfetti();
  }
  if (newlyUnlocked.length > 0) {
    showStickerToast(newlyUnlocked[0]);
  }
}

function startSubject(subject) {
  currentSubject = subject;
  const profile = storage.getActiveProfile();
  $('game-subject-badge').textContent = SUBJECT_LABELS[subject];
  showScreen('screen-game');

  const stage = $('game-stage');
  stage.innerHTML = '';

  if (subject === 'menulis') {
    renderWritingGame({ container: stage, ageMode: profile.ageMode, onAnswer: handleGameAnswer });
  } else if (subject === 'coding') {
    renderCodingGame({ container: stage, ageMode: profile.ageMode, onAnswer: handleGameAnswer });
  } else {
    renderQuizGame({ container: stage, subject, ageMode: profile.ageMode, onAnswer: handleGameAnswer });
  }
}

function renderStickersScreen() {
  const profile = storage.getActiveProfile();
  const grid = $('stickers-grid');
  grid.innerHTML = STICKER_CATALOG.map((st) => {
    const unlocked = profile.stickers.includes(st.id);
    return `
      <div class="sticker-card ${unlocked ? 'unlocked' : 'locked'}">
        <div class="sticker-emoji">${st.emoji}</div>
        <div class="sticker-name">${st.name}</div>
        <div class="sticker-cost">${unlocked ? '✅ Terbuka' : `🔒 ${st.cost} ⭐`}</div>
      </div>
    `;
  }).join('');
  showScreen('screen-stickers');
}

// Parent Modal Logic
function openParentModal() {
  const a = Math.floor(Math.random() * 6) + 3;
  const b = Math.floor(Math.random() * 6) + 2;
  gateAnswer = a + b;
  $('gate-question').textContent = `${a} + ${b} = ?`;
  $('gate-input').value = '';
  $('parent-gate').classList.remove('hidden');
  $('parent-settings-body').classList.add('hidden');
  $('parent-modal').classList.remove('hidden');
}

function populateParentSettings() {
  const profile = storage.getActiveProfile();
  $('input-name-adik').value = storage.state.profiles.adik.name;
  $('input-name-kakak').value = storage.state.profiles.kakak.name;
  $('stats-profile-name').textContent = profile.name;

  const statsList = $('stats-list');
  statsList.innerHTML = Object.entries(SUBJECT_LABELS)
    .map(([key, label]) => {
      const s = profile.progress[key] || { questionsAnswered: 0, correctAnswers: 0 };
      const acc = s.questionsAnswered > 0 ? Math.round((s.correctAnswers / s.questionsAnswered) * 100) : 0;
      return `
        <div class="stat-row">
          <span>${label}</span>
          <strong>${s.correctAnswers}/${s.questionsAnswered} (${acc}%)</strong>
        </div>
      `;
    })
    .join('');

  $('input-sb-url').value = storage.supabaseConfig.url || '';
  $('input-sb-key').value = storage.supabaseConfig.anonKey || '';
  $('sb-status').textContent = storage.isSupabaseConfigured()
    ? '🟢 Konfigurasi Supabase tersimpan'
    : '⚪ Menggunakan penyimpanan lokal perangkat';
}

function bindEvents() {
  // Profile Switcher
  document.querySelectorAll('.profile-card').forEach((card) => {
    card.addEventListener('click', () => {
      sound.playPop();
      storage.setActiveProfile(card.dataset.profile);
      refreshUI();
      const p = storage.getActiveProfile();
      sound.speak(`Halo ${p.name}! Ayo belajar bersama!`);
    });
  });

  // Subject Cards
  document.querySelectorAll('.subject-card').forEach((card) => {
    card.addEventListener('click', () => {
      sound.playPop();
      startSubject(card.dataset.subject);
    });
  });

  // Navigation
  $('btn-home').addEventListener('click', () => {
    sound.playPop();
    refreshUI();
    showScreen('screen-home');
  });

  $('btn-sticker-album').addEventListener('click', () => {
    sound.playPop();
    renderStickersScreen();
  });

  $('btn-open-stickers').addEventListener('click', () => {
    sound.playPop();
    renderStickersScreen();
  });

  $('btn-mute').addEventListener('click', () => {
    storage.state.muted = !storage.state.muted;
    storage.saveLocal();
    refreshUI();
    if (!storage.state.muted) sound.playPop();
  });

  // Parent Modal
  $('btn-parent').addEventListener('click', () => {
    sound.playPop();
    openParentModal();
  });

  $('btn-close-modal').addEventListener('click', () => {
    $('parent-modal').classList.add('hidden');
  });

  $('btn-gate-submit').addEventListener('click', () => {
    const val = Number($('gate-input').value);
    if (val === gateAnswer) {
      sound.playSuccess();
      $('parent-gate').classList.add('hidden');
      $('parent-settings-body').classList.remove('hidden');
      populateParentSettings();
    } else {
      sound.playWrong();
      $('gate-input').value = '';
      $('gate-input').placeholder = 'Salah, coba lagi...';
    }
  });

  $('btn-save-names').addEventListener('click', () => {
    storage.updateProfileName('adik', $('input-name-adik').value);
    storage.updateProfileName('kakak', $('input-name-kakak').value);
    sound.playSuccess();
    refreshUI();
  });

  $('btn-sb-test').addEventListener('click', async () => {
    storage.saveSupabaseConfig($('input-sb-url').value, $('input-sb-key').value);
    $('sb-status').textContent = '⏳ Menguji koneksi...';
    const res = await storage.testSupabaseConnection();
    $('sb-status').textContent = res.ok ? `🟢 ${res.message}` : `🔴 ${res.message}`;
  });

  $('btn-sb-sync').addEventListener('click', async () => {
    storage.saveSupabaseConfig($('input-sb-url').value, $('input-sb-key').value);
    $('sb-status').textContent = '⏳ Menyinkronkan data...';
    const res = await storage.syncAllToSupabase();
    $('sb-status').textContent = res.ok ? `🟢 ${res.message}` : `🔴 ${res.message}`;
  });

  $('btn-reset-profile').addEventListener('click', () => {
    const profile = storage.getActiveProfile();
    storage.resetProgress(profile.id);
    refreshUI();
    populateParentSettings();
    sound.playPop();
  });
}

refreshUI();
bindEvents();
