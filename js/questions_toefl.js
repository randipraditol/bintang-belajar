// Authentic TOEFL Question Banks: iBT, ITP, PBT, and Prediction

function shuffle(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function pickRandom(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

function toeflQ(prompt, visual, answer, distractors, extra = {}) {
  const opts = shuffle([answer, ...distractors.slice(0, 3)]);
  return {
    type: 'choice',
    prompt,
    speech: extra.speech || prompt,
    speechLang: 'en-US',
    visual,
    options: opts.map((o) => ({ value: o, label: o })),
    answer,
    ...extra
  };
}

// ============================================================
// SHARED TOEFL LISTENING (en-US Audio + Implied Meaning)
// ============================================================
const LISTENING_BANK = [
  {
    audio: 'Man: I thought the biology exam was going to be next Tuesday. Woman: Actually, Professor Smith moved it up by two days.',
    q: 'When will the biology exam take place?',
    ans: 'On Sunday / Two days earlier',
    dist: ['Next Tuesday', 'Two days later', 'Next month']
  },
  {
    audio: 'Woman: Are you going to the library tonight? Man: I would, if I did not have to finish my lab report first.',
    q: 'What does the man mean?',
    ans: 'He has to finish his lab report before going',
    dist: ['He is already at the library', 'He finished his lab report earlier', 'He never goes to the library']
  },
  {
    audio: 'Man: This coffee machine seems to be out of order again. Woman: You can say that again!',
    q: 'What does the woman mean?',
    ans: 'She completely agrees that it is broken',
    dist: ['She wants him to repeat the sentence', 'She knows how to fix the machine', 'She prefers drinking tea']
  },
  {
    audio: 'Woman: Could you lend me your notes from yesterday’s lecture? Man: Sorry, I was out sick yesterday.',
    q: 'Why can the man not help the woman?',
    ans: 'He missed the lecture because he was sick',
    dist: ['He lost his notebook', 'He does not want to share notes', 'The lecture was canceled']
  },
  {
    audio: 'Professor: Today we will examine how coral reefs adapt to rising ocean temperatures, a process known as thermal tolerance.',
    q: 'What is the main topic of the lecture?',
    ans: 'How coral reefs adapt to warmer oceans',
    dist: ['Deep sea fishing methods', 'Why ocean currents stop moving', 'How to build artificial islands']
  }
];

// ============================================================
// STRUCTURE (Incomplete Sentences)
// ============================================================
const STRUCTURE_BANK = [
  ['___ the heavy rain, the outdoor concert was postponed until Friday.', '🧩 Structure', 'Due to', ['Because', 'Although', 'Despite of']],
  ['Neither the director nor the managers ___ willing to sign the contract yesterday.', '🧩 Subject-Verb', 'were', ['was', 'is', 'has been']],
  ['The Hubble Space Telescope, ___ in 1990, has captured thousands of galaxies.', '🧩 Adjective Clause', 'launched', ['launching', 'was launched', 'which launched it']],
  ['Seldom ___ such an impressive performance by a rookie orchestra.', '🧩 Inversion', 'have we seen', ['we have seen', 'we saw', 'did we saw']],
  ['Photosynthesis is the process ___ green plants convert sunlight into chemical energy.', '🧩 Relative Pronoun', 'by which', ['which', 'that', 'for what']],
  ['Had the team arrived earlier, they ___ the entire presentation.', '🧩 Conditional Type 3', 'would not have missed', ['will not miss', 'did not miss', 'would not miss']],
  ['Not only ___ fluent in English, but she also speaks Mandarin.', '🧩 Correlative Conj.', 'is she', ['she is', 'she does', 'does she']]
];

// ============================================================
// WRITTEN EXPRESSION (Error Recognition)
// ============================================================
const WRITTEN_BANK = [
  [
    'Find the INCORRECT underlined part: "Each of the [A] students in the seminar [B] have submitted [C] their final [D] paper."',
    '🔍 Error Recognition',
    '[B] have submitted',
    ['[A] students', '[C] their final', '[D] paper']
  ],
  [
    'Find the INCORRECT underlined part: "The manager [A] asked that the report [B] is completed [C] before the meeting [D] starts."',
    '🔍 Subjunctive',
    '[B] is completed',
    ['[A] asked', '[C] before', '[D] starts']
  ],
  [
    'Find the INCORRECT underlined part: "Although [A] the weather was cold, [B] but they decided [C] to go hiking [D] in the mountains."',
    '🔍 Double Conjunction',
    '[B] but they',
    ['[A] the weather', '[C] to go hiking', '[D] in the mountains']
  ],
  [
    'Find the INCORRECT underlined part: "Copper, [A] along with silver and gold, [B] are classified as [C] a transition [D] metal."',
    '🔍 Subject-Verb',
    '[B] are classified',
    ['[A] along with', '[C] a transition', '[D] metal']
  ],
  [
    'Find the INCORRECT underlined part: "She enjoys [A] reading novels, [B] painting landscapes, and [C] to play [D] the violin."',
    '🔍 Parallelism',
    '[C] to play',
    ['[A] reading novels', '[B] painting landscapes', '[D] the violin']
  ]
];

// ============================================================
// READING COMPREHENSION
// ============================================================
const READING_BANK = [
  {
    passage: 'Geothermal energy harnesses heat stored beneath the Earth’s surface. Unlike solar or wind power, geothermal plants can generate electricity continuously regardless of weather conditions, making them a reliable baseload energy source.',
    q: 'According to the passage, what is a key advantage of geothermal energy over solar power?',
    ans: 'It can produce electricity continuously regardless of weather',
    dist: ['It is completely free to build', 'It only works in desert regions', 'It produces more solar panels']
  },
  {
    passage: 'In the 19th century, the invention of the telegraph revolutionized long-distance communication. Prior to this, messages could only travel as fast as horses or ships could carry them.',
    q: 'The word "revolutionized" in the passage is closest in meaning to...',
    ans: 'Completely transformed',
    dist: ['Slightly delayed', 'Carefully hidden', 'Gradually stopped']
  },
  {
    passage: 'Migratory birds rely on multiple cues to navigate thousands of kilometers, including the position of the sun, star patterns, and Earth’s magnetic field. Researchers found that even young birds possess an innate sense of direction.',
    q: 'The word "innate" in the passage most nearly means...',
    ans: 'Inborn / Natural',
    dist: ['Learned from humans', 'Temporary', 'Confusing']
  },
  {
    passage: 'Urban heat islands occur when cities replace natural land cover with dense concentrations of pavement and buildings that absorb and retain heat, raising local temperatures significantly compared to rural areas.',
    q: 'What causes the "urban heat island" effect according to the passage?',
    ans: 'Pavement and buildings absorbing and retaining heat',
    dist: ['Too many trees planted in cities', 'Excessive rainfall in rural areas', 'Ocean currents near cities']
  }
];

// ============================================================
// ACADEMIC VOCAB & IDIOMS
// ============================================================
const VOCAB_BANK = [
  ['What is the closest meaning of "MITIGATE" in academic contexts?', '📚 Academic Vocab', 'Alleviate / Reduce', ['Worsen', 'Ignore', 'Duplicate']],
  ['What is the closest meaning of "PROLIFERATE"?', '📚 Academic Vocab', 'Multiply rapidly', ['Disappear slowly', 'Shrink in size', 'Remain static']],
  ['What is the closest meaning of "AMBIGUOUS"?', '📚 Academic Vocab', 'Unclear / Having double meaning', ['Very precise', 'Completely false', 'Easy to prove']],
  ['What is the closest meaning of "CORROBORATE"?', '📚 Academic Vocab', 'Confirm / Support with evidence', ['Contradict', 'Postpone', 'Fabricate']],
  ['What does the idiom "beat around the bush" mean?', '💬 TOEFL Idiom', 'Avoid talking directly about the main topic', ['Walk through a forest', 'Finish work very quickly', 'Agree enthusiastically']],
  ['What does the idiom "hit the nail on the head" mean?', '💬 TOEFL Idiom', 'Describe something accurately', ['Make a big mistake', 'Fix a broken chair', 'Start an argument']],
  ['What does the idiom "under the weather" mean?', '💬 TOEFL Idiom', 'Feeling slightly sick', ['Standing in the rain', 'Checking the forecast', 'Traveling by plane']]
];

// ============================================================
// iBT SPEAKING / WRITING / PREDICTION STRATEGY
// ============================================================
const IBT_SW_BANK = [
  ['In TOEFL iBT Speaking Task 1 (Independent), how long do you have to prepare your response?', '🗣️ iBT Speaking', '15 seconds', ['45 seconds', '60 seconds', '5 minutes']],
  ['Which transition phrase best introduces a contrasting point in an iBT Academic Discussion?', '✍️ iBT Writing', 'On the other hand / Conversely,', ['Furthermore / In addition,', 'For example / Namely,', 'Therefore / As a result,']],
  ['In TOEFL iBT Integrated Writing, your essay should primarily summarize...', '✍️ iBT Writing', 'How the lecture challenges or supports the reading', ['Your personal opinion on the topic', 'Only the reading passage word-for-word', 'A fictional story']],
  ['Which opening is strongest for a TOEFL iBT Speaking response?', '🗣️ iBT Speaking', 'Directly state your opinion + 2 clear reasons', ['Repeat the prompt 3 times slowly', 'Say "I have no idea" first', 'Use as many slang words as possible']]
];

const PRED_STRATEGY_BANK = [
  ['Pada TOEFL ITP/PBT, jika tidak yakin dengan jawaban di akhir waktu, sebaiknya...', '🎯 Strategi Skor 550+', 'Isi semua jawaban (tidak ada pengurangan nilai)', ['Biarkan kosong agar tidak kena penalti', 'Hapus jawaban sebelumnya', 'Berhenti mengerjakan']],
  ['Dalam Listening Part A (Short Dialogue), fokus utama yang paling sering ditanyakan adalah...', '🎯 Strategi Listening', 'Pernyataan pembicara kedua (Second Speaker)', ['Nama kota pembicara pertama', 'Panjang kalimat pembicara', 'Aksen pembicara']],
  ['Total rentang skor resmi untuk TOEFL ITP / PBT adalah...', '📊 Info Skor TOEFL', '310 – 677', ['0 – 120', '100 – 990', '1.0 – 9.0']],
  ['Total rentang skor resmi untuk TOEFL iBT adalah...', '📊 Info Skor iBT', '0 – 120 (4 sections × 30)', ['310 – 677', '200 – 800', '1.0 – 9.0']]
];

export function generateToeflQuestion(ageMode, subject) {
  // Listening modes
  if (subject.includes('listening')) {
    const item = pickRandom(LISTENING_BANK);
    return toeflQ(item.q, '🎧 Listen carefully (tap 🔊 to replay)', item.ans, item.dist, {
      speech: item.audio,
      speechLang: 'en-US'
    });
  }

  // Structure / Grammar modes
  if (subject.includes('structure') || subject.includes('grammar')) {
    const [p, v, ans, dist] = pickRandom(STRUCTURE_BANK);
    return toeflQ(p, v, ans, dist);
  }

  // Written Expression / Error Recognition
  if (subject.includes('written')) {
    const [p, v, ans, dist] = pickRandom(WRITTEN_BANK);
    return toeflQ(p, v, ans, dist);
  }

  // Reading modes
  if (subject.includes('reading')) {
    const item = pickRandom(READING_BANK);
    return toeflQ(item.q, item.passage, item.ans, item.dist, {
      visualReadingBox: true,
      speech: item.q,
      speechLang: 'en-US'
    });
  }

  // Vocab & Idioms
  if (subject.includes('vocab') || subject.includes('idioms')) {
    const [p, v, ans, dist] = pickRandom(VOCAB_BANK);
    return toeflQ(p, v, ans, dist);
  }

  // Speaking / Writing / TWE
  if (subject.includes('speaking') || subject.includes('writing') || subject.includes('twe')) {
    const [p, v, ans, dist] = pickRandom(IBT_SW_BANK);
    return toeflQ(p, v, ans, dist);
  }

  // Strategy / Score
  if (subject.includes('score')) {
    const [p, v, ans, dist] = pickRandom(PRED_STRATEGY_BANK);
    return toeflQ(p, v, ans, dist, { speechLang: 'id-ID' });
  }

  // Full Simulation Mix (toefl_pred_full)
  const modes = ['toefl_itp_listening', 'toefl_itp_structure', 'toefl_itp_written', 'toefl_itp_reading', 'toefl_itp_vocab'];
  return generateToeflQuestion(ageMode, pickRandom(modes));
}
