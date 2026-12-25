// Advanced Question Banks & Procedural Generators for:
// level_sd, level_smp, level_sma, level_kuliah, level_olimpiade, and level_cpns (TWK, TIU, TKP, SKB, Figural)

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

function uniqueOptions(correct, pool, count = 4) {
  const set = new Set([correct]);
  for (const item of shuffle(pool)) {
    if (set.size >= count) break;
    set.add(item);
  }
  return shuffle([...set]);
}

function mcQuestion(prompt, visual, answer, distractors, extra = {}) {
  const opts = shuffle([answer, ...distractors.slice(0, 3)]);
  return {
    type: 'choice',
    prompt,
    speech: prompt,
    visual,
    options: opts.map((o) => ({ value: o, label: o })),
    answer,
    ...extra
  };
}

// ============================================================
// CPNS: SKD - TWK (Tes Wawasan Kebangsaan)
// ============================================================
const TWK_BANK = [
  ['Lambang sila ke-2 Pancasila (Kemanusiaan yang Adil dan Beradab) adalah...', '🇮🇩 Pancasila', 'Rantai Emas', ['Bintang', 'Pohon Beringin', 'Kepala Banteng']],
  ['Pasal dalam UUD 1945 yang mengatur tentang Hak Asasi Manusia (HAM) secara khusus adalah...', '📜 UUD 1945', 'Pasal 28A–28J', ['Pasal 18', 'Pasal 33', 'Pasal 37']],
  ['Semboyan "Bhinneka Tunggal Ika" diambil dari kitab Sutasoma karya...', '📖 Sejarah', 'Mpu Tantular', ['Mpu Prapanca', 'Mpu Gandring', 'Mpu Sedah']],
  ['Bentuk negara Indonesia menurut Pasal 1 Ayat (1) UUD 1945 adalah...', '🏛️ NKRI', 'Negara Kesatuan berbentuk Republik', ['Negara Federal', 'Monarki Konstitusional', 'Negara Serikat']],
  ['Sidang BPUPKI pertama (29 Mei – 1 Juni 1945) membahas tentang...', '🗓️ Sejarah', 'Dasar Negara Indonesia', ['Pembentukan Kabinet', 'Pemilihan Presiden', 'Teks Proklamasi']],
  ['Siapakah tokoh yang mengetik naskah Proklamasi Kemerdekaan Indonesia?', '⌨️ Proklamasi', 'Sayuti Melik', ['Ahmad Soebardjo', 'Sukarni', 'Wikana']],
  ['Bela negara merupakan hak dan kewajiban setiap warga negara yang tercantum dalam UUD 1945 pasal...', '🛡️ Bela Negara', 'Pasal 27 Ayat (3)', ['Pasal 29 Ayat (2)', 'Pasal 31 Ayat (1)', 'Pasal 34 Ayat (1)']],
  ['Lembaga negara yang berwenang menguji undang-undang terhadap UUD 1945 adalah...', '⚖️ Konstitusi', 'Mahkamah Konstitusi (MK)', ['Mahkamah Agung (MA)', 'Komisi Yudisial (KY)', 'DPR']],
  ['Hari Lahir Pancasila diperingati setiap tanggal...', '🇮🇩 Pancasila', '1 Juni', ['17 Agustus', '1 Oktober', '20 Mei']],
  ['Peristiwa Rengasdengklok terjadi dengan tujuan agar Soekarno-Hatta...', '📜 Sejarah', 'Segera memproklamasikan kemerdekaan', ['Menandatangani perjanjian Linggarjati', 'Menghadiri sidang PPKI di Tokyo', 'Membubarkan PETA']],
  ['Nilai dasar integritas ASN yang berarti kesesuaian antara perkataan dan perbuatan adalah...', '💎 Integritas', 'Jujur & Konsisten', ['Kompetitif', 'Individualis', 'Fleksibel']],
  ['Sumpah Pemuda diikrarkan pada tanggal 28 Oktober 1928 dalam Kongres Pemuda...', '🇮🇩 Sumpah Pemuda', 'Kongres Pemuda II', ['Kongres Pemuda I', 'Kongres Pemuda III', 'Kongres Budi Utomo']]
];

