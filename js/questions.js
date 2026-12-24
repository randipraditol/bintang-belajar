// Rich Question Bank + Procedural Generators for Ages 2.5 (toddler) and 5.5 (preschool)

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
  { word: 'APEL', syllables: ['A', 'PEL'], emoji: '🍎', category: 'buah' },
  { word: 'JERUK', syllables: ['JE', 'RUK'], emoji: '🍊', category: 'buah' },
  { word: 'PISANG', syllables: ['PI', 'SANG'], emoji: '🍌', category: 'buah' },
  { word: 'MANGGA', syllables: ['MANG', 'GA'], emoji: '🥭', category: 'buah' },
  { word: 'NANAS', syllables: ['NA', 'NAS'], emoji: '🍍', category: 'buah' },
  { word: 'ANGGUR', syllables: ['ANG', 'GUR'], emoji: '🍇', category: 'buah' },
  { word: 'MELON', syllables: ['ME', 'LON'], emoji: '🍈', category: 'buah' },
  { word: 'ROTI', syllables: ['RO', 'TI'], emoji: '🍞', category: 'makanan' },
  { word: 'SUSU', syllables: ['SU', 'SU'], emoji: '🥛', category: 'makanan' },
  { word: 'NASI', syllables: ['NA', 'SI'], emoji: '🍚', category: 'makanan' },
  { word: 'KEJU', syllables: ['KE', 'JU'], emoji: '🧀', category: 'makanan' },
  { word: 'KUE', syllables: ['KU', 'E'], emoji: '🍰', category: 'makanan' },
  { word: 'MATA', syllables: ['MA', 'TA'], emoji: '👀', category: 'tubuh' },
  { word: 'GIGI', syllables: ['GI', 'GI'], emoji: '🦷', category: 'tubuh' },
  { word: 'KAKI', syllables: ['KA', 'KI'], emoji: '🦶', category: 'tubuh' },
  { word: 'TANGAN', syllables: ['TA', 'NGAN'], emoji: '✋', category: 'tubuh' },
  { word: 'MOBIL', syllables: ['MO', 'BIL'], emoji: '🚗', category: 'kendaraan' },
  { word: 'KAPAL', syllables: ['KA', 'PAL'], emoji: '🚢', category: 'kendaraan' },
  { word: 'KERETA', syllables: ['KE', 'RE', 'TA'], emoji: '🚂', category: 'kendaraan' },
  { word: 'SEPEDA', syllables: ['SE', 'PE', 'DA'], emoji: '🚲', category: 'kendaraan' },
  { word: 'ROKET', syllables: ['RO', 'KET'], emoji: '🚀', category: 'kendaraan' },
  { word: 'RUMAH', syllables: ['RU', 'MAH'], emoji: '🏠', category: 'alam' },
  { word: 'POHON', syllables: ['PO', 'HON'], emoji: '🌳', category: 'alam' },
  { word: 'BUNGA', syllables: ['BUN', 'GA'], emoji: '🌸', category: 'alam' },
  { word: 'BULAN', syllables: ['BU', 'LAN'], emoji: '🌙', category: 'alam' },
  { word: 'BINTANG', syllables: ['BIN', 'TANG'], emoji: '⭐', category: 'alam' },
  { word: 'AWAN', syllables: ['A', 'WAN'], emoji: '☁️', category: 'alam' },
  { word: 'HUJAN', syllables: ['HU', 'JAN'], emoji: '🌧️', category: 'alam' }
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
  const item = pickRandom(ALPHABET_DATA);
  const allLetters = ALPHABET_DATA.map((a) => a.letter);

  if (ageMode === 'toddler') {
    const variant = Math.floor(Math.random() * 3);
    if (variant === 0) {
      // Tap the requested letter
      const opts = uniqueOptions(item.letter, allLetters, 3);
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
      // Picture -> Starting letter
      const opts = uniqueOptions(item.letter, allLetters, 3);
      return {
        type: 'choice',
        prompt: `${item.word} dimulai huruf apa?`,
        speech: `${item.word} dimulai dengan huruf apa?`,
        visual: item.emoji,
        visualSub: item.word,
        options: opts.map((l) => ({ value: l, label: l })),
        answer: item.letter
      };
    } else {
      // Match the exact big letter
      const opts = uniqueOptions(item.letter, allLetters, 3);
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
  }

  // Preschool (5.5 tahun)
  const variant = Math.floor(Math.random() * 4);
  if (variant === 0) {
    // Uppercase -> Lowercase
    const confusable = { B: ['d', 'p', 'q'], D: ['b', 'p', 'q'], P: ['b', 'd', 'q'], Q: ['p', 'b', 'g'], M: ['w', 'n', 'u'], W: ['m', 'v', 'n'] };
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
    // Missing letter in sequence
    const idx = Math.floor(Math.random() * (ALPHABET_DATA.length - 3));
    const seq = [ALPHABET_DATA[idx].letter, ALPHABET_DATA[idx + 1].letter, ALPHABET_DATA[idx + 2].letter, ALPHABET_DATA[idx + 3].letter];
    const hideIdx = Math.random() < 0.5 ? 1 : 2;
    const answer = seq[hideIdx];
    seq[hideIdx] = '?';
    const opts = uniqueOptions(answer, allLetters, 4);
    return {
      type: 'choice',
      prompt: `Huruf apa yang hilang?`,
      speech: `Huruf apa yang hilang dalam urutan ${seq.join(', ')}?`,
      visual: seq.join('  '),
      visualSequence: true,
      options: opts.map((l) => ({ value: l, label: l })),
      answer
    };
  } else if (variant === 2) {
    // Vowel vs Consonant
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
  } else {
    // Starting letter of picture (no word shown!)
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
}

// ============================================================
// 2. MENGENAL ANGKA GENERATOR
// ============================================================
export function generateNumberQuestion(ageMode) {
  if (ageMode === 'toddler') {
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
      const count = Math.floor(Math.random() * 5) + 1;
      const obj = pickRandom(COUNTING_EMOJIS);
      const opts = uniqueOptions(String(count), ['1', '2', '3', '4', '5'], 3);
      return {
        type: 'choice',
        prompt: `Ada berapa ${obj.name}?`,
        speech: `Hitung yuk! Ada berapa ${obj.name}?`,
        visualCount: { emoji: obj.emoji, count },
        options: opts.map((n) => ({ value: n, label: n })),
        answer: String(count)
      };
    } else {
      const opts = uniqueOptions(String(num), pool, 3);
      return {
        type: 'choice',
        prompt: `Cari angka yang sama!`,
        speech: `Cari angka yang sama dengan ${NUMBER_WORDS_ID[num]}`,
        visual: String(num),
        visualBigText: true,
        options: opts.map((n) => ({ value: n, label: n })),
        answer: String(num)
      };
    }
  }

  // Preschool (5.5 tahun): 1-100
  const variant = Math.floor(Math.random() * 4);
  if (variant === 0) {
    // Before / After
    const base = Math.floor(Math.random() * 88) + 10;
    const isAfter = Math.random() < 0.5;
    const ans = isAfter ? base + 1 : base - 1;
    const pool = [ans - 2, ans - 1, ans + 1, ans + 2, ans + 10, base].filter((x) => x >= 0 && x !== ans).map(String);
    const opts = uniqueOptions(String(ans), pool, 4);
    return {
      type: 'choice',
      prompt: isAfter ? `Angka SETELAH ${base} adalah...` : `Angka SEBELUM ${base} adalah...`,
      speech: isAfter ? `Angka setelah ${base} adalah?` : `Angka sebelum ${base} adalah?`,
      visual: isAfter ? `${base} ➡️ ?` : `? ⬅️ ${base}`,
      visualSequence: true,
      options: opts.map((n) => ({ value: n, label: n })),
      answer: String(ans)
    };
  } else if (variant === 1) {
    // Greater / Smaller comparison
    const a = Math.floor(Math.random() * 80) + 10;
    let b = Math.floor(Math.random() * 80) + 10;
    if (b === a) b = a + 7;
    const askBigger = Math.random() < 0.5;
    const ans = askBigger ? Math.max(a, b) : Math.min(a, b);
    return {
      type: 'choice',
      prompt: askBigger ? `Mana angka yang LEBIH BESAR?` : `Mana angka yang LEBIH KECIL?`,
      speech: askBigger ? `Mana angka yang lebih besar?` : `Mana angka yang lebih kecil?`,
      visual: '⚖️',
      options: shuffle([
        { value: String(a), label: String(a) },
        { value: String(b), label: String(b) }
      ]),
      answer: String(ans)
    };
  } else if (variant === 2) {
    // Count 6-14 objects
    const count = Math.floor(Math.random() * 9) + 6;
    const obj = pickRandom(COUNTING_EMOJIS);
    const pool = [count - 2, count - 1, count + 1, count + 2, count + 3].map(String);
    const opts = uniqueOptions(String(count), pool, 4);
    return {
      type: 'choice',
      prompt: `Hitung ada berapa ${obj.name}!`,
      speech: `Hitung ada berapa ${obj.name}?`,
      visualCount: { emoji: obj.emoji, count },
      options: opts.map((n) => ({ value: n, label: n })),
      answer: String(count)
    };
  } else {
    // Sequence pattern (e.g. +2, +5, +10)
    const step = pickRandom([1, 2, 5, 10]);
    const start = step === 10 ? (Math.floor(Math.random() * 5) + 1) * 10 : Math.floor(Math.random() * 10) + 1;
    const seq = [start, start + step, start + step * 2, start + step * 3];
    const hideIdx = Math.random() < 0.5 ? 2 : 3;
    const ans = seq[hideIdx];
    seq[hideIdx] = '?';
    const pool = [ans - step, ans + step, ans + 1, ans - 1, ans + 2].filter((x) => x > 0 && x !== ans).map(String);
    const opts = uniqueOptions(String(ans), pool, 4);
    return {
      type: 'choice',
      prompt: `Lengkapi urutan angka:`,
      speech: `Angka berapa yang melengkapi urutan ini?`,
      visual: seq.join(', '),
      visualSequence: true,
      options: opts.map((n) => ({ value: n, label: n })),
      answer: String(ans)
    };
  }
}

