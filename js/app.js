import { sound } from './audio.js';
import { storage, AGE_GROUPS, STICKER_CATALOG } from './storage.js';
import { renderQuizGame } from './games/quiz.js';
import { renderWritingGame } from './games/writing.js';
import { renderCodingGame } from './games/coding.js';
import { renderTesKoranGame } from './games/tes_koran.js';

const MENUS_KIDS_EARLY = [
  { id: 'huruf', icon: '🔤', name: 'Mengenal Huruf', desc: 'A sampai Z & Suara' },
  { id: 'angka', icon: '🔢', name: 'Mengenal Angka', desc: 'Hitung & Urutan' },
  { id: 'menulis', icon: '✏️', name: 'Belajar Menulis', desc: 'Tebalkan & Gambar' },
  { id: 'membaca', icon: '📖', name: 'Belajar Membaca', desc: 'Kata & Suku Kata' },
  { id: 'berhitung', icon: '🧮', name: 'Berhitung Seru', desc: 'Tambah & Kurang' },
  { id: 'coding', icon: '🤖', name: 'Coding Anak', desc: 'Logika & Labirin' }
];

const MENUS_KIDS_OLDER = [
  { id: 'huruf', icon: '✍️', name: 'Bahasa & Ejaan', desc: 'Huruf, Vokal & KBBI' },
  { id: 'angka', icon: '🔢', name: 'Bilangan & Pola', desc: 'Deret & Teori Angka' },
  { id: 'menulis', icon: '✏️', name: 'Menulis Kata', desc: 'Latihan Kata & Istilah' },
  { id: 'membaca', icon: '📖', name: 'Membaca & Cerita', desc: 'Suku Kata & Bacaan' },
  { id: 'berhitung', icon: '🧮', name: 'Matematika Dasar', desc: 'Hitung & Aljabar Awal' },
  { id: 'coding', icon: '💻', name: 'Coding & Logika', desc: 'Loop, Biner & Labirin' }
];

