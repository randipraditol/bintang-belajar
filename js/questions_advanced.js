// Advanced Question Banks & Procedural Generators for:
// level_sd, level_smp, level_sma, level_kuliah, level_olimpiade, level_cpns, and TOEFL
import { generateToeflQuestion } from './questions_toefl.js';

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

function fromBank(bank, extra = {}) {
  const [p, v, ans, dist] = pickRandom(bank);
  return mcQuestion(p, v, ans, dist, extra);
}

// ============================================================
// CPNS: TWK, TIU, TKP, SKB, FIGURAL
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

function generateTiuQuestion() {
  const variant = Math.floor(Math.random() * 5);
  if (variant === 0) {
    return fromBank([
      ['Sinonim kata "EVOKASI" adalah...', '📝 Verbal TIU', 'Penggugah rasa', ['Pengungsian', 'Penilaian', 'Perubahan']],
      ['Sinonim kata "BONAFIDE" adalah...', '📝 Verbal TIU', 'Dapat dipercaya', ['Berukuran besar', 'Sangat mahal', 'Bersifat sementara']],
      ['Sinonim kata "AKSELERASI" adalah...', '📝 Verbal TIU', 'Percepatan', ['Perlambatan', 'Penyeimbangan', 'Pengukuran']],
      ['Antonim kata "SPORADIS" adalah...', '📝 Verbal TIU', 'Sering / Rutin', ['Jarang', 'Acak', 'Terpencar']],
      ['Antonim kata "PROLOG" adalah...', '📝 Verbal TIU', 'Epilog', ['Monolog', 'Dialog', 'Katalog']],
      ['Antonim kata "SEKULER" adalah...', '📝 Verbal TIU', 'Keagamaan', ['Modern', 'Duniawi', 'Tradisional']]
    ]);
  }
  if (variant === 1) {
    return fromBank([
      ['Semua ASN wajib berintegritas. Sebagian peserta seminar adalah ASN. Kesimpulan yang tepat:', '🧠 Silogisme', 'Sebagian peserta seminar wajib berintegritas', ['Semua peserta seminar adalah ASN', 'Tidak ada ASN yang ikut seminar', 'Semua yang berintegritas adalah ASN']],
      ['Jika hujan turun, maka jalanan basah. Jalanan tidak basah. Kesimpulan yang sah:', '🧠 Silogisme', 'Hujan tidak turun', ['Hujan turun rintik-rintik', 'Jalanan sedang diperbaiki', 'Tidak dapat disimpulkan']],
      ['Semua mamalia bernapas dengan paru-paru. Paus adalah mamalia. Maka...', '🧠 Silogisme', 'Paus bernapas dengan paru-paru', ['Paus bernapas dengan insang', 'Sebagian paus bukan mamalia', 'Semua hewan laut adalah mamalia']]
    ]);
  }
  if (variant === 2) {
    const start = Math.floor(Math.random() * 6) + 2;
    const d1 = Math.floor(Math.random() * 3) + 2;
    const seq = [start, start + d1, start + d1 * 2 + 1, start + d1 * 3 + 3, start + d1 * 4 + 6];
    const ans = seq[4];
    seq[4] = '?';
    return mcQuestion('Tentukan angka berikutnya pada deret TIU:', seq.join(',  '), String(ans), [String(ans - 1), String(ans + 1), String(ans + 2)], { visualSequence: true });
  }
  if (variant === 3) {
    const v = Math.floor(Math.random() * 3) * 20 + 40;
    const t = Math.floor(Math.random() * 3) + 2;
    const jarak = v * t;
    return mcQuestion(
      `Sebuah mobil melaju dengan kecepatan ${v} km/jam selama ${t} jam. Berapa jarak yang ditempuh?`,
      `🚗 v = ${v} km/jam, t = ${t} jam`,
      `${jarak} km`,
      [`${jarak + 20} km`, `${jarak - 20} km`, `${jarak + 40} km`],
      { visualSequence: true }
    );
  }
  return fromBank([
    ['Analogi Verbal TIU:', 'KOSONG : HAMPA = CAIR : ...', 'Encer', ['Padat', 'Beku', 'Keras']],
    ['Analogi Verbal TIU:', 'UMUR : TAHUN = KERTAS : ...', 'Helai', ['Kilogram', 'Liter', 'Meter']],
    ['Analogi Verbal TIU:', 'KOMPONIS : SIMFONI = SUTRADARA : ...', 'Film', ['Novel', 'Lukisan', 'Patung']],
    ['Analogi Verbal TIU:', 'OBAT : APOTEK = BUKU : ...', 'Perpustakaan', ['Laboratorium', 'Bengkel', 'Stasiun']]
  ], { visualSequence: true });
}