// ============================================================
// CPNS: SKD - TIU (Tes Intelegensia Umum)
// ============================================================
function generateTiuQuestion() {
  const variant = Math.floor(Math.random() * 5);
  if (variant === 0) {
    // Sinonim / Antonim CPNS
    const items = [
      ['Sinonim kata "EVOKASI" adalah...', 'Penggugah rasa', ['Pengungsian', 'Penilaian', 'Perubahan']],
      ['Sinonim kata "BONAFIDE" adalah...', 'Dapat dipercaya', ['Berukuran besar', 'Sangat mahal', 'Bersifat sementara']],
      ['Sinonim kata "AKSELERASI" adalah...', 'Percepatan', ['Perlambatan', 'Penyeimbangan', 'Pengukuran']],
      ['Antonim kata "SPORADIS" adalah...', 'Sering / Rutin', ['Jarang', 'Acak', 'Terpencar']],
      ['Antonim kata "PROLOG" adalah...', 'Epilog', ['Monolog', 'Dialog', 'Katalog']],
      ['Antonim kata "SEKULER" adalah...', 'Keagamaan', ['Modern', 'Duniawi', 'Tradisional']]
    ];
    const [p, ans, dist] = pickRandom(items);
    return mcQuestion(p, '📝 Verbal TIU', ans, dist);
  }
  if (variant === 1) {
    // Silogisme
    const sil = [
      ['Semua ASN wajib berintegritas. Sebagian peserta seminar adalah ASN. Kesimpulan yang tepat:', 'Sebagian peserta seminar wajib berintegritas', ['Semua peserta seminar adalah ASN', 'Tidak ada ASN yang ikut seminar', 'Semua yang berintegritas adalah ASN']],
      ['Jika hujan turun, maka jalanan basah. Jalanan tidak basah. Kesimpulan yang sah:', 'Hujan tidak turun', ['Hujan turun rintik-rintik', 'Jalanan sedang diperbaiki', 'Tidak dapat disimpulkan']],
      ['Semua mamalia bernapas dengan paru-paru. Paus adalah mamalia. Maka...', 'Paus bernapas dengan paru-paru', ['Paus bernapas dengan insang', 'Sebagian paus bukan mamalia', 'Semua hewan laut adalah mamalia']]
    ];
    const [p, ans, dist] = pickRandom(sil);
    return mcQuestion(p, '🧠 Silogisme', ans, dist);
  }
  if (variant === 2) {
    // Deret Angka CPNS (2 pola / bertingkat)
    const start = Math.floor(Math.random() * 6) + 2;
    const d1 = Math.floor(Math.random() * 3) + 2;
    const seq = [start, start + d1, start + d1 * 2 + 1, start + d1 * 3 + 3, start + d1 * 4 + 6];
    const ans = seq[4];
    seq[4] = '?';
    const pool = [ans - 1, ans + 1, ans + 2, ans - 2].map(String);
    return mcQuestion('Tentukan angka berikutnya pada deret TIU:', seq.join(',  '), String(ans), pool, { visualSequence: true });
  }
  if (variant === 3) {
    // Aritmatika Cepat (diskon / kecepatan / perbandingan)
    const v = Math.floor(Math.random() * 3) * 20 + 40; // 40, 60, 80
    const t = Math.floor(Math.random() * 3) + 2; // 2, 3, 4 jam
    const jarak = v * t;
    const pool = [jarak + 20, jarak - 20, jarak + 40, v + t].map((x) => `${x} km`);
    return mcQuestion(
      `Sebuah mobil melaju dengan kecepatan ${v} km/jam selama ${t} jam. Berapa jarak yang ditempuh?`,
      `🚗 v = ${v} km/jam, t = ${t} jam`,
      `${jarak} km`,
      pool,
      { visualSequence: true }
    );
  }
  // Analogi Verbal
  const an = [
    ['KOSONG : HAMPA = CAIR : ...', 'Encer', ['Padat', 'Beku', 'Keras']],
    ['UMUR : TAHUN = KERTAS : ...', 'Helai', ['Kilogram', 'Liter', 'Meter']],
    ['KOMPONIS : SIMFONI = SUTRADARA : ...', 'Film', ['Novel', 'Lukisan', 'Patung']],
    ['OBAT : APOTEK = BUKU : ...', 'Perpustakaan', ['Laboratorium', 'Bengkel', 'Stasiun']]
  ];
  const [p, ans, dist] = pickRandom(an);
  return mcQuestion('Analogi Verbal TIU:', p, ans, dist, { visualSequence: true });
}

