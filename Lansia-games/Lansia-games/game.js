/* ═══════════════════════════════════════════════
   SEHARI JADI LANSIA — Game Logic
═══════════════════════════════════════════════ */



// ── STATE ──
let selectedChar = null;
let currentScenario = 0;
let empathyPoints = 0;
let choicesMade = [];

// ── CHARACTERS ──
const characters = [
  {
    id: 'soekarno',
    name: 'Pak Soekarno',
    age: 78,
    emoji: '👴',
    color: '#365004',
    conditions: ['Kurang Dengar', 'Nyeri Lutut'],
    svgKey: 'soekarno',
    intro: 'Kamu hari ini adalah Pak Soekarno, 78 tahun. Pensiunan guru SD yang masih penuh semangat — tapi lutut kirimu sakit sejak pagi, dan telingamu sulit menangkap suara kecil.',
    endMessage: 'Pak Soekarno telah mengajarkan banyak orang sepanjang hidupnya. Kini giliran kita yang belajar darinya — tentang ketabahan dan keberanian menghadapi keterbatasan fisik setiap hari.'
  },
  {
    id: 'lastri',
    name: 'Bu Lastri',
    age: 72,
    emoji: '👵',
    color: '#8DA432',
    conditions: ['Mata Kabur', 'Hipertensi'],
    svgKey: 'lastri',
    intro: 'Kamu hari ini adalah Bu Lastri, 72 tahun. Nenek yang masih rajin berkebun — tapi matamu sudah buram dan kamu tidak boleh terlalu capek karena tekanan darahmu tinggi.',
    endMessage: 'Bu Lastri tetap merawat kebunnya meski pandangannya tak lagi jernih. Ia mengajarkan bahwa hidup bukan soal kondisi sempurna, melainkan tentang terus bergerak dengan penuh kasih.'
  },
  {
    id: 'broto',
    name: 'Pak Broto',
    age: 75,
    emoji: '👴',
    color: '#925E06',
    conditions: ['Jantung Lemah', 'Mudah Lelah'],
    svgKey: 'broto',
    intro: 'Kamu hari ini adalah Pak Broto, 75 tahun. Mantan pegawai negeri yang suka bercerita — tapi jantungmu lemah dan kamu mudah lelah. Kamu harus hati-hati jangan terlalu banyak bergerak.',
    endMessage: 'Pak Broto punya ribuan cerita yang ingin ia bagi. Tubuhnya membatasinya, tapi semangatnya tidak pernah padam. Menemaninya bercerita adalah hadiah terbesar untuknya.'
  },
  {
    id: 'sari',
    name: 'Mbah Sari',
    age: 84,
    emoji: '👵',
    color: '#351903',
    conditions: ['Gemetar', 'Parkinson'],
    svgKey: 'sari',
    intro: 'Kamu hari ini adalah Mbah Sari, 84 tahun. Nenek paling tua di kampung — tubuhmu bungkuk, tanganmu gemetar, tapi kamu masih ingin mandiri dan tidak ingin merepotkan siapapun.',
    endMessage: 'Mbah Sari membuktikan bahwa harga diri tidak mengenal usia. Ia menginginkan kemandiriannya dijaga, bukan dikasihani. Menghormatinya berarti menghormati perjuangannya.'
  }
];