const TKP_BANK = [
  ['Saat melayani masyarakat di loket, ada warga yang marah karena antrean panjang. Sikap Anda yang paling tepat (skor 5) adalah...', '🤝 Pelayanan Publik', 'Mendengarkan dengan tenang, meminta maaf atas ketidaknyamanan, dan menjelaskan alur pelayanan dengan ramah', ['Meminta warga tersebut diam agar tidak mengganggu antrean lain', 'Mengabaikannya dan tetap fokus memanggil nomor antrean berikutnya', 'Menyuruhnya melapor langsung ke atasan jika tidak sabar']],
  ['Rekan kerja Anda kesulitan menggunakan aplikasi pelaporan baru yang sudah Anda kuasai. Apa yang Anda lakukan?', '🌐 Jejaring Kerja', 'Meluangkan waktu untuk mengajari dan membimbingnya hingga ia bisa mengoperasikannya', ['Menyarankannya membaca buku panduan sendiri', 'Mengerjakan seluruh laporannya agar cepat selesai', 'Melaporkan ke atasan bahwa rekan tersebut lambat belajar']],
  ['Anda menerima pesan berantai di grup kerja yang isinya belum tentu benar dan berpotensi memecah belah. Sikap Anda:', '🛡️ Anti Radikalisme', 'Tidak meneruskan pesan tersebut, melakukan cek fakta, dan mengingatkan anggota grup untuk bijak bermedia sosial', ['Langsung meneruskan ke grup lain agar semua orang tahu', 'Keluar dari grup kerja tanpa memberi penjelasan', 'Ikut berkomentar memanaskan suasana diskusi']],
  ['Atasan meminta Anda menyelesaikan tugas mendadak di luar jam istirahat sementara Anda sudah berjanji makan siang bersama teman.', '💼 Profesionalisme', 'Menyelesaikan tugas prioritas tersebut terlebih dahulu dan mengabari teman untuk menunda makan siang', ['Menolak tugas karena itu hak jam istirahat Anda', 'Mengerjakannya asal-asalan supaya cepat selesai', 'Meminta rekan lain yang menggantikan tanpa izin atasan']],
  ['Anda ditempatkan di daerah baru dengan adat istiadat yang berbeda dari daerah asal Anda. Sikap Anda:', '🌏 Sosial Budaya', 'Menghormati adat setempat, aktif berbaur, dan menyesuaikan diri tanpa meninggalkan etika kerja', ['Hanya bergaul dengan rekan yang berasal dari daerah yang sama', 'Menutup diri dan fokus bekerja di kantor saja', 'Menganggap budaya daerah asal Anda lebih baik']]
];

const SKB_BANK = [
  ['Core Values (Nilai-Nilai Dasar) ASN yang diresmikan Presiden adalah BerAKHLAK. Apa kepanjangan huruf "A" pertama?', '📋 Manajemen ASN', 'Akuntabel', ['Amanah', 'Adaptif', 'Adil']],
  ['Undang-Undang terbaru yang mengatur tentang Aparatur Sipil Negara (ASN) adalah...', '⚖️ Regulasi ASN', 'UU No. 20 Tahun 2023', ['UU No. 5 Tahun 2014', 'UU No. 25 Tahun 2009', 'UU No. 30 Tahun 2014']],
  ['Berdasarkan UU ASN, pegawai ASN terdiri atas dua jenis yaitu...', '👥 Kepegawaian', 'PNS dan PPPK', ['PNS dan Honorer', 'PNS dan BUMN', 'PPPK dan Kontrak']],
  ['Employer Branding ASN Indonesia adalah...', '🇮🇩 Branding ASN', 'Bangga Melayani Bangsa', ['Kerja Keras Kerja Cerdas', 'Melayani Tanpa Batas', 'ASN Bersatu Maju']],
  ['Asas penyelenggaraan pelayanan publik menurut UU No. 25 Tahun 2009 yang berarti tidak membeda-bedakan warga adalah...', '🏢 Pelayanan Publik', 'Kesamaan hak', ['Partisipatif', 'Kecepatan', 'Efisiensi']],
  ['Lembaga yang bertugas menyelenggarakan manajemen ASN secara nasional (penetapan NIP, mutasi, pensiun) adalah...', '🏛️ Kelembagaan', 'BKN (Badan Kepegawaian Negara)', ['LAN', 'KemenPAN-RB', 'KASN']]
];