const MENUS_BY_LEVEL = {
  level_sd: [
    { id: 'sd_matematika', icon: '🧮', name: 'Matematika SD', desc: 'KPK, FPB & Desimal' },
    { id: 'sd_ipa', icon: '🔬', name: 'IPA (Sains)', desc: 'Alam, Hewan & Tata Surya' },
    { id: 'sd_ips', icon: '🌍', name: 'IPS & PPKn', desc: 'Budaya, Sejarah & Pancasila' },
    { id: 'sd_bindo', icon: '📖', name: 'Bahasa Indonesia', desc: 'Pantun, Ejaan & Sinonim' },
    { id: 'sd_bing', icon: '🇬🇧', name: 'Bahasa Inggris', desc: 'Vocabulary & Grammar' },
    { id: 'coding', icon: '🤖', name: 'Coding & Logika', desc: 'Logika & Labirin 6×6' }
  ],
  level_smp: [
    { id: 'smp_matematika', icon: '📐', name: 'Matematika SMP', desc: 'Pythagoras, Fungsi & Peluang' },
    { id: 'smp_ipa', icon: '🧪', name: 'IPA Terpadu', desc: 'Fisika, Gaya & Biologi Sel' },
    { id: 'smp_ips', icon: '🌏', name: 'IPS & Sejarah', desc: 'ASEAN, Sejarah & Geografi' },
    { id: 'smp_bindo', icon: '📚', name: 'Bahasa Indonesia', desc: 'Majas, Teks & Kalimat' },
    { id: 'smp_bing', icon: '🇬🇧', name: 'Bahasa Inggris', desc: 'Tenses & Vocabulary' },
    { id: 'coding', icon: '💻', name: 'Informatika & Coding', desc: 'Boolean, Logika & Labirin' }
  ],
  level_sma: [
    { id: 'sma_matematika', icon: '📈', name: 'Matematika SMA', desc: 'Trigonometri, Log & Kuadrat' },
    { id: 'sma_fisika', icon: '⚡', name: 'Fisika', desc: 'Listrik, Energi & Gelombang' },
    { id: 'sma_kimia', icon: '⚗️', name: 'Kimia', desc: 'Unsur, Ikatan & Asam-Basa' },
    { id: 'sma_biologi', icon: '🧬', name: 'Biologi', desc: 'Genetika, Mitosis & Ekologi' },
    { id: 'sma_bing', icon: '🇬🇧', name: 'Bahasa Inggris', desc: 'Passive, Conditional & TPS' },
    { id: 'coding', icon: '💻', name: 'Informatika', desc: 'Stack, Algoritma & Labirin' }
  ],
  level_kuliah: [
    { id: 'kuliah_kalkulus', icon: '∫', name: 'Kalkulus & Aljabar', desc: 'Turunan & Matriks' },
    { id: 'kuliah_statistika', icon: '📊', name: 'Statistika', desc: 'Mean, Data & Probabilitas' },
    { id: 'kuliah_algo', icon: '💻', name: 'Algoritma & Data', desc: 'Big-O, Tree & Sorting' },
    { id: 'kuliah_db', icon: '🗄️', name: 'Basis Data & Jaringan', desc: 'SQL, HTTP & OSI Layer' },
    { id: 'kuliah_bing', icon: '🌐', name: 'English Akademik', desc: 'TOEFL & Academic Vocab' },
    { id: 'kuliah_ilmiah', icon: '📝', name: 'Metodologi Ilmiah', desc: 'Abstrak, Parafrasa & Riset' }
  ],
  level_olimpiade: [
    { id: 'osn_matematika', icon: '🧮', name: 'OSN Matematika', desc: 'Teori Bilangan & Kombinatorika' },
    { id: 'osn_fisika', icon: '⚡', name: 'OSN Fisika', desc: 'Mekanika & Termodinamika' },
    { id: 'osn_kimia', icon: '⚗️', name: 'OSN Kimia', desc: 'Redoks, Hibridisasi & Asam' },
    { id: 'osn_biologi', icon: '🧬', name: 'OSN Biologi', desc: 'Biokimia & Genetika Populasi' },
    { id: 'osn_komputer', icon: '💻', name: 'OSN Informatika', desc: 'Dijkstra, Graf & Kombinatorik' },
    { id: 'osn_astro', icon: '🔭', name: 'Astronomi & Kebumian', desc: 'Kepler, Atmosfer & Tata Surya' }
  ],
  level_cpns: [
    { id: 'cpns_twk', icon: '📜', name: 'SKD - TWK', desc: 'Pancasila, UUD & NKRI' },
    { id: 'cpns_tiu', icon: '🧩', name: 'SKD - TIU', desc: 'Verbal, Numerik & Silogisme' },
    { id: 'cpns_tkp', icon: '🤝', name: 'SKD - TKP', desc: 'Pelayanan & Profesionalisme' },
    { id: 'cpns_skb', icon: '📋', name: 'SKB', desc: 'Manajemen ASN & BerAKHLAK' },
    { id: 'cpns_koran', icon: '📰', name: 'Tes Koran', desc: 'Pauli / Kraepelin (60s)' },
    { id: 'cpns_figural', icon: '🧠', name: 'Psikotes & Figural', desc: 'Rotasi, Pola & Analitis' }
  ],
  level_toefl_ibt: [
    { id: 'toefl_ibt_reading', icon: '📖', name: 'iBT Reading', desc: 'Academic Passages & Vocab' },
    { id: 'toefl_ibt_listening', icon: '🎧', name: 'iBT Listening', desc: 'Lectures & Campus Audio' },
    { id: 'toefl_ibt_speaking', icon: '🗣️', name: 'iBT Speaking Prep', desc: 'Independent & Integrated' },
    { id: 'toefl_ibt_writing', icon: '✍️', name: 'iBT Writing Prep', desc: 'Discussion & Transitions' },
    { id: 'toefl_ibt_vocab', icon: '📚', name: 'Academic Vocab', desc: 'High-Frequency iBT Words' },
    { id: 'toefl_ibt_grammar', icon: '🧩', name: 'Complex Grammar', desc: 'Inversion & Subjunctive' }
  ],
  level_toefl_itp: [
    { id: 'toefl_itp_listening', icon: '🎧', name: 'Sec 1: Listening', desc: 'Short Dialogues & Idioms' },
    { id: 'toefl_itp_structure', icon: '🧩', name: 'Sec 2: Structure', desc: 'Sentence Completion' },
    { id: 'toefl_itp_written', icon: '🔍', name: 'Written Expression', desc: 'Find the Error (A/B/C/D)' },
    { id: 'toefl_itp_reading', icon: '📖', name: 'Sec 3: Reading', desc: 'Main Idea & Inference' },
    { id: 'toefl_itp_vocab', icon: '📚', name: 'ITP Vocabulary', desc: 'Synonyms & Context' },
    { id: 'toefl_itp_idioms', icon: '💬', name: 'Common Idioms', desc: 'Part A Expressions' }
  ],
  level_toefl_pbt: [
    { id: 'toefl_pbt_listening', icon: '🎧', name: 'Listening Comp.', desc: 'Dialogues & Talks Audio' },
    { id: 'toefl_pbt_structure', icon: '🧩', name: 'Structure', desc: 'Sentence Patterns' },
    { id: 'toefl_pbt_written', icon: '🔍', name: 'Written Expression', desc: 'Error Identification' },
    { id: 'toefl_pbt_reading', icon: '📖', name: 'Reading Comp.', desc: 'Academic Passages' },
    { id: 'toefl_pbt_twe', icon: '✍️', name: 'TWE Essay Skills', desc: 'Thesis & Coherence' },
    { id: 'toefl_pbt_grammar', icon: '📚', name: 'Grammar Drill', desc: 'Conditionals & Passive' }
  ],
  level_toefl_pred: [
    { id: 'toefl_pred_full', icon: '🎯', name: 'Simulasi Campuran', desc: 'Mix Listening, Struct & Read' },
    { id: 'toefl_pred_listening', icon: '🎧', name: 'Listening Pred.', desc: 'Short Dialogues Audio' },
    { id: 'toefl_pred_structure', icon: '🧩', name: 'Structure Pred.', desc: 'High-Frequency Patterns' },
    { id: 'toefl_pred_written', icon: '🔍', name: 'Error Analysis', desc: 'Spot the Error!' },
    { id: 'toefl_pred_reading', icon: '📖', name: 'Reading Pred.', desc: 'Main Idea & Vocab' },
    { id: 'toefl_pred_score', icon: '📊', name: 'Tips Skor 550+', desc: 'Strategi & Jebakan Umum' }
  ]
};

