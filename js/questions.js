// Massive Question Bank + Procedural Generators for 12 Levels:
// age_1_2 .. age_10_plus, level_sd .. level_cpns
import { generateAdvancedQuestion } from './questions_advanced.js';

export const ALPHABET_DATA = [
  { letter: 'A', lower: 'a', word: 'Apel', emoji: '🍎', isVowel: true },
  { letter: 'B', lower: 'b', word: 'Bola', emoji: '⚽', isVowel: false },
  { letter: 'C', lower: 'c', word: 'Ceri', emoji: '🍒', isVowel: false },
  { letter: 'D', lower: 'd', word: 'Domba', emoji: '🐑', isVowel: false },
  { letter: 'E', lower: 'e', word: 'Elang', emoji: '🦅', isVowel: true },
  { letter: 'F', lower: 'f', word: 'Flamingo', emoji: '🦩', isVowel: false },
  { letter: 'G', lower: 'g', word: 'Gajah', emoji: '🐘', isVowel: false },
  { letter: 'H', lower: 'h', word: 'Harimau', emoji: '🐯', isVowel: false },
  { letter: 'I', lower: 'i', word: 'Ikan', emoji: '🐟', isVowel: true },
  { letter: 'J', lower: 'j', word: 'Jerapah', emoji: '🦒', isVowel: false },
  { letter: 'K', lower: 'k', word: 'Kucing', emoji: '🐱', isVowel: false },
  { letter: 'L', lower: 'l', word: 'Lumba', emoji: '🐬', isVowel: false },
  { letter: 'M', lower: 'm', word: 'Monyet', emoji: '🐒', isVowel: false },
  { letter: 'N', lower: 'n', word: 'Nanas', emoji: '🍍', isVowel: false },
  { letter: 'O', lower: 'o', word: 'Orangutan', emoji: '🦧', isVowel: true },
  { letter: 'P', lower: 'p', word: 'Pisang', emoji: '🍌', isVowel: false },
  { letter: 'Q', lower: 'q', word: 'Quran', emoji: '📖', isVowel: false },
  { letter: 'R', lower: 'r', word: 'Roket', emoji: '🚀', isVowel: false },
  { letter: 'S', lower: 's', word: 'Sapi', emoji: '🐄', isVowel: false },
  { letter: 'T', lower: 't', word: 'Topi', emoji: '🎩', isVowel: false },
  { letter: 'U', lower: 'u', word: 'Ular', emoji: '🐍', isVowel: true },
  { letter: 'V', lower: 'v', word: 'Vas', emoji: '🏺', isVowel: false },
  { letter: 'W', lower: 'w', word: 'Wortel', emoji: '🥕', isVowel: false },
  { letter: 'X', lower: 'x', word: 'Xilofon', emoji: '🎶', isVowel: false },
  { letter: 'Y', lower: 'y', word: 'Yoyo', emoji: '🪀', isVowel: false },
  { letter: 'Z', lower: 'z', word: 'Zebra', emoji: '🦓', isVowel: false }
];

export const WORDS_BANK = [
  { word: 'BOLA', syllables: ['BO', 'LA'], emoji: '⚽', category: 'mainan' },
  { word: 'BUKU', syllables: ['BU', 'KU'], emoji: '📚', category: 'benda' },
  { word: 'BAJU', syllables: ['BA', 'JU'], emoji: '👕', category: 'benda' },
  { word: 'TOPI', syllables: ['TO', 'PI'], emoji: '🧢', category: 'benda' },
  { word: 'MEJA', syllables: ['ME', 'JA'], emoji: '🪑', category: 'benda' },
  { word: 'RODA', syllables: ['RO', 'DA'], emoji: '🛞', category: 'benda' },
  { word: 'LAMPU', syllables: ['LAM', 'PU'], emoji: '💡', category: 'benda' },
  { word: 'PINTU', syllables: ['PIN', 'TU'], emoji: '🚪', category: 'benda' },
  { word: 'KUNCI', syllables: ['KUN', 'CI'], emoji: '🔑', category: 'benda' },
  { word: 'JAM', syllables: ['JAM'], emoji: '⏰', category: 'benda' },
  { word: 'KUDA', syllables: ['KU', 'DA'], emoji: '🐴', category: 'hewan' },
  { word: 'SAPI', syllables: ['SA', 'PI'], emoji: '🐄', category: 'hewan' },
  { word: 'IKAN', syllables: ['I', 'KAN'], emoji: '🐟', category: 'hewan' },
  { word: 'AYAM', syllables: ['A', 'YAM'], emoji: '🐔', category: 'hewan' },
  { word: 'BEBEK', syllables: ['BE', 'BEK'], emoji: '🦆', category: 'hewan' },
  { word: 'KUCING', syllables: ['KU', 'CING'], emoji: '🐱', category: 'hewan' },
  { word: 'GAJAH', syllables: ['GA', 'JAH'], emoji: '🐘', category: 'hewan' },
  { word: 'SINGA', syllables: ['SI', 'NGA'], emoji: '🦁', category: 'hewan' },
  { word: 'PANDA', syllables: ['PAN', 'DA'], emoji: '🐼', category: 'hewan' },
  { word: 'KATAK', syllables: ['KA', 'TAK'], emoji: '🐸', category: 'hewan' },
  { word: 'PENYU', syllables: ['PE', 'NYU'], emoji: '🐢', category: 'hewan' },
  { word: 'LEBAH', syllables: ['LE', 'BAH'], emoji: '🐝', category: 'hewan' },
  { word: 'KELINCI', syllables: ['KE', 'LIN', 'CI'], emoji: '🐰', category: 'hewan' },
  { word: 'JERAPAH', syllables: ['JE', 'RA', 'PAH'], emoji: '🦒', category: 'hewan' },
  { word: 'HARIMAU', syllables: ['HA', 'RI', 'MAU'], emoji: '🐯', category: 'hewan' },
  { word: 'APEL', syllables: ['A', 'PEL'], emoji: '🍎', category: 'buah' },
  { word: 'JERUK', syllables: ['JE', 'RUK'], emoji: '🍊', category: 'buah' },
  { word: 'PISANG', syllables: ['PI', 'SANG'], emoji: '🍌', category: 'buah' },
  { word: 'MANGGA', syllables: ['MANG', 'GA'], emoji: '🥭', category: 'buah' },
  { word: 'NANAS', syllables: ['NA', 'NAS'], emoji: '🍍', category: 'buah' },
  { word: 'ANGGUR', syllables: ['ANG', 'GUR'], emoji: '🍇', category: 'buah' },
  { word: 'MELON', syllables: ['ME', 'LON'], emoji: '🍈', category: 'buah' },
  { word: 'SEMANGKA', syllables: ['SE', 'MANG', 'KA'], emoji: '🍉', category: 'buah' },
  { word: 'STROBERI', syllables: ['STRO', 'BE', 'RI'], emoji: '🍓', category: 'buah' },
  { word: 'ROTI', syllables: ['RO', 'TI'], emoji: '🍞', category: 'makanan' },
  { word: 'SUSU', syllables: ['SU', 'SU'], emoji: '🥛', category: 'makanan' },
  { word: 'NASI', syllables: ['NA', 'SI'], emoji: '🍚', category: 'makanan' },
  { word: 'KEJU', syllables: ['KE', 'JU'], emoji: '🧀', category: 'makanan' },
  { word: 'KUE', syllables: ['KU', 'E'], emoji: '🍰', category: 'makanan' },
  { word: 'TELUR', syllables: ['TE', 'LUR'], emoji: '🥚', category: 'makanan' },
  { word: 'MATA', syllables: ['MA', 'TA'], emoji: '👀', category: 'tubuh' },
  { word: 'GIGI', syllables: ['GI', 'GI'], emoji: '🦷', category: 'tubuh' },
  { word: 'KAKI', syllables: ['KA', 'KI'], emoji: '🦶', category: 'tubuh' },
  { word: 'TANGAN', syllables: ['TA', 'NGAN'], emoji: '✋', category: 'tubuh' },
  { word: 'MOBIL', syllables: ['MO', 'BIL'], emoji: '🚗', category: 'kendaraan' },
  { word: 'KAPAL', syllables: ['KA', 'PAL'], emoji: '🚢', category: 'kendaraan' },
  { word: 'KERETA', syllables: ['KE', 'RE', 'TA'], emoji: '🚂', category: 'kendaraan' },
  { word: 'SEPEDA', syllables: ['SE', 'PE', 'DA'], emoji: '🚲', category: 'kendaraan' },
  { word: 'PESAWAT', syllables: ['PE', 'SA', 'WAT'], emoji: '✈️', category: 'kendaraan' },
  { word: 'ROKET', syllables: ['RO', 'KET'], emoji: '🚀', category: 'kendaraan' },
  { word: 'RUMAH', syllables: ['RU', 'MAH'], emoji: '🏠', category: 'alam' },
  { word: 'POHON', syllables: ['PO', 'HON'], emoji: '🌳', category: 'alam' },
  { word: 'BUNGA', syllables: ['BUN', 'GA'], emoji: '🌸', category: 'alam' },
  { word: 'BULAN', syllables: ['BU', 'LAN'], emoji: '🌙', category: 'alam' },
  { word: 'BINTANG', syllables: ['BIN', 'TANG'], emoji: '⭐', category: 'alam' },
  { word: 'MATAHARI', syllables: ['MA', 'TA', 'HA', 'RI'], emoji: '☀️', category: 'alam' },
  { word: 'PELANGI', syllables: ['PE', 'LA', 'NGI'], emoji: '🌈', category: 'alam' },
  { word: 'GUNUNG', syllables: ['GU', 'NUNG'], emoji: '⛰️', category: 'alam' },
  { word: 'SEKOLAH', syllables: ['SE', 'KO', 'LAH'], emoji: '🏫', category: 'tempat' }
];