function generateFiguralQuestion() {
  return fromBank([
    ['Pilih simbol yang berbeda dari kelompoknya (Ketidaksamaan):', '🔺   🔺   🟡   🔺', '🟡', ['🔺', '▲', '△']],
    ['Pola Rotasi Jarum Jam: ⬆️ → ➡️ → ⬇️ → ?', '🧭 Rotasi 90°', '⬅️', ['⬆️', '➡️', '⬇️']],
    ['Pola Pencerminan Horizontal: Huruf "b" jika dicerminkan ke kanan menjadi...', '🪞 Cermin', 'd', ['p', 'q', 'b']],
    ['Deret Simbol: 🌑 → 🌒 → 🌓 → 🌔 → ?', '🌙 Fase', '🌕', ['🌑', '🌒', '🌓']],
    ['Penalaran Analitis: Ali lebih tinggi dari Budi. Cici lebih pendek dari Budi. Siapa yang paling pendek?', '📏 Posisi', 'Cici', ['Ali', 'Budi', 'Sama tinggi']],
    ['Penalaran Analitis: Meja A di kiri Meja B. Meja C di kanan Meja B. Meja mana yang di tengah?', '🪑 Urutan', 'Meja B', ['Meja A', 'Meja C', 'Tidak ada']]
  ], { visualSequence: true });
}

// ============================================================
// SD (level_sd): Matematika, IPA, IPS/PPKn, B.Indo, B.Inggris
// ============================================================
const SD_IPA_BANK = [
  ['Bagian tumbuhan yang berfungsi menyerap air dan mineral dari dalam tanah adalah...', '🌱 Biologi SD', 'Akar', ['Batang', 'Daun', 'Bunga']],
  ['Proses pembuatan makanan pada tumbuhan hijau dengan bantuan cahaya matahari disebut...', '☀️ IPA SD', 'Fotosintesis', ['Respirasi', 'Metamorfosis', 'Evaporasi']],
  ['Planet terbesar dalam tata surya kita adalah...', '🪐 Tata Surya', 'Jupiter', ['Mars', 'Bumi', 'Saturnus']],
  ['Hewan yang mengalami metamorfosis sempurna (telur - ulat - kepompong - dewasa) adalah...', '🦋 IPA SD', 'Kupu-kupu', ['Belalang', 'Kecoak', 'Jangkrik']],
  ['Perubahan wujud benda cair menjadi gas disebut...', '💧 Wujud Benda', 'Menguap', ['Membeku', 'Mencair', 'Menyublim']]
];

const SD_IPS_BANK = [
  ['Rumah adat Tongkonan berasal dari provinsi...', '🏠 Budaya SD', 'Sulawesi Selatan', ['Sumatera Barat', 'Jawa Tengah', 'Kalimantan Timur']],
  ['Ibu kota negara Indonesia yang baru (IKN) terletak di pulau...', '🗺️ Geografi SD', 'Kalimantan', ['Sumatera', 'Sulawesi', 'Papua']],
  ['Pahlawan nasional yang dijuluki Bapak Pendidikan Nasional adalah...', '🇮🇩 Sejarah SD', 'Ki Hajar Dewantara', ['Ir. Soekarno', 'Mohammad Hatta', 'Jenderal Sudirman']],
  ['Sila ke-3 Pancasila berbunyi...', '🇮🇩 PPKn SD', 'Persatuan Indonesia', ['Ketuhanan Yang Maha Esa', 'Keadilan Sosial', 'Kerakyatan']]
];

const SD_BINDO_BANK = [
  ['Kata dasar dari "MEMPERBAIKI" adalah...', '📖 Bahasa SD', 'Baik', ['Perbaik', 'Baiki', 'Perbaiki']],
  ['Pantun terdiri dari 4 baris. Baris ke-1 dan ke-2 disebut...', '🎭 Sastra SD', 'Sampiran', ['Isi', 'Amanat', 'Rima']],
  ['Kalimat perintah yang benar diakhiri dengan tanda baca...', '✍️ Ejaan SD', 'Tanda seru (!)', ['Tanda tanya (?)', 'Tanda koma (,)', 'Tanda titik dua (:)']],
  ['Sinonim kata "RAJIN" adalah...', '🔗 Kosakata SD', 'Giat', ['Malas', 'Lambat', 'Lelah']]
];