// ============================================================
// CPNS: SKD - TKP (Tes Karakteristik Pribadi)
// ============================================================
const TKP_BANK = [
  [
    'Saat melayani masyarakat di loket, ada warga yang marah karena antrean panjang. Sikap Anda yang paling tepat (skor 5) adalah...',
    '🤝 Pelayanan Publik',
    'Mendengarkan dengan tenang, meminta maaf atas ketidaknyamanan, dan menjelaskan alur pelayanan dengan ramah',
    [
      'Meminta warga tersebut diam agar tidak mengganggu antrean lain',
      'Mengabaikannya dan tetap fokus memanggil nomor antrean berikutnya',
      'Menyuruhnya melapor langsung ke atasan jika tidak sabar'
    ]
  ],
  [
    'Rekan kerja Anda kesulitan menggunakan aplikasi pelaporan baru yang sudah Anda kuasai. Apa yang Anda lakukan?',
    '🌐 Jejaring Kerja',
    'Meluangkan waktu untuk mengajari dan membimbingnya hingga ia bisa mengoperasikannya',
    [
      'Menyarankannya membaca buku panduan sendiri',
      'Mengerjakan seluruh laporannya agar cepat selesai',
      'Melaporkan ke atasan bahwa rekan tersebut lambat belajar'
    ]
  ],
  [
    'Anda menerima pesan berantai di grup kerja yang isinya belum tentu benar dan berpotensi memecah belah. Sikap Anda:',
    '🛡️ Anti Radikalisme',
    'Tidak meneruskan pesan tersebut, melakukan cek fakta, dan mengingatkan anggota grup untuk bijak bermedia sosial',
    [
      'Langsung meneruskan ke grup lain agar semua orang tahu',
      'Keluar dari grup kerja tanpa memberi penjelasan',
      'Ikut berkomentar memanaskan suasana diskusi'
    ]
  ],
  [
    'Atasan meminta Anda menyelesaikan tugas mendadak di luar jam istirahat sementara Anda sudah berjanji makan siang bersama teman.',
    '💼 Profesionalisme',
    'Menyelesaikan tugas prioritas tersebut terlebih dahulu dan mengabari teman untuk menunda makan siang',
    [
      'Menolak tugas karena itu hak jam istirahat Anda',
      'Mengerjakannya asal-asalan supaya cepat selesai',
      'Meminta rekan lain yang menggantikan tanpa izin atasan'
    ]
  ],
  [
    'Anda ditempatkan di daerah baru dengan adat istiadat yang berbeda dari daerah asal Anda. Sikap Anda:',
    '🌏 Sosial Budaya',
    'Menghormati adat setempat, aktif berbaur, dan menyesuaikan diri tanpa meninggalkan etika kerja',
    [
      'Hanya bergaul dengan rekan yang berasal dari daerah yang sama',
      'Menutup diri dan fokus bekerja di kantor saja',
      'Menganggap budaya daerah asal Anda lebih baik'
    ]
  ]
];