// ── SCENARIOS ──
const scenarios = [
  // SKENARIO 1 — Pasar Pagi
  {
    id: 'pasar',
    title: 'Di Pasar Pagi',
    bgClass: 'scene-pasar',
    bgEmoji: '🏪',
    description: (char) => `Kamu (${char.name}) hendak belanja di pasar. Kamu perlu beli bumbu dapur. Pasar ramai dan berisik. ${
      char.id === 'soekarno' ? 'Kamu kesulitan mendengar harga yang disebutkan penjual.' :
      char.id === 'lastri'   ? 'Kamu sulit membedakan warna dan tulisan di papan harga.' :
      char.id === 'broto'    ? 'Kamu sudah berjalan jauh dan dadamu mulai terasa berat.' :
                              'Tanganmu gemetar saat mencoba mengeluarkan uang dari dompet.'
    }`,
    expression: 'confused',
    choices: [
      {
        text: 'Minta tolong penjual untuk mengulang harga dengan lebih jelas',
        type: 'good',
        points: 20,
        consequence: '✅ Penjual dengan sabar mengulangi harganya. Kamu berhasil berbelanja dengan lancar. Namun kamu merasa sedikit malu harus meminta berulang kali di depan antrian yang panjang.'
      },
      {
        text: 'Pura-pura mendengar dan asal ambil uang yang menurutmu cukup',
        type: 'neutral',
        points: 5,
        consequence: '⚠️ Kamu membayar lebih dan tidak mendapat kembalian yang benar. Rasa bingung bercampur malu membuatmu ingin cepat-cepat pergi dari pasar.'
      },
      {
        text: 'Pulang saja, terlalu capek dan frustrasi',
        type: 'bad',
        points: 0,
        consequence: '❌ Kamu pulang dengan tangan kosong. Di rumah, kamu merenungi betapa hal sederhana seperti belanja terasa begitu melelahkan sekarang. Hatimu sedikit sedih.'
      }
    ]
  },
  // SKENARIO 2 — Tangga & Teknologi
  {
    id: 'teknologi',
    title: 'Teknologi Baru',
    bgClass: 'scene-rumah',
    bgEmoji: '📱',
    description: (char) => `Anakmu mengirimi kamu pesan lewat aplikasi baru di ponsel. Kamu ingin membalas, tapi tombol-tombolnya sangat kecil. ${
      char.id === 'soekarno' ? 'Jari-jarimu yang kaku karena arthritis sulit menekan tombol yang tepat.' :
      char.id === 'lastri'   ? 'Tulisan di layar tampak seperti semut bagimu meski kamu sudah memakai kacamata.' :
      char.id === 'broto'    ? 'Memegang ponsel sambil membungkuk membuatmu sesak nafas.' :
                              'Tanganmu gemetar dan terus menekan tombol yang salah.'
    }`,
    expression: 'struggling',
    choices: [
      {
        text: 'Minta cucumu yang masih SD untuk mengajarkan cara pakainya',
        type: 'good',
        points: 20,
        consequence: '✅ Cucumu dengan gembira mengajarimu. Kamu merasa senang terhubung dengan keluarga, meski butuh waktu ekstra. Kamu juga belajar bahwa meminta bantuan bukan tanda lemah.'
      },
      {
        text: 'Coba sendiri terus sampai berhasil meski butuh waktu lama',
        type: 'neutral',
        points: 12,
        consequence: '⚠️ Setelah 30 menit mencoba, kamu akhirnya berhasil mengirim pesan — walau isinya penuh typo. Tanganmu lelah, tapi kamu bangga. Namun anakmu jadi khawatir karena balasanmu lama.'
      },
      {
        text: 'Tidak membalas sama sekali karena terlalu sulit',
        type: 'bad',
        points: 2,
        consequence: '❌ Anakmu cemas tidak mendapat balasan dan langsung menelepon untuk memastikan kamu baik-baik saja. Kamu merasa bersalah karena membuatnya khawatir, padahal kamu baik-baik saja.'
      }
    ]
  },
  // SKENARIO 3 — Klinik
  {
    id: 'klinik',
    title: 'Antrian di Klinik',
    bgClass: 'scene-klinik',
    bgEmoji: '🏥',
    description: (char) => `Kamu pergi ke klinik untuk kontrol rutin. Nomor antrianmu adalah 47. Sudah satu jam menunggu. Kursi di ruang tunggu penuh dan kamu berdiri di sudut. ${
      char.id === 'soekarno' ? 'Kaki dan lututmu semakin nyeri karena berdiri terlalu lama.' :
      char.id === 'lastri'   ? 'Kepalamu mulai pusing dan kamu tidak bisa membaca nomor antrian di layar.' :
      char.id === 'broto'    ? 'Dadamu terasa semakin berat dan kamu mulai berkeringat dingin.' :
                              'Tubuhmu gemetar semakin parah karena kelelahan berdiri.'
    }`,
    expression: 'tired',
    choices: [
      {
        text: 'Minta tolong petugas mencarikan kursi atau izin untuk duduk di prioritas',
        type: 'good',
        points: 20,
        consequence: '✅ Petugas dengan cepat menyediakan kursi prioritas untukmu. Ternyata klinik memang punya kebijakan ini, kamu hanya perlu memintanya. Kondisimu membaik dan kamu bisa menjalani pemeriksaan dengan tenang.'
      },
      {
        text: 'Bertahan berdiri diam dan menunggu giliran tanpa komplain',
        type: 'neutral',
        points: 8,
        consequence: '⚠️ Saat nomor antrianmu dipanggil, kondisimu sudah sangat lelah. Dokter memeriksa dan langsung melihat kondisimu memburuk akibat menunggu terlalu lama. Pemeriksaan jadi lebih lama dari biasanya.'
      },
      {
        text: 'Pulang dan memutuskan untuk tidak periksa hari ini',
        type: 'bad',
        points: 0,
        consequence: '❌ Kamu pulang tanpa periksa. Obatmu hampir habis dan kondisimu terus memburuk. Dua hari kemudian kamu terpaksa dibawa ke UGD. Hal ini bisa dicegah jika kamu bertahan hari ini.'
      }
    ]
  },
  // SKENARIO 4 — Acara Sosial
  {
    id: 'sosial',
    title: 'Acara Keluarga',
    bgClass: 'scene-sosial',
    bgEmoji: '👨‍👩‍👧‍👦',
    description: (char) => `Hari ini ada arisan keluarga besar di rumah anakmu. Semua orang asyik mengobrol dengan cepat dan tawa berderai. Kamu merasa sulit mengikuti pembicaraan. ${
      char.id === 'soekarno' ? 'Suara terlalu bising dan kamu tidak bisa mendengar jelas apa yang dibicarakan.' :
      char.id === 'lastri'   ? 'Semua orang bergerak terlalu cepat dan matamu sulit mengikuti siapa yang berbicara.' :
      char.id === 'broto'    ? 'Kamu ingin sekali bercerita, tapi setiap kali mau bicara, orang lain sudah memotong duluan.' :
                              'Tanganmu gemetar saat mencoba memegang gelas, dan kamu takut tumpah di depan semua orang.'
    }`,
    expression: 'lonely',
    choices: [
      {
        text: 'Mencari satu atau dua orang untuk diajak ngobrol lebih tenang di sudut ruangan',
        type: 'good',
        points: 20,
        consequence: '✅ Kamu menemukan keponakanmu yang juga tampak tidak nyaman dengan keramaian. Kalian mengobrol hangat dan kamu merasa dilihat dan didengar. Momen kecil ini menjadi yang paling berkesan di acara hari ini.'
      },
      {
        text: 'Duduk diam di sudut sambil tersenyum meski tidak mengerti pembicaraan',
        type: 'neutral',
        points: 6,
        consequence: '⚠️ Kamu menghabiskan acara sendirian di sudut. Anak-anakmu terlalu sibuk sehingga tidak menyadari. Di dalam hati kamu bertanya-tanya — apakah kehadiranmu di sini memang dibutuhkan?'
      },
      {
        text: 'Berpura-pura sakit dan minta pulang lebih awal',
        type: 'bad',
        points: 2,
        consequence: '❌ Kamu pulang lebih awal. Di rumah yang sunyi, rasa kesepian itu justru semakin terasa. Kamu menyesal tidak mencoba lebih keras untuk terhubung, karena pertemuan ini hanya setahun sekali.'
      }
    ]
  }
];

// ── FACTS ──
const globalFacts = [
  { title: '10 Juta Lansia Kesepian', text: 'Di Indonesia, diperkirakan jutaan lansia mengalami kesepian kronis yang berdampak pada kesehatan fisik mereka.' },
  { title: 'Kesepian = Merokok 15 Batang', text: 'Penelitian menunjukkan bahwa kesepian memiliki dampak kesehatan setara dengan merokok 15 batang rokok per hari.' },
  { title: 'Hanya 20 Menit', text: 'Meluangkan 20 menit per hari untuk menemani lansia secara signifikan menurunkan risiko depresi mereka.' },
  { title: '1 dari 3 Lansia Jatuh', text: 'Setiap tahunnya, 1 dari 3 orang berusia di atas 65 tahun mengalami jatuh — penyebab cedera utama pada lansia.' }
];