const SD_BING_BANK = [
  ['Bahasa Inggris dari "Perpustakaan" adalah...', '🇬🇧 English SD', 'Library', ['Hospital', 'Market', 'Station']],
  ['"Good morning" diucapkan pada waktu...', '🌅 English SD', 'Pagi hari', ['Malam hari', 'Siang hari', 'Sore hari']],
  ['What is the color of a ripe banana?', '🍌 English SD', 'Yellow', ['Blue', ['Red', 'Purple'][0], 'Black']],
  ['I ___ a student in elementary school.', '📝 Grammar SD', 'am', ['is', 'are', 'were']]
];

// ============================================================
// SMP (level_smp): Matematika, IPA Terpadu, IPS, B.Indo, B.Inggris
// ============================================================
const SMP_IPA_BANK = [
  ['Satuan Internasional (SI) untuk gaya adalah...', '⚡ Fisika SMP', 'Newton (N)', ['Joule (J)', 'Watt (W)', 'Pascal (Pa)']],
  ['Organel sel yang berfungsi sebagai tempat respirasi sel dan penghasil energi (ATP) adalah...', '🔬 Biologi SMP', 'Mitokondria', ['Ribosom', 'Kloroplas', 'Lisosom']],
  ['Jika benda bermassa 4 kg didorong dengan percepatan 3 m/s², berapakah gayanya (F = m × a)?', '📐 Fisika SMP', '12 N', ['7 N', '1,3 N', '24 N']],
  ['Alat optik yang digunakan untuk melihat benda-benda yang sangat kecil adalah...', '🔬 IPA SMP', 'Mikroskop', ['Teleskop', 'Periskop', 'Lup']],
  ['Gas yang paling banyak terdapat di atmosfer bumi (sekitar 78%) adalah...', '🌍 IPA SMP', 'Nitrogen', ['Oksigen', 'Karbon Dioksida', 'Argon']]
];

const SMP_IPS_BANK = [
  ['Organisasi negara-negara di kawasan Asia Tenggara disebut...', '🌏 IPS SMP', 'ASEAN', ['APEC', 'OPEC', 'NATO']],
  ['Organisasi pergerakan nasional pertama di Indonesia yang berdiri pada 20 Mei 1908 adalah...', '📜 Sejarah SMP', 'Budi Utomo', ['Sarekat Islam', 'Indische Partij', 'PNI']],
  ['Garis khayal yang membelah bumi menjadi belahan utara dan selatan adalah garis...', '🗺️ Geografi SMP', 'Khatulistiwa (Ekuator)', ['Bujur Barat', 'Bujur Timur', 'Meridian']]
];

const SMP_BINDO_BANK = [
  ['Majas yang mengumpamakan benda mati seolah-olah hidup disebut majas...', '📚 Bahasa SMP', 'Personifikasi', ['Hiperbola', 'Metafora', 'Ironi']],
  ['"Suaranya menggelegar membelah angkasa." Kalimat tersebut menggunakan majas...', '🎭 Majas SMP', 'Hiperbola', ['Litotes', 'Personifikasi', 'Asosiasi']],
  ['Teks yang bertujuan menggambarkan suatu objek secara rinci disebut teks...', '📝 Teks SMP', 'Deskripsi', ['Narasi', 'Prosedur', 'Eksposisi']]
];

const SMP_BING_BANK = [
  ['She ___ to school by bicycle every day.', '🇬🇧 Grammar SMP', 'goes', ['go', 'going', 'went']],
  ['Yesterday, Budi ___ a new book at the bookstore.', '🇬🇧 Past Tense', 'bought', ['buy', 'buys', 'buying']],
  ['What is the antonym of "EXPENSIVE"?', '🇬🇧 Vocabulary', 'Cheap', ['Big', 'Fast', 'Heavy']]
];

// ============================================================
// SMA (level_sma): Matematika, Fisika, Kimia, Biologi, B.Inggris
// ============================================================
const SMA_FISIKA_BANK = [
  ['Hukum Ohm menyatakan hubungan tegangan (V), arus (I), dan hambatan (R) yaitu...', '⚡ Listrik SMA', 'V = I × R', ['V = I / R', 'I = V × R', 'R = V × I']],
  ['Sebuah benda bermassa 2 kg bergerak dengan kecepatan 4 m/s. Energi kinetiknya (Ek = ½mv²) adalah...', '🚀 Mekanika SMA', '16 Joule', ['8 Joule', '32 Joule', '4 Joule']],
  ['Bunyi tidak dapat merambat di dalam...', '🔊 Gelombang SMA', 'Ruang hampa udara', ['Zat padat', 'Zat cair', 'Gas']],
  ['Satuan SI untuk daya listrik adalah...', '💡 Fisika SMA', 'Watt', ['Volt', 'Ampere', 'Ohm']]
];

