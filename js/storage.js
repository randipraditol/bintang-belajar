// Offline-first localStorage + Optional Supabase REST Sync (6 Age Groups)

const STORAGE_KEY = 'bintang_belajar_state_v2';
const SUPABASE_KEY = 'bintang_belajar_supabase_v1';

export const AGE_GROUPS = [
  { id: 'age_1_2', name: '1-2 Tahun', shortLabel: '1–2 Thn', modeLabel: 'Mode Batita', avatar: '🐣', color: '#FB7185' },
  { id: 'age_3_4', name: '3-4 Tahun', shortLabel: '3–4 Thn', modeLabel: 'Mode Balita', avatar: '🐰', color: '#38BDF8' },
  { id: 'age_4_5', name: '4-5 Tahun', shortLabel: '4–5 Thn', modeLabel: 'Mode TK', avatar: '🦊', color: '#FBBF24' },
  { id: 'age_6_7', name: '6-7 Tahun', shortLabel: '6–7 Thn', modeLabel: 'Mode SD Awal', avatar: '🦁', color: '#34D399' },
  { id: 'age_8_9', name: '8-9 Tahun', shortLabel: '8–9 Thn', modeLabel: 'Mode SD', avatar: '🚀', color: '#FB923C' },
  { id: 'age_10_plus', name: '10+ Tahun', shortLabel: '10+ Thn', modeLabel: 'Mode Jagoan', avatar: '🧠', color: '#A78BFA' },
  { id: 'level_sd', name: 'SD', shortLabel: 'SD', modeLabel: 'Sekolah Dasar', avatar: '🎒', color: '#EF4444' },
  { id: 'level_smp', name: 'SMP', shortLabel: 'SMP', modeLabel: 'Menengah Pertama', avatar: '📘', color: '#3B82F6' },
  { id: 'level_sma', name: 'SMA', shortLabel: 'SMA', modeLabel: 'Menengah Atas', avatar: '🎓', color: '#8B5CF6' },
  { id: 'level_kuliah', name: 'Kuliah', shortLabel: 'Kuliah', modeLabel: 'Perguruan Tinggi', avatar: '🏛️', color: '#0D9488' },
  { id: 'level_olimpiade', name: 'Olimpiade', shortLabel: 'Olimpiade', modeLabel: 'OSN & Kompetisi', avatar: '🏅', color: '#D97706' },
  { id: 'level_cpns', name: 'Test CPNS', shortLabel: 'CPNS', modeLabel: 'CAT & Psikotes', avatar: '🇮🇩', color: '#DC2626' },
  { id: 'level_toefl_ibt', name: 'TOEFL iBT', shortLabel: 'TOEFL iBT', modeLabel: 'Internet-Based Test', avatar: '🎧', color: '#0284C7' },
  { id: 'level_toefl_itp', name: 'TOEFL ITP', shortLabel: 'TOEFL ITP', modeLabel: 'Institutional Test', avatar: '📝', color: '#2563EB' },
  { id: 'level_toefl_pbt', name: 'TOEFL PBT', shortLabel: 'TOEFL PBT', modeLabel: 'Paper-Based Test', avatar: '📄', color: '#4F46E5' },
  { id: 'level_toefl_pred', name: 'TOEFL Prediction', shortLabel: 'TOEFL Pred', modeLabel: 'Simulasi & Prediksi', avatar: '🎯', color: '#7C3AED' }
];