// ── SVG CHARACTERS (Game Scene) ──
const charSVGs = {
  soekarno: {
    normal: `<svg viewBox="0 0 120 220" width="110" height="220">
      <rect x="38" y="100" width="44" height="52" rx="14" fill="#365004"/>
      <circle cx="60" cy="68" r="32" fill="#f5c99b"/>
      <ellipse cx="60" cy="44" rx="22" ry="14" fill="#351903"/>
      <circle cx="51" cy="66" r="3.5" fill="#351903"/>
      <circle cx="69" cy="66" r="3.5" fill="#351903"/>
      <path d="M46 56 Q50 54 54 56" stroke="#c9956b" stroke-width="1" fill="none"/>
      <path d="M66 56 Q70 54 74 56" stroke="#c9956b" stroke-width="1" fill="none"/>
      <ellipse cx="60" cy="76" rx="4" ry="3" fill="#e8a97a"/>
      <path d="M53 84 Q60 90 67 84" stroke="#925E06" stroke-width="2" fill="none" stroke-linecap="round"/>
      <path d="M53 80 Q57 82 60 80" stroke="white" stroke-width="1.5" fill="none"/>
      <path d="M60 80 Q63 82 67 80" stroke="white" stroke-width="1.5" fill="none"/>
      <rect x="44" y="150" width="13" height="30" rx="6" fill="#f5c99b"/>
      <rect x="63" y="150" width="13" height="30" rx="6" fill="#f5c99b"/>
      <ellipse cx="50" cy="180" rx="10" ry="5" fill="#351903"/>
      <ellipse cx="69" cy="180" rx="10" ry="5" fill="#351903"/>
      <line x1="26" y1="100" x2="26" y2="185" stroke="#925E06" stroke-width="4" stroke-linecap="round"/>
      <ellipse cx="26" cy="98" rx="6" ry="4.5" fill="#925E06"/>
      <ellipse cx="38" cy="122" rx="8" ry="5" fill="#f5c99b"/>
      <ellipse cx="82" cy="122" rx="8" ry="5" fill="#f5c99b"/>
    </svg>`,
    confused: `<svg viewBox="0 0 120 220" width="110" height="220">
      <rect x="38" y="100" width="44" height="52" rx="14" fill="#365004"/>
      <circle cx="60" cy="68" r="32" fill="#f5c99b"/>
      <ellipse cx="60" cy="44" rx="22" ry="14" fill="#351903"/>
      <circle cx="51" cy="66" r="3.5" fill="#351903"/>
      <circle cx="69" cy="66" r="3.5" fill="#351903"/>
      <path d="M46 56 Q50 54 54 56" stroke="#c9956b" stroke-width="1" fill="none"/>
      <path d="M66 56 Q70 54 74 56" stroke="#c9956b" stroke-width="1" fill="none"/>
      <ellipse cx="60" cy="76" rx="4" ry="3" fill="#e8a97a"/>
      <!-- alis bingung -->
      <path d="M48 60 Q52 56 56 60" stroke="#351903" stroke-width="2" fill="none"/>
      <path d="M64 60 Q68 56 72 60" stroke="#351903" stroke-width="2" fill="none"/>
      <!-- mulut bingung -->
      <path d="M54 86 Q60 83 66 86" stroke="#925E06" stroke-width="2" fill="none" stroke-linecap="round"/>
      <!-- tanda tanya -->
      <text x="82" y="58" font-size="18" fill="#925E06">?</text>
      <line x1="26" y1="100" x2="26" y2="185" stroke="#925E06" stroke-width="4" stroke-linecap="round"/>
      <ellipse cx="26" cy="98" rx="6" ry="4.5" fill="#925E06"/>
      <rect x="44" y="150" width="13" height="30" rx="6" fill="#f5c99b"/>
      <rect x="63" y="150" width="13" height="30" rx="6" fill="#f5c99b"/>
      <ellipse cx="50" cy="180" rx="10" ry="5" fill="#351903"/>
      <ellipse cx="69" cy="180" rx="10" ry="5" fill="#351903"/>
      <!-- tangan di telinga -->
      <ellipse cx="38" cy="118" rx="10" ry="6" fill="#f5c99b"/>
      <ellipse cx="82" cy="122" rx="8" ry="5" fill="#f5c99b"/>
    </svg>`,
    tired: `<svg viewBox="0 0 120 220" width="110" height="220">
      <rect x="38" y="100" width="44" height="52" rx="14" fill="#365004"/>
      <circle cx="60" cy="70" r="32" fill="#f5c99b"/>
      <ellipse cx="60" cy="46" rx="22" ry="14" fill="#351903"/>
      <!-- mata setengah tutup -->
      <ellipse cx="51" cy="68" rx="3.5" ry="2" fill="#351903"/>
      <ellipse cx="69" cy="68" rx="3.5" ry="2" fill="#351903"/>
      <!-- keringat -->
      <text x="78" y="55" font-size="14" fill="#8DA432">💧</text>
      <!-- mulut lelah -->
      <path d="M54 82 Q60 80 66 82" stroke="#925E06" stroke-width="1.5" fill="none"/>
      <line x1="26" y1="100" x2="26" y2="185" stroke="#925E06" stroke-width="4" stroke-linecap="round"/>
      <ellipse cx="26" cy="98" rx="6" ry="4.5" fill="#925E06"/>
      <rect x="44" y="150" width="13" height="30" rx="6" fill="#f5c99b"/>
      <rect x="63" y="150" width="13" height="30" rx="6" fill="#f5c99b"/>
      <ellipse cx="50" cy="180" rx="10" ry="5" fill="#351903"/>
      <ellipse cx="69" cy="180" rx="10" ry="5" fill="#351903"/>
      <ellipse cx="38" cy="122" rx="8" ry="5" fill="#f5c99b"/>
      <ellipse cx="82" cy="122" rx="8" ry="5" fill="#f5c99b"/>
    </svg>`,
    lonely: `<svg viewBox="0 0 120 220" width="110" height="220">
      <rect x="38" y="100" width="44" height="52" rx="14" fill="#365004"/>
      <circle cx="60" cy="68" r="32" fill="#f5c99b"/>
      <ellipse cx="60" cy="44" rx="22" ry="14" fill="#351903"/>
      <circle cx="51" cy="66" r="3.5" fill="#351903"/>
      <circle cx="69" cy="66" r="3.5" fill="#351903"/>
      <!-- air mata -->
      <path d="M51 70 Q51 76 50 80" stroke="#8DA432" stroke-width="1.5" fill="none"/>
      <!-- mulut sedih -->
      <path d="M53 86 Q60 82 67 86" stroke="#925E06" stroke-width="2" fill="none" stroke-linecap="round"/>
      <line x1="26" y1="100" x2="26" y2="185" stroke="#925E06" stroke-width="4" stroke-linecap="round"/>
      <ellipse cx="26" cy="98" rx="6" ry="4.5" fill="#925E06"/>
      <rect x="44" y="150" width="13" height="30" rx="6" fill="#f5c99b"/>
      <rect x="63" y="150" width="13" height="30" rx="6" fill="#f5c99b"/>
      <ellipse cx="50" cy="180" rx="10" ry="5" fill="#351903"/>
      <ellipse cx="69" cy="180" rx="10" ry="5" fill="#351903"/>
      <!-- tangan di dada -->
      <ellipse cx="58" cy="122" rx="10" ry="6" fill="#f5c99b"/>
      <ellipse cx="82" cy="122" rx="8" ry="5" fill="#f5c99b"/>
    </svg>`,
    struggling: `<svg viewBox="0 0 120 220" width="110" height="220">
      <rect x="38" y="100" width="44" height="52" rx="14" fill="#365004"/>
      <circle cx="60" cy="68" r="32" fill="#f5c99b"/>
      <ellipse cx="60" cy="44" rx="22" ry="14" fill="#351903"/>
      <circle cx="51" cy="66" r="3.5" fill="#351903"/>
      <circle cx="69" cy="66" r="3.5" fill="#351903"/>
      <!-- alis kerut -->
      <path d="M47 59 Q52 56 57 59" stroke="#351903" stroke-width="2.2" fill="none"/>
      <path d="M63 59 Q68 56 73 59" stroke="#351903" stroke-width="2.2" fill="none"/>
      <ellipse cx="60" cy="76" rx="4" ry="3" fill="#e8a97a"/>
      <!-- mulut berusaha keras -->
      <path d="M54 85 Q60 90 66 85" stroke="#925E06" stroke-width="2" fill="none" stroke-linecap="round"/>
      <line x1="26" y1="100" x2="26" y2="185" stroke="#925E06" stroke-width="4" stroke-linecap="round"/>
      <ellipse cx="26" cy="98" rx="6" ry="4.5" fill="#925E06"/>
      <rect x="44" y="150" width="13" height="30" rx="6" fill="#f5c99b"/>
      <rect x="63" y="150" width="13" height="30" rx="6" fill="#f5c99b"/>
      <ellipse cx="50" cy="180" rx="10" ry="5" fill="#351903"/>
      <ellipse cx="69" cy="180" rx="10" ry="5" fill="#351903"/>
      <!-- tangan pegang HP -->
      <rect x="68" y="108" width="18" height="28" rx="4" fill="#365004"/>
      <ellipse cx="38" cy="122" rx="8" ry="5" fill="#f5c99b"/>
    </svg>`
  },
  lastri: {
    normal: `<svg viewBox="0 0 120 220" width="110" height="220">
      <rect x="34" y="98" width="52" height="56" rx="14" fill="#8DA432"/>
      <rect x="34" y="128" width="52" height="26" rx="6" fill="#365004" opacity="0.5"/>
      <circle cx="60" cy="66" r="30" fill="#c9956b"/>
      <ellipse cx="60" cy="44" rx="20" ry="15" fill="#351903"/>
      <ellipse cx="60" cy="37" rx="9" ry="7" fill="#351903"/>
      <circle cx="51" cy="64" r="3" fill="#351903"/>
      <circle cx="69" cy="64" r="3" fill="#351903"/>
      <path d="M46 72 Q50 74 54 72" stroke="#a07040" stroke-width="1" fill="none"/>
      <path d="M66 72 Q70 74 74 72" stroke="#a07040" stroke-width="1" fill="none"/>
      <ellipse cx="60" cy="73" rx="4" ry="3" fill="#b07840"/>
      <path d="M53 80 Q60 86 67 80" stroke="#925E06" stroke-width="2" fill="none" stroke-linecap="round"/>
      <path d="M20 102 Q44 86 80 102 Q92 108 96 118" stroke="#EDE383" stroke-width="6" fill="none" stroke-linecap="round"/>
      <rect x="44" y="152" width="12" height="28" rx="6" fill="#c9956b"/>
      <rect x="64" y="152" width="12" height="28" rx="6" fill="#c9956b"/>
      <ellipse cx="50" cy="180" rx="9" ry="4.5" fill="#925E06"/>
      <ellipse cx="70" cy="180" rx="9" ry="4.5" fill="#925E06"/>
      <ellipse cx="34" cy="122" rx="8" ry="5" fill="#c9956b"/>
      <ellipse cx="86" cy="122" rx="8" ry="5" fill="#c9956b"/>
    </svg>`,
    confused: `<svg viewBox="0 0 120 220" width="110" height="220">
      <rect x="34" y="98" width="52" height="56" rx="14" fill="#8DA432"/>
      <circle cx="60" cy="66" r="30" fill="#c9956b"/>
      <ellipse cx="60" cy="44" rx="20" ry="15" fill="#351903"/>
      <ellipse cx="60" cy="37" rx="9" ry="7" fill="#351903"/>
      <!-- mata squint (kabur) -->
      <ellipse cx="51" cy="64" rx="4" ry="2" fill="#351903"/>
      <ellipse cx="69" cy="64" rx="4" ry="2" fill="#351903"/>
      <!-- garis kabur di sekitar mata -->
      <path d="M44 61 Q48 65 52 61" stroke="#c9956b" stroke-width="1" fill="none"/>
      <path d="M68 61 Q72 65 76 61" stroke="#c9956b" stroke-width="1" fill="none"/>
      <ellipse cx="60" cy="73" rx="4" ry="3" fill="#b07840"/>
      <path d="M54 82 Q60 79 66 82" stroke="#925E06" stroke-width="1.5" fill="none"/>
      <!-- tanda kacamata mencari -->
      <text x="78" y="56" font-size="14" fill="#8DA432">👓</text>
      <path d="M20 102 Q44 86 80 102 Q92 108 96 118" stroke="#EDE383" stroke-width="6" fill="none" stroke-linecap="round"/>
      <rect x="44" y="152" width="12" height="28" rx="6" fill="#c9956b"/>
      <rect x="64" y="152" width="12" height="28" rx="6" fill="#c9956b"/>
      <ellipse cx="50" cy="180" rx="9" ry="4.5" fill="#925E06"/>
      <ellipse cx="70" cy="180" rx="9" ry="4.5" fill="#925E06"/>
      <ellipse cx="34" cy="122" rx="8" ry="5" fill="#c9956b"/>
      <ellipse cx="86" cy="122" rx="8" ry="5" fill="#c9956b"/>
    </svg>`,
    tired: `<svg viewBox="0 0 120 220" width="110" height="220">
      <rect x="34" y="98" width="52" height="56" rx="14" fill="#8DA432"/>
      <circle cx="60" cy="66" r="30" fill="#c9956b"/>
      <ellipse cx="60" cy="44" rx="20" ry="15" fill="#351903"/>
      <ellipse cx="60" cy="37" rx="9" ry="7" fill="#351903"/>
      <ellipse cx="51" cy="64" rx="3" ry="1.8" fill="#351903"/>
      <ellipse cx="69" cy="64" rx="3" ry="1.8" fill="#351903"/>
      <path d="M54 80 Q60 78 66 80" stroke="#925E06" stroke-width="1.5" fill="none"/>
      <text x="76" y="54" font-size="13" fill="#8DA432">💧</text>
      <path d="M20 102 Q44 86 80 102 Q92 108 96 118" stroke="#EDE383" stroke-width="6" fill="none" stroke-linecap="round"/>
      <rect x="44" y="152" width="12" height="28" rx="6" fill="#c9956b"/>
      <rect x="64" y="152" width="12" height="28" rx="6" fill="#c9956b"/>
      <ellipse cx="50" cy="180" rx="9" ry="4.5" fill="#925E06"/>
      <ellipse cx="70" cy="180" rx="9" ry="4.5" fill="#925E06"/>
      <ellipse cx="34" cy="122" rx="8" ry="5" fill="#c9956b"/>
      <ellipse cx="86" cy="122" rx="8" ry="5" fill="#c9956b"/>
    </svg>`,
    lonely: `<svg viewBox="0 0 120 220" width="110" height="220">
      <rect x="34" y="98" width="52" height="56" rx="14" fill="#8DA432"/>
      <circle cx="60" cy="66" r="30" fill="#c9956b"/>
      <ellipse cx="60" cy="44" rx="20" ry="15" fill="#351903"/>
      <ellipse cx="60" cy="37" rx="9" ry="7" fill="#351903"/>
      <circle cx="51" cy="64" r="3" fill="#351903"/>
      <circle cx="69" cy="64" r="3" fill="#351903"/>
      <path d="M51 68 Q51 74 50 78" stroke="#8DA432" stroke-width="1.5" fill="none"/>
      <path d="M53 82 Q60 78 67 82" stroke="#925E06" stroke-width="2" fill="none" stroke-linecap="round"/>
      <path d="M20 102 Q44 86 80 102 Q92 108 96 118" stroke="#EDE383" stroke-width="6" fill="none" stroke-linecap="round"/>
      <rect x="44" y="152" width="12" height="28" rx="6" fill="#c9956b"/>
      <rect x="64" y="152" width="12" height="28" rx="6" fill="#c9956b"/>
      <ellipse cx="50" cy="180" rx="9" ry="4.5" fill="#925E06"/>
      <ellipse cx="70" cy="180" rx="9" ry="4.5" fill="#925E06"/>
      <ellipse cx="58" cy="118" rx="10" ry="6" fill="#c9956b"/>
      <ellipse cx="86" cy="122" rx="8" ry="5" fill="#c9956b"/>
    </svg>`,
    struggling: `<svg viewBox="0 0 120 220" width="110" height="220">
      <rect x="34" y="98" width="52" height="56" rx="14" fill="#8DA432"/>
      <circle cx="60" cy="66" r="30" fill="#c9956b"/>
      <ellipse cx="60" cy="44" rx="20" ry="15" fill="#351903"/>
      <ellipse cx="60" cy="37" rx="9" ry="7" fill="#351903"/>
      <circle cx="51" cy="64" r="3" fill="#351903"/>
      <circle cx="69" cy="64" r="3" fill="#351903"/>
      <path d="M47 58 Q52 54 57 58" stroke="#351903" stroke-width="2" fill="none"/>
      <path d="M63 58 Q68 54 73 58" stroke="#351903" stroke-width="2" fill="none"/>
      <path d="M54 82 Q60 88 66 82" stroke="#925E06" stroke-width="2" fill="none" stroke-linecap="round"/>
      <path d="M20 102 Q44 86 80 102 Q92 108 96 118" stroke="#EDE383" stroke-width="6" fill="none" stroke-linecap="round"/>
      <rect x="44" y="152" width="12" height="28" rx="6" fill="#c9956b"/>
      <rect x="64" y="152" width="12" height="28" rx="6" fill="#c9956b"/>
      <ellipse cx="50" cy="180" rx="9" ry="4.5" fill="#925E06"/>
      <ellipse cx="70" cy="180" rx="9" ry="4.5" fill="#925E06"/>
      <rect x="66" y="106" width="18" height="28" rx="4" fill="#365004"/>
      <ellipse cx="34" cy="122" rx="8" ry="5" fill="#c9956b"/>
    </svg>`
  },
  broto: {
    normal: `<svg viewBox="0 0 120 220" width="110" height="220">
      <ellipse cx="60" cy="128" rx="32" ry="38" fill="#925E06"/>
      <circle cx="60" cy="70" r="34" fill="#e8b07a"/>
      <path d="M28 66 Q30 48 42 44" stroke="#8c7000" stroke-width="4" fill="none" stroke-linecap="round"/>
      <path d="M92 66 Q90 48 78 44" stroke="#8c7000" stroke-width="4" fill="none" stroke-linecap="round"/>
      <circle cx="49" cy="68" r="9" fill="none" stroke="#365004" stroke-width="2.5"/>
      <circle cx="71" cy="68" r="9" fill="none" stroke="#365004" stroke-width="2.5"/>
      <line x1="58" y1="68" x2="62" y2="68" stroke="#365004" stroke-width="2.5"/>
      <line x1="27" y1="68" x2="40" y2="68" stroke="#365004" stroke-width="2.5"/>
      <line x1="80" y1="68" x2="93" y2="68" stroke="#365004" stroke-width="2.5"/>
      <circle cx="49" cy="68" r="3" fill="#351903"/>
      <circle cx="71" cy="68" r="3" fill="#351903"/>
      <ellipse cx="60" cy="80" rx="5" ry="4" fill="#c9956b"/>
      <path d="M48 90 Q55 93 60 91 Q65 93 72 90" stroke="#351903" stroke-width="2.5" fill="none"/>
      <rect x="40" y="162" width="14" height="26" rx="6" fill="#e8b07a"/>
      <rect x="66" y="162" width="14" height="26" rx="6" fill="#e8b07a"/>
      <ellipse cx="47" cy="188" rx="11" ry="5" fill="#351903"/>
      <ellipse cx="73" cy="188" rx="11" ry="5" fill="#351903"/>
      <ellipse cx="28" cy="132" rx="9" ry="6" fill="#e8b07a"/>
      <ellipse cx="92" cy="132" rx="9" ry="6" fill="#e8b07a"/>
    </svg>`,
    confused: `<svg viewBox="0 0 120 220" width="110" height="220">
      <ellipse cx="60" cy="128" rx="32" ry="38" fill="#925E06"/>
      <circle cx="60" cy="70" r="34" fill="#e8b07a"/>
      <path d="M28 66 Q30 48 42 44" stroke="#8c7000" stroke-width="4" fill="none" stroke-linecap="round"/>
      <path d="M92 66 Q90 48 78 44" stroke="#8c7000" stroke-width="4" fill="none" stroke-linecap="round"/>
      <circle cx="49" cy="68" r="9" fill="none" stroke="#365004" stroke-width="2.5"/>
      <circle cx="71" cy="68" r="9" fill="none" stroke="#365004" stroke-width="2.5"/>
      <line x1="58" y1="68" x2="62" y2="68" stroke="#365004" stroke-width="2.5"/>
      <circle cx="49" cy="68" r="3" fill="#351903"/>
      <circle cx="71" cy="68" r="3" fill="#351903"/>
      <path d="M46 60 Q50 55 54 60" stroke="#351903" stroke-width="2" fill="none"/>
      <path d="M66 60 Q70 55 74 60" stroke="#351903" stroke-width="2" fill="none"/>
      <ellipse cx="60" cy="80" rx="5" ry="4" fill="#c9956b"/>
      <path d="M50 92 Q60 88 70 92" stroke="#351903" stroke-width="2" fill="none"/>
      <text x="84" y="58" font-size="20" fill="#925E06">?</text>
      <rect x="40" y="162" width="14" height="26" rx="6" fill="#e8b07a"/>
      <rect x="66" y="162" width="14" height="26" rx="6" fill="#e8b07a"/>
      <ellipse cx="47" cy="188" rx="11" ry="5" fill="#351903"/>
      <ellipse cx="73" cy="188" rx="11" ry="5" fill="#351903"/>
      <ellipse cx="28" cy="132" rx="9" ry="6" fill="#e8b07a"/>
      <ellipse cx="92" cy="132" rx="9" ry="6" fill="#e8b07a"/>
    </svg>`,
    tired: `<svg viewBox="0 0 120 220" width="110" height="220">
      <ellipse cx="60" cy="128" rx="32" ry="38" fill="#925E06"/>
      <circle cx="60" cy="72" r="34" fill="#e8b07a"/>
      <path d="M28 68 Q30 50 42 46" stroke="#8c7000" stroke-width="4" fill="none" stroke-linecap="round"/>
      <path d="M92 68 Q90 50 78 46" stroke="#8c7000" stroke-width="4" fill="none" stroke-linecap="round"/>
      <circle cx="49" cy="70" r="9" fill="none" stroke="#365004" stroke-width="2.5"/>
      <circle cx="71" cy="70" r="9" fill="none" stroke="#365004" stroke-width="2.5"/>
      <line x1="58" y1="70" x2="62" y2="70" stroke="#365004" stroke-width="2.5"/>
      <!-- mata setengah tutup -->
      <ellipse cx="49" cy="70" rx="4" ry="2" fill="#351903"/>
      <ellipse cx="71" cy="70" rx="4" ry="2" fill="#351903"/>
      <path d="M50 90 Q60 88 70 90" stroke="#351903" stroke-width="2" fill="none"/>
      <text x="80" y="56" font-size="13" fill="#c0392b">❤️</text>
      <text x="78" y="72" font-size="10" fill="#c9956b">💢</text>
      <rect x="40" y="162" width="14" height="26" rx="6" fill="#e8b07a"/>
      <rect x="66" y="162" width="14" height="26" rx="6" fill="#e8b07a"/>
      <ellipse cx="47" cy="188" rx="11" ry="5" fill="#351903"/>
      <ellipse cx="73" cy="188" rx="11" ry="5" fill="#351903"/>
      <!-- tangan di dada -->
      <ellipse cx="55" cy="130" rx="12" ry="7" fill="#e8b07a"/>
      <ellipse cx="92" cy="132" rx="9" ry="6" fill="#e8b07a"/>
    </svg>`,
    lonely: `<svg viewBox="0 0 120 220" width="110" height="220">
      <ellipse cx="60" cy="128" rx="32" ry="38" fill="#925E06"/>
      <circle cx="60" cy="70" r="34" fill="#e8b07a"/>
      <path d="M28 66 Q30 48 42 44" stroke="#8c7000" stroke-width="4" fill="none" stroke-linecap="round"/>
      <path d="M92 66 Q90 48 78 44" stroke="#8c7000" stroke-width="4" fill="none" stroke-linecap="round"/>
      <circle cx="49" cy="68" r="9" fill="none" stroke="#365004" stroke-width="2.5"/>
      <circle cx="71" cy="68" r="9" fill="none" stroke="#365004" stroke-width="2.5"/>
      <line x1="58" y1="68" x2="62" y2="68" stroke="#365004" stroke-width="2.5"/>
      <circle cx="49" cy="68" r="3" fill="#351903"/>
      <circle cx="71" cy="68" r="3" fill="#351903"/>
      <path d="M50 76 Q50 82 49 86" stroke="#8DA432" stroke-width="1.5" fill="none"/>
      <path d="M50 94 Q60 90 70 94" stroke="#351903" stroke-width="2" fill="none"/>
      <rect x="40" y="162" width="14" height="26" rx="6" fill="#e8b07a"/>
      <rect x="66" y="162" width="14" height="26" rx="6" fill="#e8b07a"/>
      <ellipse cx="47" cy="188" rx="11" ry="5" fill="#351903"/>
      <ellipse cx="73" cy="188" rx="11" ry="5" fill="#351903"/>
      <ellipse cx="28" cy="132" rx="9" ry="6" fill="#e8b07a"/>
      <ellipse cx="92" cy="132" rx="9" ry="6" fill="#e8b07a"/>
    </svg>`,
    struggling: `<svg viewBox="0 0 120 220" width="110" height="220">
      <ellipse cx="60" cy="128" rx="32" ry="38" fill="#925E06"/>
      <circle cx="60" cy="70" r="34" fill="#e8b07a"/>
      <path d="M28 66 Q30 48 42 44" stroke="#8c7000" stroke-width="4" fill="none" stroke-linecap="round"/>
      <path d="M92 66 Q90 48 78 44" stroke="#8c7000" stroke-width="4" fill="none" stroke-linecap="round"/>
      <circle cx="49" cy="68" r="9" fill="none" stroke="#365004" stroke-width="2.5"/>
      <circle cx="71" cy="68" r="9" fill="none" stroke="#365004" stroke-width="2.5"/>
      <line x1="58" y1="68" x2="62" y2="68" stroke="#365004" stroke-width="2.5"/>
      <circle cx="49" cy="68" r="3" fill="#351903"/>
      <circle cx="71" cy="68" r="3" fill="#351903"/>
      <path d="M46 60 Q50 55 54 60" stroke="#351903" stroke-width="2.2" fill="none"/>
      <path d="M66 60 Q70 55 74 60" stroke="#351903" stroke-width="2.2" fill="none"/>
      <path d="M50 92 Q56 97 70 92" stroke="#351903" stroke-width="2" fill="none" stroke-linecap="round"/>
      <!-- HP kecil -->
      <rect x="68" y="122" width="18" height="28" rx="4" fill="#365004"/>
      <rect x="40" y="162" width="14" height="26" rx="6" fill="#e8b07a"/>
      <rect x="66" y="162" width="14" height="26" rx="6" fill="#e8b07a"/>
      <ellipse cx="47" cy="188" rx="11" ry="5" fill="#351903"/>
      <ellipse cx="73" cy="188" rx="11" ry="5" fill="#351903"/>
      <ellipse cx="28" cy="132" rx="9" ry="6" fill="#e8b07a"/>
    </svg>`
  },
  sari: {
    normal: `<svg viewBox="0 0 120 220" width="110" height="220">
      <path d="M60 100 Q46 118 44 140 Q44 158 48 172" stroke="#EDE383" stroke-width="32" stroke-linecap="round" fill="none"/>
      <circle cx="66" cy="66" r="26" fill="#d4a070"/>
      <ellipse cx="66" cy="47" rx="18" ry="13" fill="#f0ece0"/>
      <ellipse cx="66" cy="41" rx="8" ry="6" fill="#e8e4d8"/>
      <circle cx="59" cy="65" r="2.8" fill="#351903"/>
      <circle cx="73" cy="65" r="2.8" fill="#351903"/>
      <path d="M55 56 Q59 54 63 56" stroke="#b08050" stroke-width="1" fill="none"/>
      <path d="M69 56 Q73 54 77 56" stroke="#b08050" stroke-width="1" fill="none"/>
      <path d="M54 72 Q57 74 60 72" stroke="#b08050" stroke-width="1" fill="none"/>
      <path d="M68 72 Q71 74 74 72" stroke="#b08050" stroke-width="1" fill="none"/>
      <ellipse cx="66" cy="74" rx="3.5" ry="2.5" fill="#b08050"/>
      <path d="M60 80 Q66 84 72 80" stroke="#925E06" stroke-width="1.5" fill="none" stroke-linecap="round"/>
      <line x1="20" y1="102" x2="20" y2="188" stroke="#925E06" stroke-width="4" stroke-linecap="round"/>
      <ellipse cx="20" cy="100" rx="5" ry="4" fill="#925E06"/>
      <ellipse cx="40" cy="130" rx="8" ry="5" fill="#d4a070"/>
      <rect x="40" y="168" width="11" height="22" rx="5.5" fill="#d4a070"/>
      <rect x="56" y="168" width="11" height="22" rx="5.5" fill="#d4a070"/>
      <ellipse cx="45" cy="190" rx="8" ry="4" fill="#925E06"/>
      <ellipse cx="61" cy="190" rx="8" ry="4" fill="#925E06"/>
    </svg>`,
    confused: `<svg viewBox="0 0 120 220" width="110" height="220">
      <path d="M60 100 Q46 118 44 140 Q44 158 48 172" stroke="#EDE383" stroke-width="32" stroke-linecap="round" fill="none"/>
      <circle cx="66" cy="66" r="26" fill="#d4a070"/>
      <ellipse cx="66" cy="47" rx="18" ry="13" fill="#f0ece0"/>
      <ellipse cx="66" cy="41" rx="8" ry="6" fill="#e8e4d8"/>
      <circle cx="59" cy="65" r="2.8" fill="#351903"/>
      <circle cx="73" cy="65" r="2.8" fill="#351903"/>
      <!-- alis keheranan -->
      <path d="M55 57 Q59 53 63 57" stroke="#351903" stroke-width="2" fill="none"/>
      <path d="M69 57 Q73 53 77 57" stroke="#351903" stroke-width="2" fill="none"/>
      <ellipse cx="66" cy="74" rx="3.5" ry="2.5" fill="#b08050"/>
      <path d="M61 82 Q66 79 71 82" stroke="#925E06" stroke-width="1.5" fill="none"/>
      <text x="80" y="58" font-size="16" fill="#925E06">?</text>
      <line x1="20" y1="102" x2="20" y2="188" stroke="#925E06" stroke-width="4" stroke-linecap="round"/>
      <ellipse cx="20" cy="100" rx="5" ry="4" fill="#925E06"/>
      <ellipse cx="40" cy="130" rx="8" ry="5" fill="#d4a070"/>
      <rect x="40" y="168" width="11" height="22" rx="5.5" fill="#d4a070"/>
      <rect x="56" y="168" width="11" height="22" rx="5.5" fill="#d4a070"/>
      <ellipse cx="45" cy="190" rx="8" ry="4" fill="#925E06"/>
      <ellipse cx="61" cy="190" rx="8" ry="4" fill="#925E06"/>
    </svg>`,
    tired: `<svg viewBox="0 0 120 220" width="110" height="220">
      <path d="M60 100 Q46 118 44 140 Q44 158 48 172" stroke="#EDE383" stroke-width="32" stroke-linecap="round" fill="none"/>
      <circle cx="66" cy="66" r="26" fill="#d4a070"/>
      <ellipse cx="66" cy="47" rx="18" ry="13" fill="#f0ece0"/>
      <ellipse cx="66" cy="41" rx="8" ry="6" fill="#e8e4d8"/>
      <ellipse cx="59" cy="65" rx="3" ry="1.8" fill="#351903"/>
      <ellipse cx="73" cy="65" rx="3" ry="1.8" fill="#351903"/>
      <path d="M62 80 Q66 78 70 80" stroke="#925E06" stroke-width="1.5" fill="none"/>
      <text x="78" y="56" font-size="12" fill="#8DA432">💧</text>
      <!-- tangan gemetar (zigzag) -->
      <path d="M38 128 Q42 124 46 128 Q50 132 54 128" stroke="#d4a070" stroke-width="5" fill="none" stroke-linecap="round"/>
      <line x1="20" y1="102" x2="20" y2="188" stroke="#925E06" stroke-width="4" stroke-linecap="round"/>
      <ellipse cx="20" cy="100" rx="5" ry="4" fill="#925E06"/>
      <rect x="40" y="168" width="11" height="22" rx="5.5" fill="#d4a070"/>
      <rect x="56" y="168" width="11" height="22" rx="5.5" fill="#d4a070"/>
      <ellipse cx="45" cy="190" rx="8" ry="4" fill="#925E06"/>
      <ellipse cx="61" cy="190" rx="8" ry="4" fill="#925E06"/>
    </svg>`,
    lonely: `<svg viewBox="0 0 120 220" width="110" height="220">
      <path d="M60 100 Q46 118 44 140 Q44 158 48 172" stroke="#EDE383" stroke-width="32" stroke-linecap="round" fill="none"/>
      <circle cx="66" cy="66" r="26" fill="#d4a070"/>
      <ellipse cx="66" cy="47" rx="18" ry="13" fill="#f0ece0"/>
      <ellipse cx="66" cy="41" rx="8" ry="6" fill="#e8e4d8"/>
      <circle cx="59" cy="65" r="2.8" fill="#351903"/>
      <circle cx="73" cy="65" r="2.8" fill="#351903"/>
      <path d="M59 69 Q59 75 58 79" stroke="#8DA432" stroke-width="1.5" fill="none"/>
      <path d="M60 82 Q66 78 72 82" stroke="#925E06" stroke-width="1.5" fill="none" stroke-linecap="round"/>
      <line x1="20" y1="102" x2="20" y2="188" stroke="#925E06" stroke-width="4" stroke-linecap="round"/>
      <ellipse cx="20" cy="100" rx="5" ry="4" fill="#925E06"/>
      <ellipse cx="40" cy="130" rx="8" ry="5" fill="#d4a070"/>
      <rect x="40" y="168" width="11" height="22" rx="5.5" fill="#d4a070"/>
      <rect x="56" y="168" width="11" height="22" rx="5.5" fill="#d4a070"/>
      <ellipse cx="45" cy="190" rx="8" ry="4" fill="#925E06"/>
      <ellipse cx="61" cy="190" rx="8" ry="4" fill="#925E06"/>
    </svg>`,
    struggling: `<svg viewBox="0 0 120 220" width="110" height="220">
      <path d="M60 100 Q46 118 44 140 Q44 158 48 172" stroke="#EDE383" stroke-width="32" stroke-linecap="round" fill="none"/>
      <circle cx="66" cy="66" r="26" fill="#d4a070"/>
      <ellipse cx="66" cy="47" rx="18" ry="13" fill="#f0ece0"/>
      <ellipse cx="66" cy="41" rx="8" ry="6" fill="#e8e4d8"/>
      <circle cx="59" cy="65" r="2.8" fill="#351903"/>
      <circle cx="73" cy="65" r="2.8" fill="#351903"/>
      <path d="M55 57 Q59 53 63 57" stroke="#351903" stroke-width="2" fill="none"/>
      <path d="M69 57 Q73 53 77 57" stroke="#351903" stroke-width="2" fill="none"/>
      <path d="M61 82 Q66 87 71 82" stroke="#925E06" stroke-width="1.5" fill="none" stroke-linecap="round"/>
      <!-- tangan gemetar di HP -->
      <path d="M38 120 Q43 116 48 120 Q53 124 58 120" stroke="#d4a070" stroke-width="4.5" fill="none" stroke-linecap="round"/>
      <rect x="56" y="110" width="16" height="24" rx="4" fill="#365004"/>
      <line x1="20" y1="102" x2="20" y2="188" stroke="#925E06" stroke-width="4" stroke-linecap="round"/>
      <ellipse cx="20" cy="100" rx="5" ry="4" fill="#925E06"/>
      <rect x="40" y="168" width="11" height="22" rx="5.5" fill="#d4a070"/>
      <rect x="56" y="168" width="11" height="22" rx="5.5" fill="#d4a070"/>
      <ellipse cx="45" cy="190" rx="8" ry="4" fill="#925E06"/>
      <ellipse cx="61" cy="190" rx="8" ry="4" fill="#925E06"/>
    </svg>`
  }
};