// ============================================================
// CPNS: SKB (Seleksi Kompetensi Bidang)
// ============================================================
const SKB_BANK = [
  ['Core Values (Nilai-Nilai Dasar) ASN yang diresmikan Presiden adalah BerAKHLAK. Apa kepanjangan huruf "A" pertama?', '📋 Manajemen ASN', 'Akuntabel', ['Amanah', 'Adaptif', 'Adil']],
  ['Undang-Undang terbaru yang mengatur tentang Aparatur Sipil Negara (ASN) adalah...', '⚖️ Regulasi ASN', 'UU No. 20 Tahun 2023', ['UU No. 5 Tahun 2014', 'UU No. 25 Tahun 2009', 'UU No. 30 Tahun 2014']],
  ['Berdasarkan UU ASN, pegawai ASN terdiri atas dua jenis yaitu...', '👥 Kepegawaian', 'PNS dan PPPK', ['PNS dan Honorer', 'PNS dan BUMN', 'PPPK dan Kontrak']],
  ['Employer Branding ASN Indonesia adalah...', '🇮🇩 Branding ASN', 'Bangga Melayani Bangsa', ['Kerja Keras Kerja Cerdas', 'Melayani Tanpa Batas', 'ASN Bersatu Maju']],
  ['Asas penyelenggaraan pelayanan publik menurut UU No. 25 Tahun 2009 yang berarti tidak membeda-bedakan warga adalah...', '🏢 Pelayanan Publik', 'Kesamaan hak', ['Partisipatif', 'Kecepatan', 'Efisiensi']],
  ['Lembaga yang bertugas menyelenggarakan manajemen ASN secara nasional (penetapan NIP, mutasi, pensiun) adalah...', '🏛️ Kelembagaan', 'BKN (Badan Kepegawaian Negara)', ['LAN', 'KemenPAN-RB', 'KASN']]
];

// ============================================================
// CPNS: Psikotes & Figural
// ============================================================
function generateFiguralQuestion() {
  const items = [
    ['Pilih simbol yang berbeda dari kelompoknya (Ketidaksamaan):', '🔺   🔺   🟡   🔺', '🟡', ['🔺', '▲', '△']],
    ['Pola Rotasi Jarum Jam: ⬆️ → ➡️ → ⬇️ → ?', '🧭 Rotasi 90°', '⬅️', ['⬆️', '➡️', '⬇️']],
    ['Pola Pencerminan Horizontal: Huruf "b" jika dicerminkan ke kanan menjadi...', '🪞 Cermin', 'd', ['p', 'q', 'b']],
    ['Deret Simbol: 🌑 → 🌒 → 🌓 → 🌔 → ?', '🌙 Fase', '🌕', ['🌑', '🌒', '🌓']],
    ['Penalaran Analitis: Ali lebih tinggi dari Budi. Cici lebih pendek dari Budi. Siapa yang paling pendek?', '📏 Posisi', 'Cici', ['Ali', 'Budi', 'Sama tinggi']],
    ['Penalaran Analitis: Meja A di kiri Meja B. Meja C di kanan Meja B. Meja mana yang di tengah?', '🪑 Urutan', 'Meja B', ['Meja A', 'Meja C', 'Tidak ada']]
  ];
  const [p, v, ans, dist] = pickRandom(items);
  return mcQuestion(p, v, ans, dist, { visualSequence: true });
}