// ============================================================
// 3. BELAJAR MEMBACA GENERATOR
// ============================================================
export function generateReadingQuestion(ageMode) {
  const item = pickRandom(WORDS_BANK);
  const others = shuffle(WORDS_BANK.filter((w) => w.word !== item.word));

  if (ageMode === 'toddler') {
    const variant = Math.random() < 0.5 ? 0 : 1;
    if (variant === 0) {
      // Hear word -> Tap matching picture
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
    } else {
      // See picture -> Tap matching word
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
  }

  // Preschool (5.5 tahun)
  const variant = Math.floor(Math.random() * 4);
  if (variant === 0) {
    // Syllable Builder! Tap syllables in order
    const distractors = shuffle(
      WORDS_BANK.filter((w) => w.word !== item.word).flatMap((w) => w.syllables)
    ).filter((s) => !item.syllables.includes(s)).slice(0, 2);

    const tiles = shuffle([...item.syllables, ...distractors]);
    return {
      type: 'syllable-builder',
      prompt: `Susun suku kata menjadi "${item.word}"`,
      speech: `Susun suku kata untuk gambar ${item.word.toLowerCase()}`,
      visual: item.emoji,
      targetWord: item.word,
      targetSyllables: item.syllables,
      tiles
    };
  } else if (variant === 1) {
    // Missing letter in word
    const letters = item.word.split('');
    const hideIdx = Math.floor(Math.random() * letters.length);
    const ans = letters[hideIdx];
    letters[hideIdx] = '_';
    const pool = ['A', 'I', 'U', 'E', 'O', 'B', 'K', 'M', 'S', 'R', 'T', 'P'];
    const opts = uniqueOptions(ans, pool, 4);
    return {
      type: 'choice',
      prompt: `Lengkapi huruf yang hilang!`,
      speech: `Lengkapi kata ${item.word.toLowerCase()}`,
      visual: item.emoji,
      visualSub: letters.join(' '),
      options: opts.map((l) => ({ value: l, label: l })),
      answer: ans
    };
  } else if (variant === 2) {
    // Read word (no emoji!) -> Pick picture
    const opts = shuffle([item, others[0], others[1], others[2]]);
    return {
      type: 'choice',
      prompt: `Baca kata ini, lalu pilih gambarnya:`,
      speech: `Baca kata ini dan pilih gambar yang tepat`,
      visual: item.syllables.join(' - '),
      visualSequence: true,
      options: opts.map((o) => ({ value: o.word, label: o.emoji, isEmojiOption: true })),
      answer: item.word
    };
  } else {
    // First syllable match
    const firstSyl = item.syllables[0];
    const pool = WORDS_BANK.filter((w) => w.syllables[0] !== firstSyl).map((w) => w.syllables[0]);
    const opts = uniqueOptions(firstSyl, pool, 4);
    return {
      type: 'choice',
      prompt: `"${item.word}" diawali suku kata apa?`,
      speech: `Kata ${item.word.toLowerCase()} diawali suku kata apa?`,
      visual: item.emoji,
      options: opts.map((s) => ({ value: s, label: s })),
      answer: firstSyl
    };
  }
}

// ============================================================
// 4. BERHITUNG GENERATOR
// ============================================================
export function generateMathQuestion(ageMode) {
  if (ageMode === 'toddler') {
    const variant = Math.floor(Math.random() * 3);
    const obj = pickRandom(COUNTING_EMOJIS);

    if (variant === 0) {
      // Count 1-5
      const count = Math.floor(Math.random() * 5) + 1;
      const opts = uniqueOptions(String(count), ['1', '2', '3', '4', '5'], 3);
      return {
        type: 'choice',
        prompt: `Hitung ada berapa ${obj.name}?`,
        speech: `Ayo hitung ada berapa ${obj.name}?`,
        visualCount: { emoji: obj.emoji, count },
        options: opts.map((n) => ({ value: n, label: n })),
        answer: String(count)
      };
    } else if (variant === 1) {
      // Simple addition within 5
      const a = Math.floor(Math.random() * 3) + 1;
      const b = Math.floor(Math.random() * 2) + 1;
      const sum = a + b;
      const opts = uniqueOptions(String(sum), ['1', '2', '3', '4', '5'], 3);
      return {
        type: 'choice',
        prompt: `${a} + ${b} = berapa ya?`,
        speech: `${NUMBER_WORDS_ID[a]} ${obj.name} ditambah ${NUMBER_WORDS_ID[b]} ${obj.name} jadi berapa?`,
        visualEquation: { emoji: obj.emoji, a, op: '+', b },
        options: opts.map((n) => ({ value: n, label: n })),
        answer: String(sum)
      };
    } else {
      // Which group has MORE?
      const a = Math.floor(Math.random() * 4) + 1;
      let b = Math.floor(Math.random() * 4) + 1;
      if (b === a) b = a === 4 ? 2 : a + 1;
      const ans = Math.max(a, b);
      return {
        type: 'choice',
        prompt: `Mana yang LEBIH BANYAK?`,
        speech: `Mana ${obj.name} yang lebih banyak?`,
        visual: '🤔',
        options: shuffle([
          { value: String(a), label: obj.emoji.repeat(a), subLabel: `${a} ${obj.name}` },
          { value: String(b), label: obj.emoji.repeat(b), subLabel: `${b} ${obj.name}` }
        ]),
        answer: String(ans)
      };
    }
  }

  // Preschool (5.5 tahun)
  const variant = Math.floor(Math.random() * 4);
  const obj = pickRandom(COUNTING_EMOJIS);

  if (variant === 0) {
    // Addition up to 20
    const a = Math.floor(Math.random() * 10) + 1;
    const b = Math.floor(Math.random() * 10) + 1;
    const ans = a + b;
    const pool = [ans - 2, ans - 1, ans + 1, ans + 2, ans + 3].filter((x) => x > 0 && x !== ans).map(String);
    const opts = uniqueOptions(String(ans), pool, 4);
    return {
      type: 'choice',
      prompt: `Berapa hasil penjumlahan ini?`,
      speech: `Berapa ${a} ditambah ${b}?`,
      visualEquation: a <= 6 && b <= 6 ? { emoji: obj.emoji, a, op: '+', b } : null,
      visual: a > 6 || b > 6 ? `${a} + ${b} = ?` : null,
      visualSequence: true,
      options: opts.map((n) => ({ value: n, label: n })),
      answer: String(ans)
    };
  } else if (variant === 1) {
    // Subtraction within 20
    const b = Math.floor(Math.random() * 8) + 1;
    const ans = Math.floor(Math.random() * 10) + 1;
    const a = ans + b;
    const pool = [ans - 2, ans - 1, ans + 1, ans + 2, ans + 3].filter((x) => x >= 0 && x !== ans).map(String);
    const opts = uniqueOptions(String(ans), pool, 4);
    return {
      type: 'choice',
      prompt: `Berapa hasil pengurangan ini?`,
      speech: `Berapa ${a} dikurangi ${b}?`,
      visual: `${a} - ${b} = ?`,
      visualSequence: true,
      options: opts.map((n) => ({ value: n, label: n })),
      answer: String(ans)
    };
  } else if (variant === 2) {
    // Indonesian Word Problems!
    const a = Math.floor(Math.random() * 7) + 2;
    const b = Math.floor(Math.random() * 5) + 1;
    const isAdd = Math.random() < 0.6;
    const ans = isAdd ? a + b : a - b;
    const names = ['Kakak', 'Adik', 'Budi', 'Siti', 'Rani'];
    const name = pickRandom(names);
    const text = isAdd
      ? `${name} punya ${a} ${obj.name} ${obj.emoji}. Ibu memberi ${b} ${obj.name} lagi. Berapa semuanya?`
      : `${name} punya ${a} ${obj.name} ${obj.emoji}. Lalu dimakan/diberikan ${b}. Sisa berapa sekarang?`;

    const pool = [ans - 1, ans + 1, ans + 2, ans + 3].filter((x) => x >= 0 && x !== ans).map(String);
    const opts = uniqueOptions(String(ans), pool, 4);
    return {
      type: 'choice',
      prompt: text,
      speech: text.replace(obj.emoji, ''),
      visual: obj.emoji,
      options: opts.map((n) => ({ value: n, label: n })),
      answer: String(ans)
    };
  } else {
    // Missing addend: e.g. 4 + ? = 9
    const a = Math.floor(Math.random() * 8) + 1;
    const ans = Math.floor(Math.random() * 8) + 1;
    const total = a + ans;
    const pool = [ans - 1, ans + 1, ans + 2, total].filter((x) => x > 0 && x !== ans).map(String);
    const opts = uniqueOptions(String(ans), pool, 4);
    return {
      type: 'choice',
      prompt: `Angka berapa yang tepat?`,
      speech: `${a} ditambah berapa supaya menjadi ${total}?`,
      visual: `${a} + ? = ${total}`,
      visualSequence: true,
      options: opts.map((n) => ({ value: n, label: n })),
      answer: String(ans)
    };
  }
}

// ============================================================
// 5. BELAJAR MENULIS TEMPLATES
// ============================================================
export function getWritingItems(ageMode) {
  if (ageMode === 'toddler') {
    return [
      { id: 'circle', label: '⭕', name: 'Lingkaran', kind: 'shape' },
      { id: 'line-v', label: '|', name: 'Garis Lurus', kind: 'shape' },
      { id: 'line-h', label: '—', name: 'Garis Tidur', kind: 'shape' },
      { id: 'triangle', label: '△', name: 'Segitiga', kind: 'shape' },
      { id: 'A', label: 'A', name: 'Huruf A', kind: 'char' },
      { id: 'I', label: 'I', name: 'Huruf I', kind: 'char' },
      { id: 'U', label: 'U', name: 'Huruf U', kind: 'char' },
      { id: 'E', label: 'E', name: 'Huruf E', kind: 'char' },
      { id: 'O', label: 'O', name: 'Huruf O', kind: 'char' },
      { id: 'B', label: 'B', name: 'Huruf B', kind: 'char' },
      { id: 'C', label: 'C', name: 'Huruf C', kind: 'char' },
      { id: 'S', label: 'S', name: 'Huruf S', kind: 'char' },
      { id: '1', label: '1', name: 'Angka 1', kind: 'char' },
      { id: '2', label: '2', name: 'Angka 2', kind: 'char' },
      { id: '3', label: '3', name: 'Angka 3', kind: 'char' },
      { id: '4', label: '4', name: 'Angka 4', kind: 'char' },
      { id: '5', label: '5', name: 'Angka 5', kind: 'char' }
    ];
  }

  const upper = ALPHABET_DATA.map((a) => ({
    id: a.letter,
    label: a.letter,
    name: `Huruf ${a.letter} (${a.word})`,
    kind: 'char'
  }));
  const nums = ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9'].map((n) => ({
    id: n,
    label: n,
    name: `Angka ${n}`,
    kind: 'char'
  }));
  const words = ['IBU', 'AKU', 'BOLA', 'SAPI', 'ROTI', 'MAMA'].map((w) => ({
    id: w,
    label: w,
    name: `Kata ${w}`,
    kind: 'word'
  }));
  return [...upper, ...nums, ...words];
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

  if (ageMode === 'toddler') {
    // 50% Pattern recognition, 50% Easy 3x3 grid maze (1-3 steps)
    if (levelNum % 2 === 1) {
      const size = 3;
      const start = { r: 2, c: 0 };
      const goals = [
        { r: 0, c: 0 },
        { r: 2, c: 2 },
        { r: 1, c: 1 },
        { r: 0, c: 1 }
      ];
      const goal = goals[levelNum % goals.length];
      const obstacles = goal.r === 0 && goal.c === 1 ? [{ r: 1, c: 0 }] : [];
      return {
        mode: 'maze',
        size,
        theme,
        start,
        goal,
        obstacles,
        stars: [],
        maxSteps: 6,
        allowLoop: false
      };
    } else {
      // Visual Pattern Puzzle
      const emojis = ['🍎', '🍌', '🍇', '🍓', '🚗', '🚀', '⭐', '🌸'];
      const a = pickRandom(emojis);
      let b = pickRandom(emojis);
      if (b === a) b = emojis[(emojis.indexOf(a) + 1) % emojis.length];
      const c = emojis[(emojis.indexOf(b) + 1) % emojis.length];
      const seq = [a, b, a, '?'];
      return {
        mode: 'pattern',
        prompt: 'Lanjutkan pola gambar ini!',
        speech: 'Gambar apa yang berikutnya?',
        seq,
        options: shuffle([a, b, c]),
        answer: b
      };
    }
  }

  // Preschool (5.5 tahun): 5x5 Solvable Maze Generator with obstacles & bonus stars!
  const size = 5;
  const start = { r: 4, c: 0 };
  // Randomize goal in top-right or top-middle area
  const goal = {
    r: Math.floor(Math.random() * 2),
    c: Math.floor(Math.random() * 2) + 3
  };

  // Carve a guaranteed valid path from start to goal
  const path = new Set(['4,0']);
  let curr = { ...start };
  while (curr.r !== goal.r || curr.c !== goal.c) {
    const moves = [];
    if (curr.r > goal.r) moves.push({ r: curr.r - 1, c: curr.c });
    if (curr.c < goal.c) moves.push({ r: curr.r, c: curr.c + 1 });
    curr = pickRandom(moves);
    path.add(`${curr.r},${curr.c}`);
  }

  // Place 3-5 obstacles NOT on the carved path
  const obstacles = [];
  const obstacleCount = Math.min(5, 2 + Math.floor(levelNum / 3));
  let tries = 0;
  while (obstacles.length < obstacleCount && tries < 30) {
    tries++;
    const r = Math.floor(Math.random() * size);
    const c = Math.floor(Math.random() * size);
    const key = `${r},${c}`;
    if (!path.has(key) && !obstacles.some((o) => o.r === r && o.c === c)) {
      obstacles.push({ r, c });
    }
  }

  // Place 1 bonus star on the carved path
  const pathArr = [...path].filter((k) => k !== '4,0' && k !== `${goal.r},${goal.c}`);
  const starKey = pathArr.length > 0 ? pickRandom(pathArr) : null;
  const stars = starKey
    ? [{ r: Number(starKey.split(',')[0]), c: Number(starKey.split(',')[1]) }]
    : [];

  return {
    mode: 'maze',
    size,
    theme,
    start,
    goal,
    obstacles,
    stars,
    maxSteps: 12,
    allowLoop: true
  };
}