// ── HELPERS ──
function goTo(pageId) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  const target = document.getElementById(pageId);
  target.classList.add('active');
  target.style.display = 'flex';
  window.scrollTo(0, 0);
}

function showToast(msg) {
  let toast = document.getElementById('toast');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'toast';
    toast.className = 'toast';
    document.body.appendChild(toast);
  }
  toast.textContent = msg;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 2800);
}

// ── CHARACTER SELECTION ──
function selectChar(idx) {
  selectedChar = characters[idx];

  document.querySelectorAll('.char-card').forEach((c, i) => {
    c.classList.toggle('selected', i === idx);
  });

  const btn = document.getElementById('btn-start-game');
  if (btn) {
    btn.classList.remove('btn-start-inactive');
    btn.classList.add('btn-ready');
    btn.textContent = 'Mulai Bermain →';
  }

  showToast(`${selectedChar.name} dipilih!`);
}

// ── GAME INIT ──
function startGame() {
  if (!selectedChar) {
    // Goyangkan grid karakter sebagai petunjuk visual
    const grid = document.getElementById('char-grid');
    if (grid) {
      grid.classList.add('shake');
      setTimeout(() => grid.classList.remove('shake'), 500);
    }
    showToast('Pilih dulu salah satu karakter 👆');
    return;
  }
  currentScenario = 0;
  empathyPoints = 0;
  choicesMade = [];
  updateEmpathyUI();
  buildProgressDots();
  renderScenario();
  goTo('page-game');
}