function getMenusForAgeMode(ageMode) {
  if (MENUS_BY_LEVEL[ageMode]) return MENUS_BY_LEVEL[ageMode];
  if (ageMode === 'age_6_7' || ageMode === 'age_8_9' || ageMode === 'age_10_plus') {
    return MENUS_KIDS_OLDER;
  }
  return MENUS_KIDS_EARLY;
}

function getSubjectLabel(subjectId, ageMode) {
  const menus = getMenusForAgeMode(ageMode);
  const found = menus.find((m) => m.id === subjectId);
  return found ? `${found.icon} ${found.name}` : subjectId;
}

let currentSubject = null;
let gateAnswer = 0;
let welcomeSpoken = false;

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

function renderLevelDropdown() {
  const select = $('level-select');
  const active = storage.getActiveProfile();
  const kidsGroups = AGE_GROUPS.filter((g) => g.id.startsWith('age_'));
  const schoolGroups = AGE_GROUPS.filter((g) => g.id.startsWith('level_') && !g.id.startsWith('level_toefl'));
  const toeflGroups = AGE_GROUPS.filter((g) => g.id.startsWith('level_toefl'));

  const renderOpt = (g) => {
    const p = storage.state.profiles[g.id];
    const selected = active.id === g.id ? 'selected' : '';
    return `<option value="${g.id}" ${selected}>${g.avatar} ${p.name} — ${g.modeLabel}</option>`;
  };

  select.innerHTML = `
    <optgroup label="👶 Kelompok Umur Anak">
      ${kidsGroups.map(renderOpt).join('')}
    </optgroup>
    <optgroup label="🎓 Sekolah, Kuliah, Olimpiade & CPNS">
      ${schoolGroups.map(renderOpt).join('')}
    </optgroup>
    <optgroup label="🌍 TOEFL (iBT, ITP, PBT & Prediction)">
      ${toeflGroups.map(renderOpt).join('')}
    </optgroup>
  `;
}

function renderSubjectsGrid() {
  const profile = storage.getActiveProfile();
  const menus = getMenusForAgeMode(profile.ageMode);

  const grid = $('subjects-grid');
  grid.innerHTML = menus
    .map(
      (m, idx) => `
      <button class="btn-3d subject-card card-color-${idx % 6}" data-subject="${m.id}">
        <span class="subj-icon">${m.icon}</span>
        <span class="subj-name">${m.name}</span>
        <span class="subj-desc">${m.desc}</span>
      </button>
    `
    )
    .join('');

  grid.querySelectorAll('.subject-card').forEach((card) => {
    card.addEventListener('click', () => {
      sound.playPop();
      startSubject(card.dataset.subject);
    });
  });
}