const SMA_KIMIA_BANK = [
  ['Lambang unsur kimia untuk Emas (Aurum) adalah...', '⚗️ Kimia SMA', 'Au', ['Ag', 'Fe', 'Cu']],
  ['Larutan yang memiliki nilai pH kurang dari 7 bersifat...', '🧪 Asam-Basa', 'Asam', ['Basa', 'Netral', 'Garam']],
  ['Ikatan kimia yang terjadi akibat serah terima elektron antara logam dan nonlogam adalah ikatan...', '⚛️ Ikatan Kimia', 'Ionik', ['Kovalen', 'Logam', 'Hidrogen']],
  ['Rumus kimia untuk senyawa garam dapur adalah...', '🧂 Kimia SMA', 'NaCl', ['HCl', 'NaOH', 'H₂SO₄']]
];

const SMA_BIOLOGI_BANK = [
  ['Pembelahan sel yang menghasilkan dua sel anak identik dengan jumlah kromosom sama disebut...', '🧬 Genetika SMA', 'Mitosis', ['Meiosis', 'Amitosis', 'Sitokinesis']],
  ['Basa nitrogen yang hanya terdapat pada RNA (menggantikan Timin pada DNA) adalah...', '🧬 Biologi SMA', 'Urasil', ['Adenin', 'Guanin', 'Sitosin']],
  ['Jaringan tumbuhan yang berfungsi mengangkut hasil fotosintesis dari daun ke seluruh tubuh adalah...', '🌿 Botani SMA', 'Floem', ['Xilem', 'Kambium', 'Epidermis']],
  ['Hubungan timbal balik antara dua makhluk hidup yang saling menguntungkan disebut simbiosis...', '🐝 Ekologi SMA', 'Mutualisme', ['Parasitisme', 'Komensalisme', 'Amensalisme']]
];

const SMA_BING_BANK = [
  ['"The letter ___ by Sarah yesterday." (Passive Voice)', '🇬🇧 Grammar SMA', 'was written', ['wrote', 'is writing', 'writes']],
  ['If I ___ enough money, I would travel around the world.', '🇬🇧 Conditional', 'had', ['have', 'will have', 'having']],
  ['The word "ubiquitous" in academic text is closest in meaning to...', '📖 Reading SMA', 'Everywhere', ['Rare', 'Hidden', 'Temporary']]
];

// ============================================================
// KULIAH (level_kuliah): Kalkulus, Statistika, Algoritma, Basis Data, B.Inggris, Ilmiah
// ============================================================
const KULIAH_ALGO_BANK = [
  ['Kompleksitas waktu algoritma Binary Search pada array terurut berukuran n adalah...', '💻 Algoritma', 'O(log n)', ['O(n)', 'O(n²)', 'O(1)']],
  ['Struktur data yang bekerja dengan prinsip FIFO (First In, First Out) adalah...', '💻 Struktur Data', 'Queue', ['Stack', 'Binary Tree', 'Graph']],
  ['Algoritma pengurutan dengan kompleksitas rata-rata O(n log n) dan teknik Divide & Conquer adalah...', '💻 Sorting', 'Merge Sort', ['Bubble Sort', 'Insertion Sort', 'Selection Sort']],
  ['Pada Binary Search Tree (BST), penelusuran yang menghasilkan data terurut menaik adalah...', '🌳 Tree', 'Inorder Traversal', ['Preorder Traversal', 'Postorder Traversal', 'Level-order']]
];

const KULIAH_DB_BANK = [
  ['Perintah SQL untuk mengambil data dari tabel adalah...', '🗄️ SQL', 'SELECT', ['INSERT', 'UPDATE', 'DELETE']],
  ['Kode status HTTP yang menandakan permintaan berhasil (OK) adalah...', '🌐 HTTP', '200', ['404', '500', '301']],
  ['Bentuk normalisasi database yang menghilangkan ketergantungan transitif adalah...', '🗄️ Normalisasi', '3NF (Third Normal Form)', ['1NF', '2NF', 'UNF']],
  ['Lapisan pada model OSI yang bertanggung jawab untuk routing alamat IP adalah...', '🌐 Jaringan', 'Network Layer (Layer 3)', ['Physical Layer', 'Transport Layer', 'Application Layer']]
];