function buildProgressDots() {
  const container = document.getElementById('progress-dots');
  container.innerHTML = '';
  scenarios.forEach((_, i) => {
    const dot = document.createElement('div');
    dot.className = 'dot';
    dot.id = `dot-${i}`;
    container.appendChild(dot);
  });
  updateProgressDots();
}

function updateProgressDots() {
  scenarios.forEach((_, i) => {
    const dot = document.getElementById(`dot-${i}`);
    if (!dot) return;
    dot.className = 'dot';
    if (i < currentScenario) dot.classList.add('done');
    else if (i === currentScenario) dot.classList.add('active');
  });
}

// ── RENDER SCENARIO ──
function renderScenario() {
  const sc = scenarios[currentScenario];
  const char = selectedChar;

  // Header
  document.getElementById('game-char-name').textContent = char.name;
  document.getElementById('game-avatar').innerHTML = char.emoji;
  document.getElementById('scenario-label').textContent = `Skenario ${currentScenario + 1} dari ${scenarios.length}`;
  updateProgressDots();

  // Scene
  const bg = document.getElementById('scene-bg');
  bg.className = 'scene-bg ' + sc.bgClass;

  // Character SVG with expression
  const charEl = document.getElementById('scene-char');
  const expression = sc.expression || 'normal';
  const svgMap = charSVGs[char.svgKey] || charSVGs['soekarno'];
  charEl.innerHTML = svgMap[expression] || svgMap['normal'];

  // Scene effect
  const effect = document.getElementById('scene-effect');
  effect.textContent = '';

  // Dialog
  document.getElementById('dialog-char-name').textContent = char.name + ' berkata:';
  typeText('dialog-text', sc.description(char));

  // Choices
  const area = document.getElementById('choices-area');
  area.innerHTML = '';
  document.getElementById('consequence-box').classList.add('hidden');

  setTimeout(() => {
    sc.choices.forEach((choice, idx) => {
      const btn = document.createElement('button');
      btn.className = `choice-btn ${choice.type}`;
      btn.textContent = choice.text;
      btn.onclick = () => makeChoice(idx);
      area.appendChild(btn);
    });
  }, 600);
}