const COUNTING_EMOJIS = [
  { emoji: '🍎', name: 'apel' },
  { emoji: '🍓', name: 'stroberi' },
  { emoji: '🍌', name: 'pisang' },
  { emoji: '🦆', name: 'bebek' },
  { emoji: '🐱', name: 'kucing' },
  { emoji: '🐶', name: 'anjing' },
  { emoji: '🦋', name: 'kupu-kupu' },
  { emoji: '🎈', name: 'balon' },
  { emoji: '⭐', name: 'bintang' },
  { emoji: '🚗', name: 'mobil' },
  { emoji: '🍪', name: 'kue' },
  { emoji: '🌸', name: 'bunga' }
];

const NUMBER_WORDS_ID = [
  'nol', 'satu', 'dua', 'tiga', 'empat', 'lima',
  'enam', 'tujuh', 'delapan', 'sembilan', 'sepuluh',
  'sebelas', 'dua belas', 'tiga belas', 'empat belas', 'lima belas',
  'enam belas', 'tujuh belas', 'delapan belas', 'sembilan belas', 'dua puluh'
];

const OPPOSITES_BANK = [
  { word: 'BESAR', opposite: 'KECIL', distractors: ['TINGGI', 'PANAS', 'CEPAT'] },
  { word: 'PANAS', opposite: 'DINGIN', distractors: ['BASAH', 'TERANG', 'MANIS'] },
  { word: 'SIANG', opposite: 'MALAM', distractors: ['PAGI', 'HUJAN', 'CERAH'] },
  { word: 'CEPAT', opposite: 'LAMBAT', distractors: ['KUAT', 'JAUH', 'BERAT'] },
  { word: 'TINGGI', opposite: 'RENDAH', distractors: ['LEBAR', 'PANJANG', 'BESAR'] },
  { word: 'SENANG', opposite: 'SEDIH', distractors: ['MARAH', 'TAKUT', 'MALU'] },
  { word: 'BERSIH', opposite: 'KOTOR', distractors: ['RAPI', 'WANGI', 'BASAH'] },
  { word: 'BUKA', opposite: 'TUTUP', distractors: ['MASUK', 'KELUAR', 'TARIK'] },
  { word: 'NAIK', opposite: 'TURUN', distractors: ['LOMPAT', 'LARI', 'JATUH'] },
  { word: 'MAJU', opposite: 'MUNDUR', distractors: ['BELOK', 'BERHENTI', 'JALAN'] },
  { word: 'PENUH', opposite: 'KOSONG', distractors: ['BANYAK', 'BERAT', 'PADAT'] },
  { word: 'TERANG', opposite: 'GELAP', distractors: ['SILAU', 'PUTIH', 'MERAH'] }
];

const SYNONYMS_BANK = [
  { word: 'PINTAR', synonym: 'CERDAS', distractors: ['MALAS', 'LAMBAT', 'LUCU'] },
  { word: 'GEMBIRA', synonym: 'SENANG', distractors: ['SEDIH', 'LELAH', 'MARAH'] },
  { word: 'HEWAN', synonym: 'BINATANG', distractors: ['TUMBUHAN', 'BATU', 'BUNGA'] },
  { word: 'LIHAT', synonym: 'PANDANG', distractors: ['DENGAR', 'SENTUH', 'RASA'] },
  { word: 'BESAR', synonym: 'RAKSASA', distractors: ['MUNGIL', 'TIPIS', 'PENDEK'] },
  { word: 'INDONESIA', synonym: 'NUSANTARA', distractors: ['BENUA', 'SAMUDRA', 'PLANET'] },
  { word: 'HEMAT', synonym: 'IRIT', distractors: ['BOROS', 'MAHAL', 'MURAH'] },
  { word: 'BERANI', synonym: 'PEMBERANI', distractors: ['PENAKUT', 'RAGU', 'LEMAH'] }
];

const BAKU_BANK = [
  { baku: 'APOTEK', tidakBaku: 'APOTIK', others: ['APOTIK', 'APOTECH', 'APUTEK'] },
  { baku: 'AKTIF', tidakBaku: 'AKTIP', others: ['AKTIP', 'AKTIV', 'AKHTIF'] },
  { baku: 'IZIN', tidakBaku: 'IJIN', others: ['IJIN', 'IDZIN', 'ISIN'] },
  { baku: 'JADWAL', tidakBaku: 'JADUAL', others: ['JADUAL', 'JATWAL', 'JADWALL'] },
  { baku: 'RISIKO', tidakBaku: 'RESIKO', others: ['RESIKO', 'RISIKOH', 'RESIKOH'] },
  { baku: 'SISTEM', tidakBaku: 'SISTIM', others: ['SISTIM', 'SYISTEM', 'SESTEM'] },
  { baku: 'TEKNIK', tidakBaku: 'TEHNIK', others: ['TEHNIK', 'TEKNIKH', 'TEKNYK'] },
  { baku: 'PRAKTIK', tidakBaku: 'PRAKTEK', others: ['PRAKTEK', 'PRATIK', 'FRAKTIK'] },
  { baku: 'NASIHAT', tidakBaku: 'NASEHAT', others: ['NASEHAT', 'NASYIHAT', 'NESIHAT'] },
  { baku: 'KREATIF', tidakBaku: 'KREATIP', others: ['KREATIP', 'KREATIV', 'KRIATIF'] },
  { baku: 'KUALITAS', tidakBaku: 'KWALITAS', others: ['KWALITAS', 'KUALITHAS', 'KUWALITAS'] },
  { baku: 'ANALISIS', tidakBaku: 'ANALISA', others: ['ANALISA', 'ANALESIS', 'ANALYSYS'] },
  { baku: 'COKELAT', tidakBaku: 'COKLAT', others: ['COKLAT', 'COKELAD', 'CHOKLAT'] },
  { baku: 'OBJEK', tidakBaku: 'OBYEK', others: ['OBYEK', 'OBJECK', 'OBEJ'] }
];

const ANALOGIES_BANK = [
  { prompt: 'Burung : Terbang = Ikan : ...', answer: 'Berenang', options: ['Berenang', 'Berlari', 'Melompat', 'Memanjat'] },
  { prompt: 'Dokter : Rumah Sakit = Guru : ...', answer: 'Sekolah', options: ['Sekolah', 'Pasar', 'Stasiun', 'Bandara'] },
  { prompt: 'Mata : Melihat = Telinga : ...', answer: 'Mendengar', options: ['Mendengar', 'Berjalan', 'Menulis', 'Mencium'] },
  { prompt: 'Siang : Matahari = Malam : ...', answer: 'Bulan', options: ['Bulan', 'Awan', 'Pelangi', 'Hujan'] },
  { prompt: 'Panas : Api = Dingin : ...', answer: 'Es', options: ['Es', 'Pasir', 'Kayu', 'Batu'] },
  { prompt: 'Mobil : Jalan Raya = Kereta : ...', answer: 'Rel', options: ['Rel', 'Laut', 'Udara', 'Sungai'] },
  { prompt: 'Kertas : Menulis = Piring : ...', answer: 'Makan', options: ['Makan', 'Tidur', 'Minum', 'Lari'] },
  { prompt: 'Kucing : Mengeong = Anjing : ...', answer: 'Menggonggong', options: ['Menggonggong', 'Berkokok', 'Mengaum', 'Berdengung'] }
];

const MINI_READINGS = [
  {
    text: 'Setiap pagi Rina menyiram bunga mawar di taman. Bunga mawar itu berwarna merah cerah dan berbau harum.',
    q: 'Kapan Rina menyiram bunga mawar?',
    ans: 'Setiap pagi',
    opts: ['Setiap pagi', 'Malam hari', 'Siang bolong', 'Sore hari']
  },
  {
    text: 'Budi pergi ke perpustakaan sekolah bersama Andi. Mereka meminjam buku cerita tentang planet dan roket.',
    q: 'Apa yang dipinjam Budi dan Andi?',
    ans: 'Buku cerita',
    opts: ['Buku cerita', 'Bola basket', 'Pensil warna', 'Tas baru']
  },
  {
    text: 'Lebah adalah serangga yang rajin. Lebah mengumpulkan nektar dari bunga untuk membuat madu yang manis.',
    q: 'Dari mana lebah mengumpulkan nektar?',
    ans: 'Dari bunga',
    opts: ['Dari bunga', 'Dari batu', 'Dari sungai', 'Dari tanah']
  },
  {
    text: 'Planet Bumi berputar mengelilingi Matahari. Satu kali putaran penuh membutuhkan waktu satu tahun.',
    q: 'Apa yang dikelilingi oleh Planet Bumi?',
    ans: 'Matahari',
    opts: ['Matahari', 'Bulan', 'Mars', 'Bintang']
  },
  {
    text: 'Komputer bekerja menggunakan instruksi yang disebut kode atau program. Programmer adalah orang yang menulis kode tersebut.',
    q: 'Siapa yang menulis kode program komputer?',
    ans: 'Programmer',
    opts: ['Programmer', 'Astronot', 'Koki', 'Pelukis']
  },
  {
    text: 'Hutan bakau di tepi pantai sangat berguna untuk menahan ombak laut agar tidak mengikis daratan.',
    q: 'Di mana hutan bakau biasanya tumbuh?',
    ans: 'Tepi pantai',
    opts: ['Tepi pantai', 'Puncak gunung', 'Gurun pasir', 'Tengah kota']
  }
];

