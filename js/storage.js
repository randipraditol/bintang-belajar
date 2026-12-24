// Offline-first localStorage + Optional Supabase REST Sync

const STORAGE_KEY = 'bintang_belajar_state_v1';
const SUPABASE_KEY = 'bintang_belajar_supabase_v1';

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

function defaultState() {
  return {
    activeProfileId: 'adik',
    muted: false,
    profiles: {
      adik: {
        id: 'adik',
        name: 'Adik',
        ageLabel: '2,5 Tahun',
        ageMode: 'toddler',
        avatar: '🐰',
        stars: 0,
        streak: 0,
        stickers: ['kelinci'],
        progress: {}
      },
      kakak: {
        id: 'kakak',
        name: 'Kakak',
        ageLabel: '5,5 Tahun',
        ageMode: 'preschool',
        avatar: '🦁',
        stars: 0,
        streak: 0,
        stickers: ['kelinci'],
        progress: {}
      }
    }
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
      return {
        ...base,
        ...parsed,
        profiles: {
          adik: { ...base.profiles.adik, ...(parsed.profiles?.adik || {}) },
          kakak: { ...base.profiles.kakak, ...(parsed.profiles?.kakak || {}) }
        }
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
    return this.state.profiles[this.state.activeProfileId] || this.state.profiles.adik;
  }

  setActiveProfile(profileId) {
    if (this.state.profiles[profileId]) {
      this.state.activeProfileId = profileId;
      this.saveLocal();
    }
  }

  updateProfileName(profileId, name) {
    if (this.state.profiles[profileId] && name.trim()) {
      this.state.profiles[profileId].name = name.trim().slice(0, 20);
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

      // Check sticker unlocks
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
    const base = defaultState().profiles[profileId];
    if (!base) return;
    const currentName = this.state.profiles[profileId].name;
    this.state.profiles[profileId] = { ...base, name: currentName };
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
      // Offline / silent fallback to localStorage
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