const KULIAH_ILMIAH_BANK = [
  ['Bagian karya ilmiah yang berisi ringkasan singkat tujuan, metode, dan hasil penelitian adalah...', '🏛️ Karya Ilmiah', 'Abstrak', ['Daftar Pustaka', 'Lampiran', 'Kata Pengantar']],
  ['Teknik mengutip sumber dengan menuliskan ulang menggunakan kalimat sendiri tanpa mengubah makna disebut...', '📝 Etika Ilmiah', 'Parafrasa', ['Kutipan Langsung', 'Plagiasi', 'Footnotes']],
  ['Variabel yang nilainya memengaruhi variabel lain dalam suatu eksperimen disebut variabel...', '🔬 Metodologi', 'Independen (Bebas)', ['Dependen (Terikat)', 'Kontrol', 'Moderator']]
];

const KULIAH_BING_BANK = [
  ['In academic writing, "Notwithstanding" is closest in meaning to...', '🎓 Academic English', 'Despite / In spite of', ['Therefore', 'Because of', 'Furthermore']],
  ['Neither the professor nor the students ___ present at the seminar.', '🇬🇧 TOEFL Grammar', 'were', ['was', 'is', 'has been']],
  ['The research findings ___ a strong correlation between sleep and memory.', '📝 Academic Vocab', 'demonstrate', ['demonstrating', 'demonstrates', 'to demonstrate']]
];

// ============================================================
// OLIMPIADE (level_olimpiade): Matematika, Fisika, Kimia, Biologi, Informatika, Astronomi
// ============================================================
const OSN_FISIKA_BANK = [
  ['Sebuah bola dijatuhkan bebas dari ketinggian 20 m (g = 10 m/s²). Kecepatan bola saat menyentuh tanah adalah...', '⚡ OSN Fisika', '20 m/s', ['10 m/s', '40 m/s', '15 m/s']],
  ['Jika momentum suatu benda menjadi 2 kali lipat pada massa tetap, maka energi kinetiknya menjadi...', '🚀 Mekanika OSN', '4 kali lipat', ['2 kali lipat', '8 kali lipat', 'Tetap']],
  ['Proses termodinamika yang berlangsung pada suhu konstan disebut proses...', '🔥 Termodinamika', 'Isotermal', ['Isobarik', 'Isokhorik', 'Adiabatik']]
];

const OSN_KIMIA_BANK = [
  ['Bilangan oksidasi atom Mn dalam senyawa KMnO₄ adalah...', '⚗️ OSN Kimia', '+7', ['+5', '+4', '+2']],
  ['Menurut teori asam-basa Brønsted-Lowry, asam adalah spesi yang berperan sebagai...', '🧪 Kimia OSN', 'Donor proton (H⁺)', ['Akseptor proton (H⁺)', 'Donor pasangan elektron', 'Penghasil ion OH⁻']],
  ['Hibridisasi atom karbon pada molekul metana (CH₄) yang berbentuk tetrahedral adalah...', '⚛️ Struktur Molekul', 'sp³', ['sp', 'sp²', 'sp³d']]
];

const OSN_BIOLOGI_BANK = [
  ['Fase siklus sel di mana terjadi replikasi DNA berlangsung pada tahap...', '🧬 OSN Biologi', 'Fase S (Sintesis)', ['Fase G1', 'Fase G2', 'Fase M']],
  ['Hukum Hardy-Weinberg berlaku pada suatu populasi apabila memenuhi syarat berikut, KECUALI...', '🧬 Genetika Populasi', 'Terjadi seleksi alam yang kuat', ['Tidak ada mutasi', 'Perkawinan acak', 'Ukuran populasi sangat besar']],
  ['Enzim yang berperan membuka rantai ganda DNA saat proses replikasi adalah...', '🔬 Biokimia OSN', 'Helikase', ['Ligase', 'Polimerase', 'Amilase']]
];