// ── TYPE TEXT EFFECT ──
function typeText(elId, text, speed = 20) {
  const el = document.getElementById(elId);
  el.textContent = '';
  let i = 0;
  const interval = setInterval(() => {
    el.textContent += text[i];
    i++;
    if (i >= text.length) clearInterval(interval);
  }, speed);
}

// ── MAKE CHOICE ──
function makeChoice(choiceIdx) {
  const sc = scenarios[currentScenario];
  const choice = sc.choices[choiceIdx];

  empathyPoints += choice.points;
  choicesMade.push({ scenario: sc.id, choiceIdx, points: choice.points });

  // Disable all choice buttons
  document.querySelectorAll('.choice-btn').forEach(b => {
    b.disabled = true;
    b.style.opacity = '0.5';
  });

  // Show consequence
  const box = document.getElementById('consequence-box');
  box.classList.remove('hidden');
  document.getElementById('consequence-text').textContent = choice.consequence;

  // Update next button label
  const nextBtn = document.getElementById('next-scenario-btn');
  nextBtn.textContent = currentScenario < scenarios.length - 1 ? 'Skenario Berikutnya →' : 'Lihat Hasil →';

  updateEmpathyUI();
  applyChoiceEffect(choice.type);
}

function applyChoiceEffect(type) {
  if (type === 'bad') {
    document.getElementById('page-game').classList.add('shake');
    setTimeout(() => document.getElementById('page-game').classList.remove('shake'), 500);
  }
}

