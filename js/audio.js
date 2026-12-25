// Web Audio API Sound Effects + Indonesian Speech Synthesis
class SoundEngine {
  constructor() {
    this.ctx = null;
    this.muted = false;
    this.voiceEnabled = true;
    this.idVoice = null;
    this._initVoices();
  }

  _initVoices() {
    if (!('speechSynthesis' in window)) return;
    const loadVoices = () => {
      const voices = window.speechSynthesis.getVoices();
      this.idVoice =
        voices.find((v) => v.lang.toLowerCase().startsWith('id')) ||
        voices.find((v) => v.lang.toLowerCase().includes('ind')) ||
        null;
      this.enVoice =
        voices.find((v) => v.lang.toLowerCase().startsWith('en-us')) ||
        voices.find((v) => v.lang.toLowerCase().startsWith('en')) ||
        null;
    };
    loadVoices();
    window.speechSynthesis.onvoiceschanged = loadVoices;
  }

  _getCtx() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  setMuted(muted) {
    this.muted = Boolean(muted);
    if (this.muted && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
  }

  _tone(freq, duration, type = 'sine', delay = 0, volume = 0.18) {
    if (this.muted) return;
    const ctx = this._getCtx();
    if (!ctx) return;

    const now = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);

    gain.gain.setValueAtTime(0.001, now);
    gain.gain.exponentialRampToValueAtTime(volume, now + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.001, now + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  playPop() {
    this._tone(520, 0.08, 'sine', 0, 0.14);
    this._tone(760, 0.06, 'sine', 0.03, 0.1);
  }

  playStep() {
    this._tone(440, 0.07, 'triangle', 0, 0.12);
  }

  playSuccess() {
    const notes = [523.25, 659.25, 783.99, 1046.5];
    notes.forEach((n, i) => this._tone(n, 0.18, 'triangle', i * 0.07, 0.18));
  }

  playWrong() {
    if (this.muted) return;
    const ctx = this._getCtx();
    if (!ctx) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(280, now);
    osc.frequency.exponentialRampToValueAtTime(190, now + 0.22);
    gain.gain.setValueAtTime(0.15, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.24);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.25);
  }

  playStar() {
    this._tone(880, 0.15, 'sine', 0, 0.16);
    this._tone(1174.66, 0.22, 'sine', 0.08, 0.18);
  }

  playFanfare() {
    const melody = [
      [523.25, 0.12, 0],
      [659.25, 0.12, 0.12],
      [783.99, 0.12, 0.24],
      [1046.5, 0.32, 0.36],
      [783.99, 0.12, 0.54],
      [1046.5, 0.4, 0.68]
    ];
    melody.forEach(([f, d, t]) => this._tone(f, d, 'triangle', t, 0.2));
  }

  speak(text, { lang = 'id-ID', rate = 0.92, pitch = 1.12 } = {}) {
    if (this.muted || !this.voiceEnabled || !('speechSynthesis' in window)) return;
    try {
      window.speechSynthesis.cancel();
      const utter = new SpeechSynthesisUtterance(String(text));
      utter.lang = lang;
      if (lang.startsWith('en') && this.enVoice) utter.voice = this.enVoice;
      else if (lang.startsWith('id') && this.idVoice) utter.voice = this.idVoice;
      utter.rate = rate;
      utter.pitch = pitch;
      window.speechSynthesis.speak(utter);
    } catch {
      // Ignore speech errors on restricted browsers
    }
  }
}

export const sound = new SoundEngine();