const OSN_KOMPUTER_BANK = [
  ['Algoritma pencarian jalur terpendek pada graf berbobot non-negatif adalah...', '💻 TOKI / OSN', 'Algoritma Dijkstra', ['Bubble Sort', 'Binary Search', 'Kruskal']],
  ['Struktur data yang digunakan oleh algoritma BFS (Breadth-First Search) adalah...', '🌐 Graf OSN', 'Queue', ['Stack', 'Heap', 'Trie']],
  ['Berapa banyak sub-himpunan (subset) yang dimiliki oleh himpunan dengan 5 elemen?', '💻 Kombinatorika', '32', ['16', '25', '64']]
];

const OSN_ASTRO_BANK = [
  ['Hukum Kepler II menyatakan bahwa garis hubung planet ke matahari menyapu luas yang sama dalam...', '🔭 OSN Astronomi', 'Selang waktu yang sama', ['Jarak yang sama', 'Sudut yang sama', 'Orbit lingkaran']],
  ['Lapisan atmosfer bumi tempat terjadinya fenomena cuaca (hujan, awan, petir) adalah...', '🌍 Kebumian OSN', 'Troposfer', ['Stratosfer', 'Mesosfer', 'Termosfer']],
  ['Satuan jarak astronomi yang setara dengan jarak rata-rata Bumi ke Matahari (~150 juta km) adalah...', '🪐 Astronomi', '1 SA (Satuan Astronomi)', ['1 Tahun Cahaya', '1 Parsec', '1 Kilometer']]
];