function refreshUI() {
  renderLevelDropdown();
  renderSubjectsGrid();

  const profile = storage.getActiveProfile();
  const userName = storage.state.userName;
  $('star-count').textContent = profile.stars;
  $('game-streak-badge').textContent = `🔥 ${profile.streak}`;
  $('sticker-badge').textContent = `${profile.stickers.length}/${STICKER_CATALOG.length}`;

  $('hero-mascot').textContent = profile.avatar;
  if (userName) {
    $('hero-greeting').textContent = `Selamat Datang, ${userName}!`;
  } else {
    $('hero-greeting').textContent =
      profile.ageMode === 'level_cpns' ? 'Simulasi Test CPNS & CAT' : `Selamat Datang!`;
  }

  $('hero-sub').textContent =
    profile.ageMode === 'level_cpns'
      ? 'Kategori CPNS • Pilih SKD (TWK, TIU, TKP), SKB, Tes Koran, atau Psikotes!'
      : `${profile.name} (${profile.modeLabel}) • Pilih mata pelajaran di bawah!`;

  $('btn-mute').textContent = storage.state.muted ? '🔇' : '🔊';
  sound.setMuted(storage.state.muted);
}

function speakWelcome() {
  if (welcomeSpoken) return;
  const userName = storage.state.userName;
  if (userName) {
    welcomeSpoken = true;
    sound.speak(`Selamat datang, ${userName}! Ayo belajar bersama!`);
  }
}

function openNameModal() {
  $('input-user-name').value = storage.state.userName || '';
  $('name-modal').classList.remove('hidden');
  setTimeout(() => $('input-user-name').focus(), 100);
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
  $('game-subject-badge').textContent = `${getSubjectLabel(subject, profile.ageMode)} • ${profile.ageLabel}`;
  showScreen('screen-game');

  const stage = $('game-stage');
  stage.innerHTML = '';

  if (subject === 'cpns_koran') {
    renderTesKoranGame({ container: stage, onAnswer: handleGameAnswer });
  } else if (subject === 'menulis') {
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
  $('parent-names-list').innerHTML = AGE_GROUPS.map((g) => {
    const p = storage.state.profiles[g.id];
    return `
      <div class="input-row">
        <label>${g.avatar} ${g.shortLabel}</label>
        <input type="text" class="input-field parent-name-input" data-profile="${g.id}" value="${p.name}" maxlength="24" />
      </div>
    `;
  }).join('');

  $('stats-profile-name').textContent = profile.name;

  const menus = getMenusForAgeMode(profile.ageMode);
  const statsList = $('stats-list');
  statsList.innerHTML = menus
    .map((m) => {
      const s = profile.progress[m.id] || { questionsAnswered: 0, correctAnswers: 0 };
      const acc = s.questionsAnswered > 0 ? Math.round((s.correctAnswers / s.questionsAnswered) * 100) : 0;
      return `
        <div class="stat-row">
          <span>${m.icon} ${m.name}</span>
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
  $('level-select').addEventListener('change', (e) => {
    sound.playPop();
    storage.setActiveProfile(e.target.value);
    refreshUI();
    const p = storage.getActiveProfile();
    sound.speak(`Kategori ${p.name} dipilih!`);
  });

  $('btn-edit-name').addEventListener('click', () => {
    sound.playPop();
    openNameModal();
  });

  $('btn-close-name-modal').addEventListener('click', () => {
    $('name-modal').classList.add('hidden');
  });

  $('btn-save-user-name').addEventListener('click', () => {
    const val = $('input-user-name').value.trim();
    if (!val) {
      sound.playWrong();
      $('input-user-name').placeholder = 'Ketik namamu dulu ya...';
      return;
    }
    storage.setUserName(val);
    $('name-modal').classList.add('hidden');
    sound.playSuccess();
    refreshUI();
    welcomeSpoken = true;
    sound.speak(`Selamat datang, ${val}! Ayo belajar bersama!`);
  });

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
    document.querySelectorAll('.parent-name-input').forEach((input) => {
      storage.updateProfileName(input.dataset.profile, input.value);
    });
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

  document.addEventListener('pointerdown', () => speakWelcome(), { once: true });
}

refreshUI();
bindEvents();

if (!storage.state.userName) {
  openNameModal();
} else {
  setTimeout(speakWelcome, 350);
}