export function shuffle(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export function pickRandom(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

function uniqueOptions(correct, pool, count) {
  const set = new Set([correct]);
  const shuffled = shuffle(pool);
  for (const item of shuffled) {
    if (set.size >= count) break;
    set.add(item);
  }
  return shuffle([...set]);
}

// ============================================================
// 1. MENGENAL HURUF GENERATOR
// ============================================================
export function generateLetterQuestion(ageMode) {
  const allLetters = ALPHABET_DATA.map((a) => a.letter);

  if (ageMode === 'age_1_2') {
    const easySet = ALPHABET_DATA.filter((a) => ['A', 'I', 'U', 'E', 'O', 'B', 'M', 'P', 'S'].includes(a.letter));
    const item = pickRandom(easySet);
    const pool = easySet.map((a) => a.letter);
    const opts = uniqueOptions(item.letter, pool, 2);
    const variant = Math.floor(Math.random() * 2);
    if (variant === 0) {
      return {
        type: 'choice',
        prompt: `Mana huruf ${item.letter}?`,
        speech: `Mana huruf ${item.letter}? ${item.letter} untuk ${item.word}`,
        visual: item.emoji,
        visualSub: item.word,
        options: opts.map((l) => ({ value: l, label: l })),
        answer: item.letter
      };
    }
    return {
      type: 'choice',
      prompt: `Cari huruf yang sama!`,
      speech: `Cari huruf ${item.letter}`,
      visual: item.letter,
      visualBigText: true,
      options: opts.map((l) => ({ value: l, label: l })),
      answer: item.letter
    };
  }

  if (ageMode === 'age_3_4') {
    const item = pickRandom(ALPHABET_DATA);
    const opts = uniqueOptions(item.letter, allLetters, 3);
    const variant = Math.floor(Math.random() * 3);
    if (variant === 0) {
      return {
        type: 'choice',
        prompt: `Mana huruf ${item.letter}?`,
        speech: `Mana huruf ${item.letter}? ${item.letter} untuk ${item.word}`,
        visual: item.emoji,
        visualSub: item.word,
        options: opts.map((l) => ({ value: l, label: l })),
        answer: item.letter
      };
    } else if (variant === 1) {
      return {
        type: 'choice',
        prompt: `${item.word} dimulai huruf apa?`,
        speech: `${item.word} dimulai dengan huruf apa?`,
        visual: item.emoji,
        visualSub: item.word,
        options: opts.map((l) => ({ value: l, label: l })),
        answer: item.letter
      };
    }
    return {
      type: 'choice',
      prompt: `Cari huruf yang sama!`,
      speech: `Cari huruf yang sama dengan ${item.letter}`,
      visual: item.letter,
      visualBigText: true,
      options: opts.map((l) => ({ value: l, label: l })),
      answer: item.letter
    };
  }

  if (ageMode === 'age_4_5') {
    const item = pickRandom(ALPHABET_DATA);
    const variant = Math.floor(Math.random() * 4);
    if (variant === 0) {
      const confusable = { B: ['d', 'p', 'q'], D: ['b', 'p', 'q'], P: ['b', 'd', 'q'], Q: ['p', 'b', 'g'], M: ['w', 'n', 'u'] };
      const pool = confusable[item.letter] || ALPHABET_DATA.map((a) => a.lower);
      const opts = uniqueOptions(item.lower, pool, 4);
      return {
        type: 'choice',
        prompt: `Mana huruf kecil dari "${item.letter}"?`,
        speech: `Mana huruf kecil dari ${item.letter}?`,
        visual: item.letter,
        visualBigText: true,
        options: opts.map((l) => ({ value: l, label: l })),
        answer: item.lower
      };
    } else if (variant === 1) {
      const idx = Math.floor(Math.random() * (ALPHABET_DATA.length - 3));
      const seq = [ALPHABET_DATA[idx].letter, ALPHABET_DATA[idx + 1].letter, ALPHABET_DATA[idx + 2].letter, ALPHABET_DATA[idx + 3].letter];
      const hideIdx = Math.random() < 0.5 ? 1 : 2;
      const answer = seq[hideIdx];
      seq[hideIdx] = '?';
      const opts = uniqueOptions(answer, allLetters, 4);
      return {
        type: 'choice',
        prompt: `Huruf apa yang hilang?`,
        speech: `Huruf apa yang hilang?`,
        visual: seq.join('  '),
        visualSequence: true,
        options: opts.map((l) => ({ value: l, label: l })),
        answer
      };
    } else if (variant === 2) {
      const vowel = pickRandom(ALPHABET_DATA.filter((a) => a.isVowel));
      const consonants = ALPHABET_DATA.filter((a) => !a.isVowel).map((a) => a.letter);
      const opts = uniqueOptions(vowel.letter, consonants, 4);
      return {
        type: 'choice',
        prompt: `Mana yang termasuk huruf VOKAL?`,
        speech: `Mana yang termasuk huruf vokal?`,
        visual: 'A • I • U • E • O',
        visualHint: 'Huruf hidup',
        options: opts.map((l) => ({ value: l, label: l })),
        answer: vowel.letter
      };
    }
    const opts = uniqueOptions(item.letter, allLetters, 4);
    return {
      type: 'choice',
      prompt: `Gambar ini diawali huruf apa?`,
      speech: `${item.word} diawali dengan huruf apa?`,
      visual: item.emoji,
      options: opts.map((l) => ({ value: l, label: l })),
      answer: item.letter
    };
  }

  if (ageMode === 'age_6_7') {
    const variant = Math.floor(Math.random() * 4);
    if (variant === 0) {
      const item = pickRandom(WORDS_BANK);
      const lastChar = item.word[item.word.length - 1];
      const opts = uniqueOptions(lastChar, allLetters, 4);
      return {
        type: 'choice',
        prompt: `Huruf TERAKHIR dari kata "${item.word}" adalah...`,
        speech: `Huruf terakhir dari kata ${item.word.toLowerCase()} adalah?`,
        visual: item.emoji,
        visualSub: item.word,
        options: opts.map((l) => ({ value: l, label: l })),
        answer: lastChar
      };
    } else if (variant === 1) {
      const item = pickRandom(WORDS_BANK);
      const vowelCount = item.word.split('').filter((c) => 'AIUEO'.includes(c)).length;
      const opts = uniqueOptions(String(vowelCount), ['1', '2', '3', '4', '5'], 4);
      return {
        type: 'choice',
        prompt: `Ada berapa huruf VOKAL (A,I,U,E,O) di kata "${item.word}"?`,
        speech: `Ada berapa huruf vokal pada kata ${item.word.toLowerCase()}?`,
        visual: item.word,
        visualBigText: true,
        options: opts.map((n) => ({ value: n, label: n })),
        answer: String(vowelCount)
      };
    } else if (variant === 2) {
      const specials = [
        { word: 'KUCING', part: 'NG', opts: ['NG', 'NY', 'SY', 'KH'] },
        { word: 'PENYU', part: 'NY', opts: ['NY', 'NG', 'SY', 'KH'] },
        { word: 'SINGA', part: 'NG', opts: ['NG', 'NY', 'KH', 'TR'] },
        { word: 'SYUKUR', part: 'SY', opts: ['SY', 'NY', 'NG', 'KH'] },
        { word: 'PANTAI', part: 'AI', opts: ['AI', 'AU', 'OI', 'EI'] },
        { word: 'HARIMAU', part: 'AU', opts: ['AU', 'AI', 'OI', 'UA'] }
      ];
      const sp = pickRandom(specials);
      return {
        type: 'choice',
        prompt: `Gabungan huruf apa yang ada pada kata "${sp.word}"?`,
        speech: `Gabungan huruf apa yang ada pada kata ${sp.word.toLowerCase()}?`,
        visual: sp.word,
        visualSequence: true,
        options: shuffle(sp.opts).map((o) => ({ value: o, label: o })),
        answer: sp.part
      };
    }
    const idx = Math.floor(Math.random() * (ALPHABET_DATA.length - 4)) + 3;
    const seq = [ALPHABET_DATA[idx].letter, ALPHABET_DATA[idx - 1].letter, ALPHABET_DATA[idx - 2].letter];
    const ans = ALPHABET_DATA[idx - 3].letter;
    const opts = uniqueOptions(ans, allLetters, 4);
    return {
      type: 'choice',
      prompt: `Lanjutkan urutan abjad MUNDUR:`,
      speech: `Lanjutkan urutan abjad mundur`,
      visual: `${seq.join(' → ')} → ?`,
      visualSequence: true,
      options: opts.map((l) => ({ value: l, label: l })),
      answer: ans
    };
  }

  if (ageMode === 'age_8_9') {
    const variant = Math.floor(Math.random() * 3);
    if (variant === 0) {
      const capQ = [
        { prompt: 'Penulisan huruf kapital yang BENAR adalah...', ans: 'Kota Bandung', opts: ['Kota Bandung', 'kota bandung', 'Kota bandung', 'kota Bandung'] },
        { prompt: 'Penulisan huruf kapital yang BENAR adalah...', ans: 'Hari Senin', opts: ['Hari Senin', 'hari senin', 'Hari senin', 'hari Senin'] },
        { prompt: 'Penulisan huruf kapital yang BENAR adalah...', ans: 'Gunung Bromo', opts: ['Gunung Bromo', 'gunung bromo', 'Gunung bromo', 'gunung Bromo'] },
        { prompt: 'Penulisan huruf kapital yang BENAR adalah...', ans: 'Sungai Musi', opts: ['Sungai Musi', 'sungai musi', 'Sungai musi', 'sungai Musi'] }
      ];
      const q = pickRandom(capQ);
      return {
        type: 'choice',
        prompt: q.prompt,
        speech: q.prompt,
        visual: '✍️ Ejaan',
        options: shuffle(q.opts).map((o) => ({ value: o, label: o })),
        answer: q.ans
      };
    } else if (variant === 1) {
      const item = pickRandom(WORDS_BANK.filter((w) => w.syllables.length >= 2));
      const count = item.syllables.length;
      const opts = uniqueOptions(String(count), ['1', '2', '3', '4'], 4);
      return {
        type: 'choice',
        prompt: `Kata "${item.word}" terdiri dari berapa suku kata?`,
        speech: `Kata ${item.word.toLowerCase()} terdiri dari berapa suku kata?`,
        visual: item.word,
        visualBigText: true,
        options: opts.map((n) => ({ value: n, label: n })),
        answer: String(count)
      };
    }
    const item = pickRandom(WORDS_BANK.filter((w) => w.word.length >= 4 && w.word.length <= 6));
    const scrambled = shuffle(item.word.split('')).join(' - ');
    const others = shuffle(WORDS_BANK.filter((w) => w.word !== item.word).map((w) => w.word)).slice(0, 3);
    const opts = shuffle([item.word, ...others]);
    return {
      type: 'choice',
      prompt: `Teka-teki Anagram! Susun huruf ini menjadi kata:`,
      speech: `Susun huruf acak ini menjadi kata yang benar`,
      visual: scrambled,
      visualSequence: true,
      options: opts.map((o) => ({ value: o, label: o })),
      answer: item.word
    };
  }

  // age_10_plus (10+ Tahun)
  const variant = Math.floor(Math.random() * 3);
  if (variant === 0) {
    const b = pickRandom(BAKU_BANK);
    const opts = shuffle([b.baku, ...b.others.slice(0, 3)]);
    return {
      type: 'choice',
      prompt: `Manakah kata BAKU sesuai KBBI?`,
      speech: `Manakah penulisan kata baku yang benar?`,
      visual: '📖 KBBI',
      options: opts.map((o) => ({ value: o, label: o })),
      answer: b.baku
    };
  } else if (variant === 1) {
    const prepQ = [
      { prompt: 'Penggunaan kata depan "di" yang BENAR adalah...', ans: 'di rumah', opts: ['di rumah', 'dirumah', 'di-rumah', 'diRumah'] },
      { prompt: 'Penulisan imbuhan "di-" yang BENAR adalah...', ans: 'ditulis', opts: ['ditulis', 'di tulis', 'di-tulis', 'dituliss'] },
      { prompt: 'Penggunaan kata depan "di" yang BENAR adalah...', ans: 'di sekolah', opts: ['di sekolah', 'disekolah', 'di-sekolah', 'diSekolah'] },
      { prompt: 'Penulisan imbuhan "di-" yang BENAR adalah...', ans: 'dibaca', opts: ['dibaca', 'di baca', 'di-baca', 'dibacaa'] }
    ];
    const q = pickRandom(prepQ);
    return {
      type: 'choice',
      prompt: q.prompt,
      speech: q.prompt,
      visual: '📝 PUEBI',
      options: shuffle(q.opts).map((o) => ({ value: o, label: o })),
      answer: q.ans
    };
  }
  // Simple Caesar cipher +1
  const item = pickRandom(WORDS_BANK.filter((w) => w.word.length === 4));
  const shifted = item.word
    .split('')
    .map((ch) => {
      const code = ch.charCodeAt(0);
      return code === 90 ? 'A' : String.fromCharCode(code + 1);
    })
    .join('');
  const others = shuffle(WORDS_BANK.filter((w) => w.word !== item.word && w.word.length === 4).map((w) => w.word)).slice(0, 3);
  return {
    type: 'choice',
    prompt: `Kode Rahasia! Setiap huruf digeser +1 (A→B, B→C). Apa kata asli dari "${shifted}"?`,
    speech: `Pecahkan kode rahasia geser satu huruf`,
    visual: `🔐 ${shifted}`,
    visualSequence: true,
    options: shuffle([item.word, ...others]).map((o) => ({ value: o, label: o })),
    answer: item.word
  };
}

// ============================================================
// 2. MENGENAL ANGKA GENERATOR
// ============================================================
export function generateNumberQuestion(ageMode) {
  if (ageMode === 'age_1_2') {
    const num = Math.floor(Math.random() * 5) + 1;
    const pool = ['1', '2', '3', '4', '5'];
    const opts = uniqueOptions(String(num), pool, 2);
    if (Math.random() < 0.5) {
      const obj = pickRandom(COUNTING_EMOJIS);
      const count = Math.floor(Math.random() * 3) + 1;
      const cOpts = uniqueOptions(String(count), ['1', '2', '3'], 2);
      return {
        type: 'choice',
        prompt: `Ada berapa ${obj.name}?`,
        speech: `Ada berapa ${obj.name}?`,
        visualCount: { emoji: obj.emoji, count },
        options: cOpts.map((n) => ({ value: n, label: n })),
        answer: String(count)
      };
    }
    return {
      type: 'choice',
      prompt: `Mana angka ${num}?`,
      speech: `Mana angka ${NUMBER_WORDS_ID[num]}?`,
      visual: String(num),
      visualBigText: true,
      options: opts.map((n) => ({ value: n, label: n })),
      answer: String(num)
    };
  }

  if (ageMode === 'age_3_4') {
    const num = Math.floor(Math.random() * 10) + 1;
    const pool = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '10'];
    const variant = Math.floor(Math.random() * 3);
    if (variant === 0) {
      const opts = uniqueOptions(String(num), pool, 3);
      return {
        type: 'choice',
        prompt: `Mana angka ${num}?`,
        speech: `Mana angka ${NUMBER_WORDS_ID[num]}?`,
        visual: '🔢',
        options: opts.map((n) => ({ value: n, label: n })),
        answer: String(num)
      };
    } else if (variant === 1) {
      const count = Math.floor(Math.random() * 7) + 1;
      const obj = pickRandom(COUNTING_EMOJIS);
      const opts = uniqueOptions(String(count), pool, 3);
      return {
        type: 'choice',
        prompt: `Ada berapa ${obj.name}?`,
        speech: `Hitung yuk! Ada berapa ${obj.name}?`,
        visualCount: { emoji: obj.emoji, count },
        options: opts.map((n) => ({ value: n, label: n })),
        answer: String(count)
      };
    }
    const base = Math.floor(Math.random() * 8) + 1;
    const ans = base + 1;
    const opts = uniqueOptions(String(ans), pool, 3);
    return {
      type: 'choice',
      prompt: `Angka setelah ${base} adalah...`,
      speech: `Angka setelah ${NUMBER_WORDS_ID[base]} adalah?`,
      visual: `${base} ➡️ ?`,
      visualSequence: true,
      options: opts.map((n) => ({ value: n, label: n })),
      answer: String(ans)
    };
  }

  if (ageMode === 'age_4_5') {
    const variant = Math.floor(Math.random() * 4);
    if (variant === 0) {
      const base = Math.floor(Math.random() * 25) + 3;
      const isAfter = Math.random() < 0.5;
      const ans = isAfter ? base + 1 : base - 1;
      const pool = [ans - 2, ans - 1, ans + 1, ans + 2, base].filter((x) => x >= 0 && x !== ans).map(String);
      return {
        type: 'choice',
        prompt: isAfter ? `Angka SETELAH ${base} adalah...` : `Angka SEBELUM ${base} adalah...`,
        speech: isAfter ? `Angka setelah ${base}?` : `Angka sebelum ${base}?`,
        visual: isAfter ? `${base} ➡️ ?` : `? ⬅️ ${base}`,
        visualSequence: true,
        options: uniqueOptions(String(ans), pool, 4).map((n) => ({ value: n, label: n })),
        answer: String(ans)
      };
    } else if (variant === 1) {
      const a = Math.floor(Math.random() * 28) + 2;
      let b = Math.floor(Math.random() * 28) + 2;
      if (b === a) b = a + 3;
      const askBigger = Math.random() < 0.5;
      const ans = askBigger ? Math.max(a, b) : Math.min(a, b);
      return {
        type: 'choice',
        prompt: askBigger ? `Mana angka yang LEBIH BESAR?` : `Mana angka yang LEBIH KECIL?`,
        speech: askBigger ? `Mana yang lebih besar?` : `Mana yang lebih kecil?`,
        visual: '⚖️',
        options: shuffle([{ value: String(a), label: String(a) }, { value: String(b), label: String(b) }]),
        answer: String(ans)
      };
    } else if (variant === 2) {
      const count = Math.floor(Math.random() * 8) + 6;
      const obj = pickRandom(COUNTING_EMOJIS);
      const pool = [count - 2, count - 1, count + 1, count + 2].map(String);
      return {
        type: 'choice',
        prompt: `Hitung ada berapa ${obj.name}!`,
        speech: `Hitung ada berapa ${obj.name}?`,
        visualCount: { emoji: obj.emoji, count },
        options: uniqueOptions(String(count), pool, 4).map((n) => ({ value: n, label: n })),
        answer: String(count)
      };
    }
    const step = pickRandom([2, 5, 10]);
    const start = step;
    const seq = [start, start + step, start + step * 2, start + step * 3];
    const ans = seq[3];
    seq[3] = '?';
    const pool = [ans - step, ans + step, ans + 1, ans - 1].filter((x) => x > 0 && x !== ans).map(String);
    return {
      type: 'choice',
      prompt: `Lengkapi urutan loncat:`,
      speech: `Angka berapa berikutnya?`,
      visual: seq.join(', '),
      visualSequence: true,
      options: uniqueOptions(String(ans), pool, 4).map((n) => ({ value: n, label: n })),
      answer: String(ans)
    };
  }

  if (ageMode === 'age_6_7') {
    const variant = Math.floor(Math.random() * 3);
    if (variant === 0) {
      const tens = Math.floor(Math.random() * 8) + 1;
      const ones = Math.floor(Math.random() * 9) + 1;
      const num = tens * 10 + ones;
      const askTens = Math.random() < 0.5;
      const ans = askTens ? tens : ones;
      return {
        type: 'choice',
        prompt: askTens ? `Angka PULUHAN pada bilangan ${num} adalah...` : `Angka SATUAN pada bilangan ${num} adalah...`,
        speech: askTens ? `Angka puluhan pada ${num} adalah?` : `Angka satuan pada ${num} adalah?`,
        visual: String(num),
        visualBigText: true,
        options: uniqueOptions(String(ans), ['1', '2', '3', '4', '5', '6', '7', '8', '9', '0'], 4).map((n) => ({ value: n, label: n })),
        answer: String(ans)
      };
    } else if (variant === 1) {
      const a = Math.floor(Math.random() * 90) + 10;
      const b = Math.floor(Math.random() * 90) + 10;
      const ans = a > b ? '>' : a < b ? '<' : '=';
      return {
        type: 'choice',
        prompt: `Tanda perbandingan yang tepat:`,
        speech: `${a} dibandingkan ${b}, pilih tanda yang tepat`,
        visual: `${a}  ___  ${b}`,
        visualSequence: true,
        options: [{ value: '>', label: '>' }, { value: '<', label: '<' }, { value: '=', label: '=' }],
        answer: ans
      };
    }
    const step = pickRandom([3, 4, 5, 10]);
    const start = Math.floor(Math.random() * 10) + 1;
    const seq = [start, start + step, start + step * 2, start + step * 3];
    const ans = seq[2];
    seq[2] = '?';
    const pool = [ans - 1, ans + 1, ans + step, ans - step].filter((x) => x > 0 && x !== ans).map(String);
    return {
      type: 'choice',
      prompt: `Lengkapi deret bilangan:`,
      speech: `Angka berapa yang hilang?`,
      visual: seq.join(', '),
      visualSequence: true,
      options: uniqueOptions(String(ans), pool, 4).map((n) => ({ value: n, label: n })),
      answer: String(ans)
    };
  }

  if (ageMode === 'age_8_9') {
    const variant = Math.floor(Math.random() * 3);
    if (variant === 0) {
      const num = Math.floor(Math.random() * 899) + 100;
      const askType = pickRandom(['Ratusan', 'Puluhan', 'Satuan']);
      const digits = String(num).split('');
      const ans = askType === 'Ratusan' ? digits[0] : askType === 'Puluhan' ? digits[1] : digits[2];
      return {
        type: 'choice',
        prompt: `Angka ${askType} pada bilangan ${num} adalah...`,
        speech: `Angka ${askType.toLowerCase()} pada ${num} adalah?`,
        visual: String(num),
        visualBigText: true,
        options: uniqueOptions(ans, ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9'], 4).map((n) => ({ value: n, label: n })),
        answer: ans
      };
    } else if (variant === 1) {
      const askEven = Math.random() < 0.5;
      const target = askEven ? (Math.floor(Math.random() * 40) + 5) * 2 : (Math.floor(Math.random() * 40) + 5) * 2 + 1;
      const wrongPool = Array.from({ length: 10 }, (_, i) => (askEven ? (i + 10) * 2 + 1 : (i + 10) * 2)).map(String);
      return {
        type: 'choice',
        prompt: askEven ? `Manakah yang termasuk bilangan GENAP?` : `Manakah yang termasuk bilangan GANJIL?`,
        speech: askEven ? `Mana bilangan genap?` : `Mana bilangan ganjil?`,
        visual: '🔢',
        options: uniqueOptions(String(target), wrongPool, 4).map((n) => ({ value: n, label: n })),
        answer: String(target)
      };
    }
    const num = Math.floor(Math.random() * 80) + 11;
    const rounded = Math.round(num / 10) * 10;
    const pool = [rounded - 10, rounded + 10, rounded + 5, num].filter((x) => x >= 0 && x !== rounded).map(String);
    return {
      type: 'choice',
      prompt: `Bulatkan bilangan ${num} ke PULUHAN terdekat:`,
      speech: `Bulatkan ${num} ke puluhan terdekat`,
      visual: `${num} ≈ ?`,
      visualSequence: true,
      options: uniqueOptions(String(rounded), pool, 4).map((n) => ({ value: n, label: n })),
      answer: String(rounded)
    };
  }

  // age_10_plus (10+ Tahun)
  const variant = Math.floor(Math.random() * 3);
  if (variant === 0) {
    const primes = [2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31];
    const nonPrimes = [4, 6, 8, 9, 10, 12, 14, 15, 16, 18, 20, 21, 22, 24, 25, 27];
    const p = pickRandom(primes);
    return {
      type: 'choice',
      prompt: `Manakah yang merupakan BILANGAN PRIMA?`,
      speech: `Manakah yang merupakan bilangan prima?`,
      visual: '💎 Prima',
      options: uniqueOptions(String(p), nonPrimes.map(String), 4).map((n) => ({ value: n, label: n })),
      answer: String(p)
    };
  } else if (variant === 1) {
    const n = Math.floor(Math.random() * 11) + 2;
    const ans = n * n;
    const pool = [ans - 2, ans + 2, n * 2, ans + 10].filter((x) => x !== ans).map(String);
    return {
      type: 'choice',
      prompt: `Berapa hasil dari ${n}² (${n} pangkat 2)?`,
      speech: `Berapa hasil dari ${n} kuadrat?`,
      visual: `${n}² = ?`,
      visualSequence: true,
      options: uniqueOptions(String(ans), pool, 4).map((x) => ({ value: x, label: x })),
      answer: String(ans)
    };
  }
  // Growing difference sequence: +2, +3, +4, +5
  const start = Math.floor(Math.random() * 5) + 1;
  const seq = [start, start + 2, start + 5, start + 9, start + 14];
  const ans = seq[4];
  seq[4] = '?';
  const pool = [ans - 1, ans + 1, ans + 2, ans - 2].map(String);
  return {
    type: 'choice',
    prompt: `Temukan pola deret bertingkat berikut:`,
    speech: `Angka berapa yang melengkapi pola deret ini?`,
    visual: seq.join(', '),
    visualSequence: true,
    options: uniqueOptions(String(ans), pool, 4).map((x) => ({ value: x, label: x })),
    answer: String(ans)
  };
}

// ============================================================
// 3. BELAJAR MEMBACA GENERATOR
// ============================================================
export function generateReadingQuestion(ageMode) {
  const item = pickRandom(WORDS_BANK);
  const others = shuffle(WORDS_BANK.filter((w) => w.word !== item.word));

  if (ageMode === 'age_1_2') {
    const opts = shuffle([item, others[0]]);
    return {
      type: 'choice',
      prompt: `Mana gambar "${item.word}"?`,
      speech: `Mana gambar ${item.word.toLowerCase()}?`,
      visual: item.word,
      visualBigText: true,
      options: opts.map((o) => ({ value: o.word, label: o.emoji, subLabel: o.word, isEmojiOption: true })),
      answer: item.word
    };
  }

  if (ageMode === 'age_3_4') {
    const variant = Math.random() < 0.5 ? 0 : 1;
    if (variant === 0) {
      const opts = shuffle([item, others[0], others[1]]);
      return {
        type: 'choice',
        prompt: `Mana gambar "${item.word}"?`,
        speech: `Mana gambar ${item.word.toLowerCase()}?`,
        visual: item.word,
        visualBigText: true,
        options: opts.map((o) => ({ value: o.word, label: o.emoji, subLabel: o.word, isEmojiOption: true })),
        answer: item.word
      };
    }
    const opts = shuffle([item, others[0], others[1]]);
    return {
      type: 'choice',
      prompt: `Ini gambar apa?`,
      speech: `Ini gambar ${item.word.toLowerCase()}. Pilih kata ${item.word.toLowerCase()}`,
      visual: item.emoji,
      options: opts.map((o) => ({ value: o.word, label: o.word })),
      answer: item.word
    };
  }

  if (ageMode === 'age_4_5') {
    const twoSyl = pickRandom(WORDS_BANK.filter((w) => w.syllables.length === 2));
    const variant = Math.floor(Math.random() * 3);
    if (variant === 0) {
      const distractors = shuffle(WORDS_BANK.filter((w) => w.word !== twoSyl.word).flatMap((w) => w.syllables))
        .filter((s) => !twoSyl.syllables.includes(s))
        .slice(0, 2);
      return {
        type: 'syllable-builder',
        prompt: `Susun suku kata menjadi "${twoSyl.word}"`,
        speech: `Susun suku kata untuk ${twoSyl.word.toLowerCase()}`,
        visual: twoSyl.emoji,
        targetWord: twoSyl.word,
        targetSyllables: twoSyl.syllables,
        tiles: shuffle([...twoSyl.syllables, ...distractors])
      };
    } else if (variant === 1) {
      const letters = twoSyl.word.split('');
      const hideIdx = Math.floor(Math.random() * letters.length);
      const ans = letters[hideIdx];
      letters[hideIdx] = '_';
      return {
        type: 'choice',
        prompt: `Lengkapi huruf yang hilang!`,
        speech: `Lengkapi kata ${twoSyl.word.toLowerCase()}`,
        visual: twoSyl.emoji,
        visualSub: letters.join(' '),
        options: uniqueOptions(ans, ['A', 'I', 'U', 'E', 'O', 'B', 'K', 'M', 'S', 'R', 'T', 'P'], 4).map((l) => ({ value: l, label: l })),
        answer: ans
      };
    }
    const opts = shuffle([twoSyl, others[0], others[1], others[2]]);
    return {
      type: 'choice',
      prompt: `Baca kata ini, lalu pilih gambarnya:`,
      speech: `Baca kata ini dan pilih gambarnya`,
      visual: twoSyl.syllables.join(' - '),
      visualSequence: true,
      options: opts.map((o) => ({ value: o.word, label: o.emoji, isEmojiOption: true })),
      answer: twoSyl.word
    };
  }

  if (ageMode === 'age_6_7') {
    const variant = Math.floor(Math.random() * 3);
    if (variant === 0) {
      const threeSyl = pickRandom(WORDS_BANK.filter((w) => w.syllables.length >= 3));
      const distractors = shuffle(WORDS_BANK.filter((w) => w.word !== threeSyl.word).flatMap((w) => w.syllables))
        .filter((s) => !threeSyl.syllables.includes(s))
        .slice(0, 2);
      return {
        type: 'syllable-builder',
        prompt: `Susun suku kata menjadi "${threeSyl.word}"`,
        speech: `Susun suku kata ${threeSyl.word.toLowerCase()}`,
        visual: threeSyl.emoji,
        targetWord: threeSyl.word,
        targetSyllables: threeSyl.syllables,
        tiles: shuffle([...threeSyl.syllables, ...distractors])
      };
    } else if (variant === 1) {
      const opp = pickRandom(OPPOSITES_BANK);
      return {
        type: 'choice',
        prompt: `Apa LAWAN KATA dari "${opp.word}"?`,
        speech: `Apa lawan kata dari ${opp.word.toLowerCase()}?`,
        visual: '🔄 Lawan Kata',
        options: shuffle([opp.opposite, ...opp.distractors]).map((o) => ({ value: o, label: o })),
        answer: opp.opposite
      };
    }
    const riddles = [
      { q: 'Hewan berbelalai panjang dan bertubuh besar adalah...', ans: 'GAJAH', opts: ['GAJAH', 'KUCING', 'BEBEK', 'IKAN'] },
      { q: 'Benda di langit yang bersinar terang di siang hari adalah...', ans: 'MATAHARI', opts: ['MATAHARI', 'BULAN', 'BINTANG', 'AWAN'] },
      { q: 'Kendaraan yang berjalan di atas rel adalah...', ans: 'KERETA', opts: ['KERETA', 'PESAWAT', 'KAPAL', 'SEPEDA'] },
      { q: 'Tempat anak-anak belajar bersama guru adalah...', ans: 'SEKOLAH', opts: ['SEKOLAH', 'PASAR', 'KEBUN', 'LAUT'] }
    ];
    const rd = pickRandom(riddles);
    return {
      type: 'choice',
      prompt: rd.q,
      speech: rd.q,
      visual: '📖 Tebak Kata',
      options: shuffle(rd.opts).map((o) => ({ value: o, label: o })),
      answer: rd.ans
    };
  }

  if (ageMode === 'age_8_9') {
    const variant = Math.floor(Math.random() * 3);
    if (variant === 0) {
      const mr = pickRandom(MINI_READINGS);
      return {
        type: 'choice',
        prompt: mr.q,
        speech: `${mr.text} ${mr.q}`,
        visual: mr.text,
        visualReadingBox: true,
        options: shuffle(mr.opts).map((o) => ({ value: o, label: o })),
        answer: mr.ans
      };
    } else if (variant === 1) {
      const syn = pickRandom(SYNONYMS_BANK);
      return {
        type: 'choice',
        prompt: `Apa PERSAMAAN KATA (Sinonim) dari "${syn.word}"?`,
        speech: `Apa persamaan kata dari ${syn.word.toLowerCase()}?`,
        visual: '🔗 Sinonim',
        options: shuffle([syn.synonym, ...syn.distractors]).map((o) => ({ value: o, label: o })),
        answer: syn.synonym
      };
    }
    const opp = pickRandom(OPPOSITES_BANK);
    return {
      type: 'choice',
      prompt: `Apa ANTONIM (Lawan Kata) dari "${opp.word}"?`,
      speech: `Apa lawan kata dari ${opp.word.toLowerCase()}?`,
      visual: '⚡ Antonim',
      options: shuffle([opp.opposite, ...opp.distractors]).map((o) => ({ value: o, label: o })),
      answer: opp.opposite
    };
  }

  // age_10_plus
  const variant = Math.floor(Math.random() * 2);
  if (variant === 0) {
    const an = pickRandom(ANALOGIES_BANK);
    return {
      type: 'choice',
      prompt: `Lengkapi Analogi Kata berikut:`,
      speech: an.prompt,
      visual: an.prompt,
      visualSequence: true,
      options: shuffle(an.options).map((o) => ({ value: o, label: o })),
      answer: an.answer
    };
  }
  const mr = pickRandom(MINI_READINGS);
  return {
    type: 'choice',
    prompt: mr.q,
    speech: `${mr.text} ${mr.q}`,
    visual: mr.text,
    visualReadingBox: true,
    options: shuffle(mr.opts).map((o) => ({ value: o, label: o })),
    answer: mr.ans
  };
}

// ============================================================
// 4. BERHITUNG GENERATOR
// ============================================================
export function generateMathQuestion(ageMode) {
  const obj = pickRandom(COUNTING_EMOJIS);

  if (ageMode === 'age_1_2') {
    if (Math.random() < 0.6) {
      const count = Math.floor(Math.random() * 3) + 1;
      return {
        type: 'choice',
        prompt: `Hitung ada berapa ${obj.name}?`,
        speech: `Ada berapa ${obj.name}?`,
        visualCount: { emoji: obj.emoji, count },
        options: uniqueOptions(String(count), ['1', '2', '3'], 2).map((n) => ({ value: n, label: n })),
        answer: String(count)
      };
    }
    const a = 1;
    const b = 2;
    return {
      type: 'choice',
      prompt: `Mana yang LEBIH BANYAK?`,
      speech: `Mana ${obj.name} yang lebih banyak?`,
      visual: '🤔',
      options: shuffle([
        { value: String(a), label: obj.emoji.repeat(a), subLabel: `${a}` },
        { value: String(b), label: obj.emoji.repeat(b), subLabel: `${b}` }
      ]),
      answer: String(b)
    };
  }

  if (ageMode === 'age_3_4') {
    const variant = Math.floor(Math.random() * 3);
    if (variant === 0) {
      const count = Math.floor(Math.random() * 6) + 1;
      return {
        type: 'choice',
        prompt: `Hitung ada berapa ${obj.name}?`,
        speech: `Ayo hitung ada berapa ${obj.name}?`,
        visualCount: { emoji: obj.emoji, count },
        options: uniqueOptions(String(count), ['1', '2', '3', '4', '5', '6'], 3).map((n) => ({ value: n, label: n })),
        answer: String(count)
      };
    } else if (variant === 1) {
      const a = Math.floor(Math.random() * 3) + 1;
      const b = Math.floor(Math.random() * 3) + 1;
      const sum = a + b;
      return {
        type: 'choice',
        prompt: `${a} + ${b} = berapa?`,
        speech: `${a} ${obj.name} ditambah ${b} ${obj.name} jadi berapa?`,
        visualEquation: { emoji: obj.emoji, a, op: '+', b },
        options: uniqueOptions(String(sum), ['2', '3', '4', '5', '6'], 3).map((n) => ({ value: n, label: n })),
        answer: String(sum)
      };
    }
    const a = Math.floor(Math.random() * 4) + 1;
    let b = Math.floor(Math.random() * 4) + 1;
    if (b === a) b = a === 4 ? 2 : a + 1;
    return {
      type: 'choice',
      prompt: `Mana yang LEBIH BANYAK?`,
      speech: `Mana ${obj.name} yang lebih banyak?`,
      visual: '🤔',
      options: shuffle([
        { value: String(a), label: obj.emoji.repeat(a), subLabel: `${a} ${obj.name}` },
        { value: String(b), label: obj.emoji.repeat(b), subLabel: `${b} ${obj.name}` }
      ]),
      answer: String(Math.max(a, b))
    };
  }

  if (ageMode === 'age_4_5') {
    const variant = Math.floor(Math.random() * 3);
    if (variant === 0) {
      const a = Math.floor(Math.random() * 8) + 1;
      const b = Math.floor(Math.random() * 7) + 1;
      const ans = a + b;
      const pool = [ans - 2, ans - 1, ans + 1, ans + 2].filter((x) => x > 0 && x !== ans).map(String);
      return {
        type: 'choice',
        prompt: `Berapa hasil penjumlahan ini?`,
        speech: `Berapa ${a} ditambah ${b}?`,
        visualEquation: a <= 5 && b <= 5 ? { emoji: obj.emoji, a, op: '+', b } : null,
        visual: a > 5 || b > 5 ? `${a} + ${b} = ?` : null,
        visualSequence: true,
        options: uniqueOptions(String(ans), pool, 4).map((n) => ({ value: n, label: n })),
        answer: String(ans)
      };
    } else if (variant === 1) {
      const b = Math.floor(Math.random() * 5) + 1;
      const ans = Math.floor(Math.random() * 7) + 1;
      const a = ans + b;
      const pool = [ans - 1, ans + 1, ans + 2, ans + 3].filter((x) => x >= 0 && x !== ans).map(String);
      return {
        type: 'choice',
        prompt: `Berapa hasil pengurangan ini?`,
        speech: `Berapa ${a} dikurangi ${b}?`,
        visual: `${a} - ${b} = ?`,
        visualSequence: true,
        options: uniqueOptions(String(ans), pool, 4).map((n) => ({ value: n, label: n })),
        answer: String(ans)
      };
    }
    const a = Math.floor(Math.random() * 6) + 2;
    const b = Math.floor(Math.random() * 4) + 1;
    const ans = a + b;
    const pool = [ans - 1, ans + 1, ans + 2, ans + 3].map(String);
    return {
      type: 'choice',
      prompt: `Kakak punya ${a} ${obj.name} ${obj.emoji}. Diberi Ibu ${b} lagi. Jadi berapa?`,
      speech: `Kakak punya ${a} ${obj.name}, diberi Ibu ${b} lagi. Jadi berapa?`,
      visual: obj.emoji,
      options: uniqueOptions(String(ans), pool, 4).map((n) => ({ value: n, label: n })),
      answer: String(ans)
    };
  }

  if (ageMode === 'age_6_7') {
    const variant = Math.floor(Math.random() * 4);
    if (variant === 0) {
      const a = Math.floor(Math.random() * 25) + 10;
      const b = Math.floor(Math.random() * 20) + 5;
      const ans = a + b;
      const pool = [ans - 2, ans - 1, ans + 1, ans + 2, ans + 10].map(String);
      return {
        type: 'choice',
        prompt: `Hitung penjumlahan berikut:`,
        speech: `Berapa ${a} ditambah ${b}?`,
        visual: `${a} + ${b} = ?`,
        visualSequence: true,
        options: uniqueOptions(String(ans), pool, 4).map((n) => ({ value: n, label: n })),
        answer: String(ans)
      };
    } else if (variant === 1) {
      const b = Math.floor(Math.random() * 18) + 4;
      const ans = Math.floor(Math.random() * 25) + 5;
      const a = ans + b;
      const pool = [ans - 2, ans - 1, ans + 1, ans + 2, ans + 10].filter((x) => x >= 0).map(String);
      return {
        type: 'choice',
        prompt: `Hitung pengurangan berikut:`,
        speech: `Berapa ${a} dikurangi ${b}?`,
        visual: `${a} - ${b} = ?`,
        visualSequence: true,
        options: uniqueOptions(String(ans), pool, 4).map((n) => ({ value: n, label: n })),
        answer: String(ans)
      };
    } else if (variant === 2) {
      const a = Math.floor(Math.random() * 4) + 2;
      const b = Math.floor(Math.random() * 5) + 2;
      const ans = a * b;
      const pool = [ans - 2, ans + 2, ans + a, a + b].filter((x) => x !== ans).map(String);
      return {
        type: 'choice',
        prompt: `Perkalian dasar (penjumlahan berulang):`,
        speech: `Berapa ${a} dikali ${b}?`,
        visual: `${a} × ${b} = ?`,
        visualSequence: true,
        options: uniqueOptions(String(ans), pool, 4).map((n) => ({ value: n, label: n })),
        answer: String(ans)
      };
    }
    const a = Math.floor(Math.random() * 15) + 5;
    const ans = Math.floor(Math.random() * 15) + 4;
    const total = a + ans;
    const pool = [ans - 1, ans + 1, ans + 2, total].map(String);
    return {
      type: 'choice',
      prompt: `Angka berapa yang tepat?`,
      speech: `${a} ditambah berapa menjadi ${total}?`,
      visual: `${a} + ? = ${total}`,
      visualSequence: true,
      options: uniqueOptions(String(ans), pool, 4).map((n) => ({ value: n, label: n })),
      answer: String(ans)
    };
  }

  if (ageMode === 'age_8_9') {
    const variant = Math.floor(Math.random() * 4);
    if (variant === 0) {
      const a = Math.floor(Math.random() * 8) + 3;
      const b = Math.floor(Math.random() * 8) + 3;
      const ans = a * b;
      const pool = [ans - a, ans + a, ans - 2, ans + 4].filter((x) => x > 0 && x !== ans).map(String);
      return {
        type: 'choice',
        prompt: `Berapa hasil perkalian ini?`,
        speech: `Berapa ${a} dikali ${b}?`,
        visual: `${a} × ${b} = ?`,
        visualSequence: true,
        options: uniqueOptions(String(ans), pool, 4).map((n) => ({ value: n, label: n })),
        answer: String(ans)
      };
    } else if (variant === 1) {
      const b = Math.floor(Math.random() * 8) + 2;
      const ans = Math.floor(Math.random() * 9) + 2;
      const a = b * ans;
      const pool = [ans - 1, ans + 1, ans + 2, ans + 3].filter((x) => x > 0).map(String);
      return {
        type: 'choice',
        prompt: `Berapa hasil pembagian ini?`,
        speech: `Berapa ${a} dibagi ${b}?`,
        visual: `${a} ÷ ${b} = ?`,
        visualSequence: true,
        options: uniqueOptions(String(ans), pool, 4).map((n) => ({ value: n, label: n })),
        answer: String(ans)
      };
    } else if (variant === 2) {
      const s = Math.floor(Math.random() * 9) + 3;
      const ans = s * 4;
      const pool = [s * 2, s * s, ans + 4, ans - 4].filter((x) => x !== ans).map(String);
      return {
        type: 'choice',
        prompt: `Sebuah persegi punya sisi ${s} cm. Berapa KELILING-nya?`,
        speech: `Sebuah persegi bersisi ${s} sentimeter, berapa kelilingnya?`,
        visual: `⬜ sisi = ${s} cm`,
        visualSequence: true,
        options: uniqueOptions(String(ans), pool, 4).map((n) => ({ value: n, label: `${n} cm` })),
        answer: String(ans)
      };
    }
    const a = Math.floor(Math.random() * 10) + 5;
    const b = Math.floor(Math.random() * 5) + 2;
    const c = Math.floor(Math.random() * 5) + 2;
    const ans = a + b * c;
    const pool = [(a + b) * c, ans + 2, ans - 2, ans + 5].filter((x) => x !== ans).map(String);
    return {
      type: 'choice',
      prompt: `Hitung operasi campuran (ingat perkalian dulu!):`,
      speech: `Berapa ${a} ditambah ${b} dikali ${c}?`,
      visual: `${a} + ${b} × ${c} = ?`,
      visualSequence: true,
      options: uniqueOptions(String(ans), pool, 4).map((n) => ({ value: n, label: n })),
      answer: String(ans)
    };
  }

  // age_10_plus (10+ Tahun)
  const variant = Math.floor(Math.random() * 4);
  if (variant === 0) {
    // Simple Algebra: a*x + b = c
    const x = Math.floor(Math.random() * 9) + 2;
    const a = Math.floor(Math.random() * 4) + 2;
    const b = Math.floor(Math.random() * 10) + 1;
    const c = a * x + b;
    const pool = [x - 1, x + 1, x + 2, x + 3].filter((v) => v > 0 && v !== x).map(String);
    return {
      type: 'choice',
      prompt: `Aljabar Dasar: Carilah nilai x!`,
      speech: `Jika ${a} x ditambah ${b} sama dengan ${c}, berapa nilai x?`,
      visual: `${a}x + ${b} = ${c}`,
      visualSequence: true,
      options: uniqueOptions(String(x), pool, 4).map((n) => ({ value: n, label: `x = ${n}` })),
      answer: String(x)
    };
  } else if (variant === 1) {
    // Percentage
    const pct = pickRandom([10, 20, 25, 50]);
    const base = pickRandom([40, 60, 80, 100, 120, 200]);
    const ans = (pct / 100) * base;
    const pool = [ans + 5, ans + 10, ans - 5, ans * 2].filter((v) => v > 0 && v !== ans).map(String);
    return {
      type: 'choice',
      prompt: `Berapa ${pct}% dari ${base}?`,
      speech: `Berapa ${pct} persen dari ${base}?`,
      visual: `${pct}% × ${base} = ?`,
      visualSequence: true,
      options: uniqueOptions(String(ans), pool, 4).map((n) => ({ value: n, label: n })),
      answer: String(ans)
    };
  } else if (variant === 2) {
    // Area of rectangle
    const p = Math.floor(Math.random() * 9) + 5;
    const l = Math.floor(Math.random() * 6) + 3;
    const ans = p * l;
    const pool = [2 * (p + l), ans + 4, ans - 4, ans + p].filter((v) => v !== ans).map(String);
    return {
      type: 'choice',
      prompt: `Persegi panjang berukuran ${p} cm × ${l} cm. Berapa LUAS-nya?`,
      speech: `Berapa luas persegi panjang ${p} kali ${l} sentimeter?`,
      visual: `▭ ${p} × ${l} cm`,
      visualSequence: true,
      options: uniqueOptions(String(ans), pool, 4).map((n) => ({ value: n, label: `${n} cm²` })),
      answer: String(ans)
    };
  }
  // Mixed brackets
  const a = Math.floor(Math.random() * 8) + 2;
  const b = Math.floor(Math.random() * 8) + 2;
  const c = Math.floor(Math.random() * 5) + 2;
  const d = Math.floor(Math.random() * 10) + 1;
  const ans = (a + b) * c - d;
  const pool = [a + b * c - d, ans + 4, ans - 3, ans + 10].filter((v) => v !== ans).map(String);
  return {
    type: 'choice',
    prompt: `Hitung operasi campuran dengan tanda kurung:`,
    speech: `Berapa dalam kurung ${a} tambah ${b} dikali ${c} dikurangi ${d}?`,
    visual: `(${a} + ${b}) × ${c} - ${d} = ?`,
    visualSequence: true,
    options: uniqueOptions(String(ans), pool, 4).map((n) => ({ value: n, label: n })),
    answer: String(ans)
  };
}

// ============================================================
// 5. BELAJAR MENULIS TEMPLATES
// ============================================================
export function getWritingItems(ageMode) {
  if (ageMode === 'age_1_2') {
    return [
      { id: 'circle', label: '⭕', name: 'Lingkaran', kind: 'shape' },
      { id: 'line-v', label: '|', name: 'Garis Lurus', kind: 'shape' },
      { id: 'line-h', label: '—', name: 'Garis Tidur', kind: 'shape' },
      { id: 'A', label: 'A', name: 'Huruf A', kind: 'char' },
      { id: 'I', label: 'I', name: 'Huruf I', kind: 'char' },
      { id: 'U', label: 'U', name: 'Huruf U', kind: 'char' },
      { id: 'O', label: 'O', name: 'Huruf O', kind: 'char' },
      { id: '1', label: '1', name: 'Angka 1', kind: 'char' },
      { id: '2', label: '2', name: 'Angka 2', kind: 'char' },
      { id: '3', label: '3', name: 'Angka 3', kind: 'char' }
    ];
  }

  if (ageMode === 'age_3_4') {
    return [
      { id: 'circle', label: '⭕', name: 'Lingkaran', kind: 'shape' },
      { id: 'triangle', label: '△', name: 'Segitiga', kind: 'shape' },
      { id: 'line-v', label: '|', name: 'Garis Lurus', kind: 'shape' },
      ...['A', 'B', 'C', 'D', 'E', 'I', 'K', 'M', 'O', 'S', 'U'].map((l) => ({
        id: l, label: l, name: `Huruf ${l}`, kind: 'char'
      })),
      ...['1', '2', '3', '4', '5', '6', '7', '8', '9', '10'].map((n) => ({
        id: n, label: n, name: `Angka ${n}`, kind: 'char'
      }))
    ];
  }

  if (ageMode === 'age_4_5') {
    const upper = ALPHABET_DATA.map((a) => ({ id: a.letter, label: a.letter, name: `Huruf ${a.letter} (${a.word})`, kind: 'char' }));
    const nums = ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9'].map((n) => ({ id: n, label: n, name: `Angka ${n}`, kind: 'char' }));
    const words = ['IBU', 'AKU', 'BOLA', 'SAPI', 'ROTI'].map((w) => ({ id: w, label: w, name: `Kata ${w}`, kind: 'word' }));
    return [...upper, ...nums, ...words];
  }

  if (ageMode === 'age_6_7') {
    const words = ['SEKOLAH', 'PELANGI', 'BINTANG', 'KELINCI', 'MEMBACA', 'BELAJAR', 'KUCING', 'PESAWAT'].map((w) => ({
      id: w, label: w, name: `Kata ${w}`, kind: 'word'
    }));
    const lower = ALPHABET_DATA.map((a) => ({ id: a.lower, label: a.lower, name: `Huruf Kecil ${a.lower}`, kind: 'char' }));
    return [...words, ...lower];
  }

  if (ageMode === 'age_8_9') {
    return ['ALGORITMA', 'KOMPUTER', 'GALAKSI', 'INDONESIA', 'MATEMATIKA', 'SAINS', 'PLANET', 'ROBOTIK'].map((w) => ({
      id: w, label: w, name: `Kata ${w}`, kind: 'word'
    }));
  }

  // age_10_plus
  return ['JAVASCRIPT', 'VARIABEL', 'DATABASE', 'EKOSISTEM', 'GRAVITASI', 'ENERGI', 'TEKNOLOGI', 'PROGRAM'].map((w) => ({
    id: w, label: w, name: `Istilah ${w}`, kind: 'word'
  }));
}

// ============================================================
// 6. CODING & LOGIKA GENERATOR
// ============================================================
const CODING_THEMES = [
  { hero: '🐰', target: '🥕', obstacle: '🪨', name: 'Kiko Kelinci', goalName: 'Wortel' },
  { hero: '🤖', target: '🔋', obstacle: '⚡', name: 'Robo Pintar', goalName: 'Baterai' },
  { hero: '🚀', target: '🪐', obstacle: '☄️', name: 'Roket', goalName: 'Planet' },
  { hero: '🐝', target: '🌸', obstacle: '🕸️', name: 'Lebah', goalName: 'Bunga' },
  { hero: '🐱', target: '🐟', obstacle: '🌵', name: 'Mpus', goalName: 'Ikan' }
];

export function generateCodingLevel(ageMode, levelNum = 1) {
  const theme = CODING_THEMES[(levelNum - 1) % CODING_THEMES.length];

  // For older kids & school/university levels, alternate between Maze Programming and Coding Logic Quizzes!
  if ((ageMode === 'age_6_7' || ageMode === 'age_8_9' || ageMode === 'age_10_plus' || ageMode.startsWith('level_')) && levelNum % 2 === 0) {
    if (ageMode.startsWith('level_')) {
      const adv = generateAdvancedQuestion(ageMode, 'coding');
      return {
        mode: 'logic-quiz',
        prompt: adv.prompt,
        speech: adv.speech,
        visual: adv.visual,
        options: adv.options.map((o) => o.label),
        answer: adv.answer
      };
    }
    if (ageMode === 'age_6_7') {
      const steps = pickRandom([
        { seq: ['⬆️', '➡️', '⬆️', '➡️'], q: 'Jika Robot mulai dari bawah, ke arah mana langkah ke-2?', ans: '➡️ Kanan', opts: ['➡️ Kanan', '⬆️ Atas', '⬅️ Kiri', '⬇️ Bawah'] },
        { seq: ['🤖', '🔋', '🤖', '🔋', '🤖'], q: 'Simbol apa yang muncul berikutnya?', ans: '🔋', opts: ['🔋', '🤖', '🚀', '⭐'] },
        { seq: ['JIKA hujan', 'MAKA pakai...'], q: 'Lengkapi logika If-Then:', ans: 'Payung ☂️', opts: ['Payung ☂️', 'Kacamata Hitam 😎', 'Baju Renang 🏊', 'Sepatu Roda 🛼'] }
      ]);
      return {
        mode: 'logic-quiz',
        prompt: steps.q,
        speech: steps.q,
        visual: steps.seq.join('  '),
        options: shuffle(steps.opts),
        answer: steps.ans
      };
    }

    if (ageMode === 'age_8_9') {
      const a = Math.floor(Math.random() * 5) + 2;
      const b = Math.floor(Math.random() * 5) + 2;
      const variant = Math.random() < 0.5 ? 0 : 1;
      if (variant === 0) {
        const ans = a + b;
        return {
          mode: 'logic-quiz',
          prompt: `Berapa nilai akhir variabel "skor"?`,
          speech: `Berapa nilai akhir variabel skor?`,
          visual: `skor = ${a}\nskor = skor + ${b}`,
          options: uniqueOptions(String(ans), [String(ans + 1), String(ans - 1), String(a * b), String(b)], 4),
          answer: String(ans)
        };
      }
      const ans = a * 3;
      return {
        mode: 'logic-quiz',
        prompt: `Perulangan (Loop): Berapa nilai "total" setelah loop selesai?`,
        speech: `Berapa nilai total setelah perulangan selesai?`,
        visual: `total = 0\nULANGI 3 kali:\n  total = total + ${a}`,
        options: uniqueOptions(String(ans), [String(a), String(a * 2), String(a + 3), String(ans + 2)], 4),
        answer: String(ans)
      };
    }

    // age_10_plus: Binary, Boolean, Loop tracing
    const variant = Math.floor(Math.random() * 3);
    if (variant === 0) {
      const dec = Math.floor(Math.random() * 13) + 2; // 2..14
      const bin = dec.toString(2).padStart(4, '0');
      return {
        mode: 'logic-quiz',
        prompt: `Bilangan Biner: Berapa nilai desimal dari biner "${bin}"?`,
        speech: `Berapa nilai desimal dari bilangan biner ${bin}?`,
        visual: `💻 Biner: ${bin}`,
        options: uniqueOptions(String(dec), [String(dec + 1), String(dec - 1), String(dec + 2), String(dec + 4)], 4),
        answer: String(dec)
      };
    } else if (variant === 1) {
      const boolQ = pickRandom([
        { code: '(5 > 3) DAN (2 > 8)', ans: 'SALAH (False)', opts: ['BENAR (True)', 'SALAH (False)'] },
        { code: '(5 > 3) ATAU (2 > 8)', ans: 'BENAR (True)', opts: ['BENAR (True)', 'SALAH (False)'] },
        { code: 'BUKAN (10 == 10)', ans: 'SALAH (False)', opts: ['BENAR (True)', 'SALAH (False)'] },
        { code: '(4 + 4 == 8) DAN (9 > 2)', ans: 'BENAR (True)', opts: ['BENAR (True)', 'SALAH (False)'] }
      ]);
      return {
        mode: 'logic-quiz',
        prompt: `Logika Boolean: Apa hasil dari ekspresi berikut?`,
        speech: `Apa hasil logika boolean ini?`,
        visual: boolQ.code,
        options: boolQ.opts,
        answer: boolQ.ans
      };
    }
    const x = Math.floor(Math.random() * 4) + 2;
    const ans = x * 4 + 2;
    return {
      mode: 'logic-quiz',
      prompt: `Tracing Algoritma: Berapa nilai akhir "hasil"?`,
      speech: `Berapa nilai akhir variabel hasil?`,
      visual: `hasil = 2\nULANGI 4 kali:\n  hasil = hasil + ${x}`,
      options: uniqueOptions(String(ans), [String(x * 4), String(ans + 2), String(ans - 2), String(x + 6)], 4),
      answer: String(ans)
    };
  }

  // Pattern puzzle for very young ages on even levels
  if ((ageMode === 'age_1_2' || ageMode === 'age_3_4') && levelNum % 2 === 0) {
    const emojis = ['🍎', '🍌', '🍇', '🍓', '🚗', '🚀', '⭐', '🌸'];
    const a = pickRandom(emojis);
    let b = pickRandom(emojis);
    if (b === a) b = emojis[(emojis.indexOf(a) + 1) % emojis.length];
    const c = emojis[(emojis.indexOf(b) + 1) % emojis.length];
    return {
      mode: 'pattern',
      prompt: 'Lanjutkan pola gambar ini!',
      speech: 'Gambar apa yang berikutnya?',
      seq: [a, b, a, '?'],
      options: ageMode === 'age_1_2' ? shuffle([a, b]) : shuffle([a, b, c]),
      answer: b
    };
  }

  // Grid Maze Sizing by Age Group
  const size =
    ageMode === 'age_1_2' ? 3 :
    ageMode === 'age_3_4' ? 3 :
    ageMode === 'age_4_5' ? 4 :
    ageMode === 'age_6_7' ? 5 : 6;

  const start = { r: size - 1, c: 0 };
  const goal =
    ageMode === 'age_1_2'
      ? pickRandom([{ r: 1, c: 0 }, { r: 2, c: 1 }, { r: 1, c: 1 }])
      : {
          r: Math.floor(Math.random() * Math.max(1, Math.floor(size / 2))),
          c: Math.floor(Math.random() * Math.max(1, Math.floor(size / 2))) + Math.floor(size / 2)
        };

  // Carve guaranteed solvable path
  const path = new Set([`${start.r},${start.c}`]);
  let curr = { ...start };
  while (curr.r !== goal.r || curr.c !== goal.c) {
    const moves = [];
    if (curr.r > goal.r) moves.push({ r: curr.r - 1, c: curr.c });
    if (curr.c < goal.c) moves.push({ r: curr.r, c: curr.c + 1 });
    curr = pickRandom(moves);
    path.add(`${curr.r},${curr.c}`);
  }

  const maxObs =
    ageMode === 'age_1_2' ? 0 :
    ageMode === 'age_3_4' ? 1 :
    ageMode === 'age_4_5' ? 3 :
    ageMode === 'age_6_7' ? 5 : 7;

  const obstacles = [];
  let tries = 0;
  while (obstacles.length < maxObs && tries < 40) {
    tries++;
    const r = Math.floor(Math.random() * size);
    const c = Math.floor(Math.random() * size);
    const key = `${r},${c}`;
    if (!path.has(key) && !obstacles.some((o) => o.r === r && o.c === c)) {
      obstacles.push({ r, c });
    }
  }

  const pathArr = [...path].filter((k) => k !== `${start.r},${start.c}` && k !== `${goal.r},${goal.c}`);
  const starKey = ageMode !== 'age_1_2' && pathArr.length > 0 ? pickRandom(pathArr) : null;
  const stars = starKey ? [{ r: Number(starKey.split(',')[0]), c: Number(starKey.split(',')[1]) }] : [];

  return {
    mode: 'maze',
    size,
    theme,
    start,
    goal,
    obstacles,
    stars,
    maxSteps: size * 3,
    allowLoop: ageMode !== 'age_1_2' && ageMode !== 'age_3_4'
  };
}