function updateEmpathyUI() {
  const max = scenarios.length * 20;
  const pct = (empathyPoints / max) * 100;
  document.getElementById('empathy-fill').style.width = pct + '%';
  document.getElementById('empathy-score').textContent = empathyPoints;
}

// ── NEXT SCENARIO ──
function nextScenario() {
  currentScenario++;
  if (currentScenario >= scenarios.length) {
    showReflection();
  } else {
    renderScenario();
  }
}

// ── REFLECTION ──
function showReflection() {
  const char = selectedChar;
  const max = scenarios.length * 20;
  const pct = Math.round((empathyPoints / max) * 100);

  // Reflection char SVG
  document.getElementById('reflection-char').innerHTML =
    (charSVGs[char.svgKey] || charSVGs['soekarno'])['normal'];

  document.getElementById('reflection-name-text').textContent =
    `Kamu telah menjalani sehari sebagai ${char.name}, ${char.age} tahun.`;

  document.getElementById('final-score').textContent = empathyPoints;

  // Message based on score
  let msg;
  if (pct >= 80) {
    msg = `Luar biasa! Kamu menunjukkan empati yang dalam. Setiap pilihan yang kamu buat hari ini mencerminkan kepekaan dan rasa hormat yang tulus kepada ${char.name}. Dunia akan jauh lebih baik jika lebih banyak orang berpikir sepertimu.`;
  } else if (pct >= 50) {
    msg = `Bagus! Kamu sudah mencoba memahami kehidupan ${char.name}. Ada beberapa momen sulit, tapi kamu terus berusaha. Kepedulianmu nyata — teruslah mengembangkannya dalam kehidupan sehari-hari.`;
  } else {
    msg = `Terima kasih sudah mencoba. Menjadi lansia itu tidak mudah — dan kadang kita baru sadar betapa beratnya ketika kita merasakan sendiri. Ini adalah awal yang baik untuk mulai lebih peka terhadap lansia di sekitarmu.`;
  }
  document.getElementById('reflection-message').textContent = msg;
  document.getElementById('empathy-circle').style.background =
    pct >= 80 ? '#365004' : pct >= 50 ? '#8DA432' : '#925E06';

  // Facts
  const grid = document.getElementById('facts-grid');
  grid.innerHTML = '';
  globalFacts.forEach(f => {
    const card = document.createElement('div');
    card.className = 'fact-card';
    card.innerHTML = `<strong>${f.title}</strong>${f.text}`;
    grid.appendChild(card);
  });

  goTo('page-reflection');
}

// ── SHARE ──
function shareGame() {
  if (navigator.share) {
    navigator.share({
      title: 'Sehari Jadi Lansia',
      text: `Aku baru merasakan hidup sebagai lansia dan mendapat ${empathyPoints} poin empati! Coba juga yuk.`,
      url: window.location.href
    });
  } else {
    navigator.clipboard.writeText(window.location.href).then(() => {
      showToast('Link berhasil disalin! Bagikan ke temanmu 🌿');
    });
  }
}

// ── RESTART ──
function restartGame() {
  selectedChar = null;
  currentScenario = 0;
  empathyPoints = 0;
  choicesMade = [];
  document.querySelectorAll('.char-card').forEach(c => c.classList.remove('selected'));
  const btn = document.getElementById('btn-start-game');
  if (btn) {
    btn.classList.remove('btn-ready');
    btn.classList.add('btn-start-inactive');
  }
  goTo('page-landing');
}