// ============================================================
// ROUTER FOR ADVANCED LEVELS
// ============================================================
export function generateAdvancedQuestion(ageMode, subject) {
  // TOEFL (iBT, ITP, PBT, Prediction)
  if (ageMode.startsWith('level_toefl')) {
    return generateToeflQuestion(ageMode, subject);
  }

  // CPNS
  if (ageMode === 'level_cpns') {
    if (subject === 'cpns_twk') return fromBank(TWK_BANK);
    if (subject === 'cpns_tiu') return generateTiuQuestion();
    if (subject === 'cpns_tkp') return fromBank(TKP_BANK);
    if (subject === 'cpns_skb') return fromBank(SKB_BANK);
    if (subject === 'cpns_figural') return generateFiguralQuestion();
  }

  // SD
  if (ageMode === 'level_sd') {
    if (subject === 'sd_matematika' || subject === 'berhitung') {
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
    if (subject === 'sd_ipa') return fromBank(SD_IPA_BANK);
    if (subject === 'sd_ips') return fromBank(SD_IPS_BANK);
    if (subject === 'sd_bindo') return fromBank(SD_BINDO_BANK);
    if (subject === 'sd_bing') return fromBank(SD_BING_BANK);
  }

  // SMP
  if (ageMode === 'level_smp') {
    if (subject === 'smp_matematika' || subject === 'berhitung') {
      const v = Math.floor(Math.random() * 3);
      if (v === 0) {
        const [a, b, c] = pickRandom([[3, 4, 5], [6, 8, 10], [5, 12, 13], [8, 15, 17]]);
        return mcQuestion(`Teorema Pythagoras: Sisi tegak segitiga siku-siku adalah ${a} cm dan ${b} cm. Panjang sisi miring adalah...`, `📐 a=${a}, b=${b}, c=?`, `${c} cm`, [`${c + 2} cm`, `${c - 1} cm`, `${a + b} cm`], { visualSequence: true });
      }
      if (v === 1) {
        const x = Math.floor(Math.random() * 7) + 2;
        const ans = 3 * x - 5;
        return mcQuestion(`Jika f(x) = 3x - 5, maka nilai f(${x}) adalah...`, `f(${x}) = 3(${x}) - 5`, String(ans), [String(ans + 3), String(ans - 2), String(3 * x + 5)], { visualSequence: true });
      }
      return mcQuestion(`Peluang munculnya angka genap pada pelemparan 1 dadu adalah...`, `🎲 Dadu 6 Sisi`, '1/2', ['1/6', '1/3', '2/3'], { visualSequence: true });
    }
    if (subject === 'smp_ipa') return fromBank(SMP_IPA_BANK);
    if (subject === 'smp_ips') return fromBank(SMP_IPS_BANK);
    if (subject === 'smp_bindo') return fromBank(SMP_BINDO_BANK);
    if (subject === 'smp_bing') return fromBank(SMP_BING_BANK);
  }

  // SMA
  if (ageMode === 'level_sma') {
    if (subject === 'sma_matematika' || subject === 'berhitung') {
      return fromBank([
        ['Nilai dari sin 30° + cos 60° adalah...', '📐 Trigonometri', '1', ['0', '1/2', '√3']],
        ['Nilai dari ²log 16 adalah...', '📊 Logaritma', '4', ['2', '8', '16']],
        ['Akar-akar persamaan kuadrat x² - 5x + 6 = 0 adalah...', '📈 Aljabar SMA', '2 dan 3', ['-2 dan -3', '1 dan 6', '-1 dan 6']],
        ['Suku ke-5 dari barisan aritmatika 3, 7, 11, 15, ... adalah...', '🔢 Barisan', '19', ['17', '21', '23']]
      ], { visualSequence: true });
    }
    if (subject === 'sma_fisika') return fromBank(SMA_FISIKA_BANK);
    if (subject === 'sma_kimia') return fromBank(SMA_KIMIA_BANK);
    if (subject === 'sma_biologi') return fromBank(SMA_BIOLOGI_BANK);
    if (subject === 'sma_bing') return fromBank(SMA_BING_BANK);
  }

  // KULIAH
  if (ageMode === 'level_kuliah') {
    if (subject === 'kuliah_kalkulus') {
      const a = Math.floor(Math.random() * 4) + 2;
      const b = Math.floor(Math.random() * 5) + 1;
      if (Math.random() < 0.5) {
        return mcQuestion(`Turunan pertama dari f(x) = ${a}x² + ${b}x adalah...`, `d/dx (${a}x² + ${b}x)`, `${2 * a}x + ${b}`, [`${a}x + ${b}`, `${2 * a}x²`, `${a * 2}x - ${b}`], { visualSequence: true });
      }
      const det = 4 * 3 - 2 * 1;
      return mcQuestion(`Determinan matriks [[4, 2], [1, 3]] adalah...`, `| 4  2 |\n| 1  3 |`, String(det), ['12', '14', '8'], { visualSequence: true });
    }
    if (subject === 'kuliah_statistika') {
      return mcQuestion(`Mean (rata-rata) dari data: 6, 8, 10, 12, 14 adalah...`, `📊 Statistika`, '10', ['8', '11', '12'], { visualSequence: true });
    }
    if (subject === 'kuliah_algo') return fromBank(KULIAH_ALGO_BANK);
    if (subject === 'kuliah_db') return fromBank(KULIAH_DB_BANK);
    if (subject === 'kuliah_bing') return fromBank(KULIAH_BING_BANK);
    if (subject === 'kuliah_ilmiah') return fromBank(KULIAH_ILMIAH_BANK);
  }

  // OLIMPIADE
  if (ageMode === 'level_olimpiade') {
    if (subject === 'osn_matematika') {
      const v = Math.floor(Math.random() * 3);
      if (v === 0) return mcQuestion('Teori Bilangan OSN: Berapa digit satuan (angka terakhir) dari 2¹⁰?', '🏅 2¹⁰ = ...?', '4', ['2', '6', '8'], { visualSequence: true });
      if (v === 1) return mcQuestion('Kombinatorika: Berapa banyak cara menyusun 3 buku berbeda di rak?', '🏅 3! = ?', '6', ['3', '9', '12'], { visualSequence: true });
      return mcQuestion('Sisa pembagian 100 oleh 7 (100 mod 7) adalah...', '🏅 Modulo', '2', ['1', '3', '4'], { visualSequence: true });
    }
    if (subject === 'osn_fisika') return fromBank(OSN_FISIKA_BANK);
    if (subject === 'osn_kimia') return fromBank(OSN_KIMIA_BANK);
    if (subject === 'osn_biologi') return fromBank(OSN_BIOLOGI_BANK);
    if (subject === 'osn_komputer') return fromBank(OSN_KOMPUTER_BANK);
    if (subject === 'osn_astro') return fromBank(OSN_ASTRO_BANK);
  }

  // Fallback for Coding quiz on SD/SMP/SMA
  const csBank = {
    level_sd: ['Perintah percabangan dalam pemrograman menggunakan kata kunci...', 'IF - ELSE', ['REPEAT', 'PRINT', 'STOP']],
    level_smp: ['Tipe data yang hanya bernilai TRUE atau FALSE adalah...', 'Boolean', ['Integer', 'String', 'Float']],
    level_sma: ['Struktur data yang bekerja dengan prinsip LIFO (Last In, First Out) adalah...', 'Stack', ['Queue', 'Array', 'Tree']]
  };
  const [p, ans, dist] = csBank[ageMode] || csBank.level_sd;
  return mcQuestion(p, '💻 Ilmu Komputer', ans, dist);
}