// ============================================================
// ROUTER FOR ADVANCED LEVELS (SD, SMP, SMA, Kuliah, Olimpiade, CPNS)
// ============================================================
export function generateAdvancedQuestion(ageMode, subject) {
  // CPNS Categories
  if (ageMode === 'level_cpns') {
    if (subject === 'cpns_twk') {
      const [p, v, ans, dist] = pickRandom(TWK_BANK);
      return mcQuestion(p, v, ans, dist);
    }
    if (subject === 'cpns_tiu') return generateTiuQuestion();
    if (subject === 'cpns_tkp') {
      const [p, v, ans, dist] = pickRandom(TKP_BANK);
      return mcQuestion(p, v, ans, dist);
    }
    if (subject === 'cpns_skb') {
      const [p, v, ans, dist] = pickRandom(SKB_BANK);
      return mcQuestion(p, v, ans, dist);
    }
    if (subject === 'cpns_figural') return generateFiguralQuestion();
  }

  // SD (level_sd)
  if (ageMode === 'level_sd') {
    if (subject === 'berhitung') {
      const v = Math.floor(Math.random() * 3);
      if (v === 0) {
        const a = pickRandom([4, 6, 8, 10, 12]);
        const b = pickRandom([6, 9, 12, 15]);
        const gcd = (x, y) => (y === 0 ? x : gcd(y, x % y));
        const lcm = (a * b) / gcd(a, b);
        return mcQuestion(`Tentukan KPK dari ${a} dan ${b}:`, `KPK(${a}, ${b}) = ?`, String(lcm), [String(lcm + 2), String(a * b + 2), String(gcd(a, b))].filter((x) => x !== String(lcm)), { visualSequence: true });
      }
      if (v === 1) {
        const a = pickRandom([12, 18, 24, 30]);
        const b = pickRandom([16, 20, 24, 36]);
        const gcd = (x, y) => (y === 0 ? x : gcd(y, x % y));
        const ans = gcd(a, b);
        return mcQuestion(`Tentukan FPB dari ${a} dan ${b}:`, `FPB(${a}, ${b}) = ?`, String(ans), [String(ans + 2), String(ans * 2), String(ans + 1)].filter((x) => x !== String(ans)), { visualSequence: true });
      }
      const n = Math.floor(Math.random() * 4) + 1;
      return mcQuestion(`Bentuk desimal dari ${n}/4 adalah...`, `${n}/4 = ?`, String(n * 0.25), ['0.2', '0.35', '0.8', '0.6'].filter((x) => x !== String(n * 0.25)), { visualSequence: true });
    }
    if (subject === 'membaca' || subject === 'huruf') {
      const q = pickRandom([
        ['Kata dasar dari "MEMPERBAIKI" adalah...', '📖 Bahasa SD', 'Baik', ['Perbaik', 'Baiki', 'Perbaiki']],
        ['Pantun terdiri dari 4 baris. Baris ke-1 dan ke-2 disebut...', '🎭 Sastra SD', 'Sampiran', ['Isi', 'Amanat', 'Rima']],
        ['Kalimat perintah yang benar diakhiri dengan tanda baca...', '✍️ Ejaan SD', 'Tanda seru (!)', ['Tanda tanya (?)', 'Tanda koma (,)', 'Tanda titik dua (:)']],
        ['Sinonim kata "RAJIN" adalah...', '🔗 Kosakata SD', 'Giat', ['Malas', 'Lambat', 'Lelah']]
      ]);
      return mcQuestion(q[0], q[1], q[2], q[3]);
    }
    if (subject === 'angka') {
      const dec = Math.floor(Math.random() * 8) + 2;
      return mcQuestion(`Berapa hasil dari ${dec}³ (${dec} pangkat 3)?`, `${dec}³ = ?`, String(dec ** 3), [String(dec * 3), String(dec ** 2), String(dec ** 3 + 4)], { visualSequence: true });
    }
  }

  // SMP (level_smp)
  if (ageMode === 'level_smp') {
    if (subject === 'berhitung' || subject === 'angka') {
      const v = Math.floor(Math.random() * 3);
      if (v === 0) {
        const triples = [[3, 4, 5], [6, 8, 10], [5, 12, 13], [8, 15, 17]];
        const [a, b, c] = pickRandom(triples);
        return mcQuestion(`Teorema Pythagoras: Segitiga siku-siku memiliki sisi tegak ${a} cm dan ${b} cm. Panjang sisi miring adalah...`, `📐 a=${a}, b=${b}, c=?`, `${c} cm`, [`${c + 2} cm`, `${c - 1} cm`, `${a + b} cm`], { visualSequence: true });
      }
      if (v === 1) {
        const x = Math.floor(Math.random() * 7) + 2;
        const ans = 3 * x - 5;
        return mcQuestion(`Jika f(x) = 3x - 5, maka nilai f(${x}) adalah...`, `f(${x}) = 3(${x}) - 5`, String(ans), [String(ans + 3), String(ans - 2), String(3 * x + 5)], { visualSequence: true });
      }
      return mcQuestion(`Peluang munculnya angka genap pada pelemparan 1 buah dadu adalah...`, `🎲 Dadu 6 Sisi`, '1/2', ['1/6', '1/3', '2/3'], { visualSequence: true });
    }
    if (subject === 'huruf' || subject === 'membaca') {
      const q = pickRandom([
        ['Majas yang mengumpamakan benda mati seolah-olah hidup disebut majas...', '📚 Bahasa SMP', 'Personifikasi', ['Hiperbola', 'Metafora', 'Ironi']],
        ['"Suaranya menggelegar membelah angkasa." Kalimat tersebut menggunakan majas...', '🎭 Majas SMP', 'Hiperbola', ['Litotes', 'Personifikasi', 'Asosiasi']],
        ['Teks yang bertujuan menggambarkan suatu objek secara rinci disebut teks...', '📝 Teks SMP', 'Deskripsi', ['Narasi', 'Prosedur', 'Eksposisi']]
      ]);
      return mcQuestion(q[0], q[1], q[2], q[3]);
    }
  }

  // SMA (level_sma)
  if (ageMode === 'level_sma') {
    if (subject === 'berhitung' || subject === 'angka') {
      const q = pickRandom([
        ['Nilai dari sin 30° + cos 60° adalah...', '📐 Trigonometri', '1', ['0', '1/2', '√3']],
        ['Nilai dari ²log 16 adalah...', '📊 Logaritma', '4', ['2', '8', '16']],
        ['Akar-akar persamaan kuadrat x² - 5x + 6 = 0 adalah...', '📈 Aljabar SMA', '2 dan 3', ['-2 dan -3', '1 dan 6', '-1 dan 6']],
        ['Suku ke-5 dari barisan aritmatika 3, 7, 11, 15, ... adalah...', '🔢 Barisan', '19', ['17', '21', '23']]
      ]);
      return mcQuestion(q[0], q[1], q[2], q[3], { visualSequence: true });
    }
    if (subject === 'huruf' || subject === 'membaca') {
      const q = pickRandom([
        ['Kalimat yang memiliki subjek, predikat, serta tidak ambigu disebut kalimat...', '🎓 Bahasa SMA', 'Kalimat Efektif', ['Kalimat Majemuk', 'Kalimat Pasif', 'Kalimat Berita']],
        ['Ide utama yang dibahas dalam suatu paragraf disebut...', '📖 Literasi SMA', 'Gagasan Pokok', ['Kalimat Penjelas', 'Konjungsi', 'Simpulan']]
      ]);
      return mcQuestion(q[0], q[1], q[2], q[3]);
    }
  }

  // Kuliah (level_kuliah)
  if (ageMode === 'level_kuliah') {
    if (subject === 'berhitung' || subject === 'angka') {
      const a = Math.floor(Math.random() * 4) + 2;
      const b = Math.floor(Math.random() * 5) + 1;
      const v = Math.floor(Math.random() * 3);
      if (v === 0) {
        return mcQuestion(`Turunan pertama dari f(x) = ${a}x² + ${b}x adalah...`, `d/dx (${a}x² + ${b}x)`, `${2 * a}x + ${b}`, [`${a}x + ${b}`, `${2 * a}x²`, `${a * 2}x - ${b}`], { visualSequence: true });
      }
      if (v === 1) {
        const det = 4 * 3 - 2 * 1;
        return mcQuestion(`Determinan matriks [[4, 2], [1, 3]] adalah...`, `| 4  2 |\n| 1  3 |`, String(det), ['12', '14', '8'], { visualSequence: true });
      }
      return mcQuestion(`Mean (rata-rata) dari data: 6, 8, 10, 12, 14 adalah...`, `📊 Statistika`, '10', ['8', '11', '12'], { visualSequence: true });
    }
    if (subject === 'huruf' || subject === 'membaca') {
      const q = pickRandom([
        ['Bagian karya ilmiah yang berisi ringkasan singkat seluruh isi penelitian adalah...', '🏛️ Akademik', 'Abstrak', ['Daftar Pustaka', 'Lampiran', 'Kata Pengantar']],
        ['Teknik pengutipan sumber untuk menghindari plagiarisme dengan menulis ulang menggunakan kata sendiri disebut...', '📝 Etika Ilmiah', 'Parafrasa', ['Kutipan Langsung', 'Indeks', 'Glosarium']]
      ]);
      return mcQuestion(q[0], q[1], q[2], q[3]);
    }
  }

  // Olimpiade (level_olimpiade)
  if (ageMode === 'level_olimpiade') {
    if (subject === 'berhitung' || subject === 'angka') {
      const v = Math.floor(Math.random() * 3);
      if (v === 0) {
        return mcQuestion('Teori Bilangan OSN: Berapa digit satuan (angka terakhir) dari 2¹⁰?', '🏅 2¹⁰ = ...?', '4', ['2', '6', '8'], { visualSequence: true });
      }
      if (v === 1) {
        return mcQuestion('Kombinatorika: Berapa banyak cara menyusun 3 buku berbeda di rak?', '🏅 3! = ?', '6', ['3', '9', '12'], { visualSequence: true });
      }
      return mcQuestion('Sisa pembagian 100 oleh 7 (100 mod 7) adalah...', '🏅 Modulo', '2', ['1', '3', '4'], { visualSequence: true });
    }
    const q = pickRandom([
      ['Logika OSN: Jika 5 mesin membuat 5 barang dalam 5 menit, berapa menit 100 mesin membuat 100 barang?', '🏅 Logika Cepat', '5 menit', ['100 menit', '20 menit', '1 menit']],
      ['Di sebuah ruangan ada 4 orang dan setiap orang berjabat tangan tepat 1 kali dengan yang lain. Total jabat tangan adalah...', '🤝 Kombinatorika', '6', ['4', '8', '12']]
    ]);
    return mcQuestion(q[0], q[1], q[2], q[3]);
  }

  // Default fallback for Coding / Writing-related quiz on SD/SMP/SMA/Kuliah/Olimpiade
  const csBank = {
    level_sd: ['Perintah percabangan dalam pemrograman menggunakan kata kunci...', 'IF - ELSE', ['REPEAT', 'PRINT', 'STOP']],
    level_smp: ['Tipe data yang hanya bernilai TRUE atau FALSE adalah...', 'Boolean', ['Integer', 'String', 'Float']],
    level_sma: ['Struktur data yang bekerja dengan prinsip LIFO (Last In, First Out) adalah...', 'Stack', ['Queue', 'Array', 'Tree']],
    level_kuliah: ['Kompleksitas waktu algoritma Binary Search pada array terurut berukuran n adalah...', 'O(log n)', ['O(n)', 'O(n²)', 'O(1)']],
    level_olimpiade: ['Algoritma pencarian jalur terpendek pada graf berbobot non-negatif adalah...', 'Algoritma Dijkstra', ['Bubble Sort', 'Binary Search', 'Merge Sort']]
  };
  const [p, ans, dist] = csBank[ageMode] || csBank.level_sd;
  return mcQuestion(p, '💻 Ilmu Komputer', ans, dist);
}