export const STICKER_CATALOG = [
  { id: 'kelinci', emoji: '🐰', name: 'Kiko Kelinci', cost: 5 },
  { id: 'bintang', emoji: '🌟', name: 'Bintang Emas', cost: 10 },
  { id: 'roket', emoji: '🚀', name: 'Roket Angkasa', cost: 15 },
  { id: 'dino', emoji: '🦕', name: 'Dino Ramah', cost: 20 },
  { id: 'unicorn', emoji: '🦄', name: 'Kuda Poni', cost: 25 },
  { id: 'pelangi', emoji: '🌈', name: 'Pelangi Ceria', cost: 30 },
  { id: 'mahkota', emoji: '👑', name: 'Mahkota Pintar', cost: 40 },
  { id: 'trophy', emoji: '🏆', name: 'Piala Juara', cost: 50 },
  { id: 'robot', emoji: '🤖', name: 'Robot Koding', cost: 60 },
  { id: 'naga', emoji: '🐉', name: 'Naga Kecil', cost: 75 },
  { id: 'astronot', emoji: '👩‍🚀', name: 'Astronot Hebat', cost: 90 },
  { id: 'kastil', emoji: '🏰', name: 'Istana Impian', cost: 120 }
];

function createProfileDefaults(group) {
  return {
    id: group.id,
    name: group.name,
    ageLabel: group.shortLabel,
    modeLabel: group.modeLabel,
    ageMode: group.id,
    avatar: group.avatar,
    stars: 0,
    streak: 0,
    stickers: ['kelinci'],
    progress: {}
  };
}

function defaultState() {
  const profiles = {};
  AGE_GROUPS.forEach((g) => {
    profiles[g.id] = createProfileDefaults(g);
  });
  return {
    activeProfileId: 'age_3_4',
    userName: '',
    muted: false,
    profiles
  };
}

class StorageManager {
  constructor() {
    this.state = this.loadLocal();
    this.supabaseConfig = this.loadSupabaseConfig();
  }

  loadLocal() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return defaultState();
      const parsed = JSON.parse(raw);
      const base = defaultState();
      const mergedProfiles = {};
      AGE_GROUPS.forEach((g) => {
        mergedProfiles[g.id] = {
          ...base.profiles[g.id],
          ...(parsed.profiles?.[g.id] || {})
        };
      });
      return {
        ...base,
        ...parsed,
        activeProfileId: mergedProfiles[parsed.activeProfileId] ? parsed.activeProfileId : base.activeProfileId,
        profiles: mergedProfiles
      };
    } catch {
      return defaultState();
    }
  }

  saveLocal() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(this.state));
    } catch {
      // Ignore quota errors
    }
  }

  loadSupabaseConfig() {
    try {
      const raw = localStorage.getItem(SUPABASE_KEY);
      return raw ? JSON.parse(raw) : { url: '', anonKey: '' };
    } catch {
      return { url: '', anonKey: '' };
    }
  }

  saveSupabaseConfig(url, anonKey) {
    this.supabaseConfig = {
      url: (url || '').trim().replace(/\/+$/, ''),
      anonKey: (anonKey || '').trim()
    };
    localStorage.setItem(SUPABASE_KEY, JSON.stringify(this.supabaseConfig));
  }

  isSupabaseConfigured() {
    return Boolean(this.supabaseConfig.url && this.supabaseConfig.anonKey);
  }

  getActiveProfile() {
    return this.state.profiles[this.state.activeProfileId] || this.state.profiles.age_3_4;
  }

  setActiveProfile(profileId) {
    if (this.state.profiles[profileId]) {
      this.state.activeProfileId = profileId;
      this.saveLocal();
    }
  }

  setUserName(name) {
    this.state.userName = (name || '').trim().slice(0, 24);
    this.saveLocal();
  }

  updateProfileName(profileId, name) {
    if (this.state.profiles[profileId] && name.trim()) {
      this.state.profiles[profileId].name = name.trim().slice(0, 24);
      this.saveLocal();
      this.syncProfileToSupabase(this.state.profiles[profileId]);
    }
  }

  recordAnswer(subject, isCorrect, starsEarned = 1) {
    const profile = this.getActiveProfile();
    if (!profile.progress[subject]) {
      profile.progress[subject] = {
        questionsAnswered: 0,
        correctAnswers: 0,
        bestStreak: 0
      };
    }
    const subj = profile.progress[subject];
    subj.questionsAnswered += 1;

    let newlyUnlocked = [];
    if (isCorrect) {
      subj.correctAnswers += 1;
      profile.streak += 1;
      if (profile.streak > subj.bestStreak) {
        subj.bestStreak = profile.streak;
      }
      profile.stars += starsEarned;

      STICKER_CATALOG.forEach((st) => {
        if (profile.stars >= st.cost && !profile.stickers.includes(st.id)) {
          profile.stickers.push(st.id);
          newlyUnlocked.push(st);
        }
      });
    } else {
      profile.streak = 0;
    }

    this.saveLocal();
    this.syncProfileToSupabase(profile);
    this.syncProgressToSupabase(profile.id, subject, subj);

    return { profile, newlyUnlocked };
  }

  resetProgress(profileId) {
    const group = AGE_GROUPS.find((g) => g.id === profileId);
    if (!group) return;
    const currentName = this.state.profiles[profileId].name;
    this.state.profiles[profileId] = { ...createProfileDefaults(group), name: currentName };
    this.saveLocal();
  }

  async _supabaseFetch(path, options = {}) {
    if (!this.isSupabaseConfigured()) return null;
    const { url, anonKey } = this.supabaseConfig;
    const res = await fetch(`${url}/rest/v1/${path}`, {
      ...options,
      headers: {
        apikey: anonKey,
        Authorization: `Bearer ${anonKey}`,
        'Content-Type': 'application/json',
        Prefer: 'resolution=merge-duplicates,return=representation',
        ...(options.headers || {})
      }
    });
    if (!res.ok) {
      const msg = await res.text();
      throw new Error(`Supabase ${res.status}: ${msg}`);
    }
    const text = await res.text();
    return text ? JSON.parse(text) : null;
  }

  async testSupabaseConnection() {
    if (!this.isSupabaseConfigured()) {
      return { ok: false, message: 'URL dan Anon Key belum diisi.' };
    }
    try {
      await this._supabaseFetch('kid_profiles?select=id&limit=1', { method: 'GET' });
      return { ok: true, message: 'Terhubung ke Supabase!' };
    } catch (err) {
      return { ok: false, message: err.message };
    }
  }

  async syncProfileToSupabase(profile) {
    if (!this.isSupabaseConfigured()) return;
    try {
      await this._supabaseFetch('kid_profiles', {
        method: 'POST',
        body: JSON.stringify({
          id: profile.id,
          name: profile.name,
          age_mode: profile.ageMode,
          avatar: profile.avatar,
          stars: profile.stars,
          streak: profile.streak,
          stickers: profile.stickers,
          updated_at: new Date().toISOString()
        })
      });
    } catch {
      // Silent fallback
    }
  }

  async syncProgressToSupabase(profileId, subject, subjData) {
    if (!this.isSupabaseConfigured()) return;
    try {
      await this._supabaseFetch('learning_progress?on_conflict=profile_id,subject', {
        method: 'POST',
        body: JSON.stringify({
          profile_id: profileId,
          subject,
          questions_answered: subjData.questionsAnswered,
          correct_answers: subjData.correctAnswers,
          best_streak: subjData.bestStreak,
          last_played_at: new Date().toISOString()
        })
      });
    } catch {
      // Silent fallback
    }
  }

  async syncAllToSupabase() {
    if (!this.isSupabaseConfigured()) return { ok: false, message: 'Belum dikonfigurasi' };
    try {
      for (const profile of Object.values(this.state.profiles)) {
        await this.syncProfileToSupabase(profile);
        for (const [subject, subjData] of Object.entries(profile.progress)) {
          await this.syncProgressToSupabase(profile.id, subject, subjData);
        }
      }
      return { ok: true, message: 'Semua progres berhasil disinkronkan!' };
    } catch (err) {
      return { ok: false, message: err.message };
    }
  }
}

export const storage = new StorageManager();
