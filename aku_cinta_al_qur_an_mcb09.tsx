import React, { useState, useEffect, useRef } from 'react';
import {
  Star,
  Trophy,
  BookOpen,
  ShieldCheck,
  User,
  Users,
  Volume2,
  VolumeX,
  LogOut,
  Lock,
  CheckCircle2,
  Play,
  ArrowLeft,
  ArrowRight,
  RotateCcw,
  Award,
  Printer,
  Plus,
  KeyRound,
  Sparkles,
  Heart,
  X,
  AlertCircle,
  LayoutDashboard,
  Compass,
} from 'lucide-react';

// ============================================================================
// KONSTANTA & DATA MATERI 10 DUNIA PEMBELAJARAN
// ============================================================================

const HIJAIYAH_DATA = [
  { char: 'ا', name: 'Alif', hint: 'Tegak lurus seperti tiang' },
  { char: 'ب', name: 'Ba', hint: 'Satu titik di bawah' },
  { char: 'ت', name: 'Ta', hint: 'Dua titik di atas' },
  { char: 'ث', name: 'Tsa', hint: 'Tiga titik di atas' },
  { char: 'ج', name: 'Jim', hint: 'Satu titik di perut' },
  { char: 'ح', name: 'Ha', hint: 'Tidak punya titik' },
  { char: 'خ', name: 'Kha', hint: 'Satu titik di atas' },
  { char: 'د', name: 'Dal', hint: 'Seperti paruh burung, tanpa titik' },
  { char: 'ذ', name: 'Dzal', hint: 'Seperti Dal dengan satu titik di atas' },
  { char: 'ر', name: 'Ra', hint: 'Melengkung ke bawah, tanpa titik' },
  { char: 'ز', name: 'Zai', hint: 'Seperti Ra dengan satu titik di atas' },
  { char: 'س', name: 'Sin', hint: 'Tiga gigi tanpa titik' },
  { char: 'ش', name: 'Syin', hint: 'Tiga gigi dengan tiga titik di atas' },
  { char: 'ص', name: 'Shad', hint: 'Perut bulat tanpa titik' },
  { char: 'ض', name: 'Dhad', hint: 'Seperti Shad dengan satu titik di atas' },
  { char: 'ط', name: 'Tha', hint: 'Punya tiang dan perut, tanpa titik' },
  { char: 'ظ', name: 'Zha', hint: 'Seperti Tha dengan satu titik di atas' },
  { char: 'ع', name: 'Ain', hint: 'Lengkungan terbuka tanpa titik' },
  { char: 'غ', name: 'Ghain', hint: 'Seperti Ain dengan satu titik di atas' },
  { char: 'ف', name: 'Fa', hint: 'Kepala bulat, satu titik di atas' },
  { char: 'ق', name: 'Qaf', hint: 'Kepala bulat, dua titik di atas' },
  { char: 'ك', name: 'Kaf', hint: 'Ada hamzah kecil di dalamnya' },
  { char: 'ل', name: 'Lam', hint: 'Seperti kail pancing' },
  { char: 'م', name: 'Mim', hint: 'Kepala kecil dan ekor ke bawah' },
  { char: 'ن', name: 'Nun', hint: 'Mangkuk dengan satu titik di atas' },
  { char: 'و', name: 'Wau', hint: 'Seperti angka 9 terbalik' },
  { char: 'ه', name: 'Ha', hint: 'Bulat seperti pita' },
  { char: 'لا', name: 'Lam Alif', hint: 'Gabungan huruf Lam dan Alif' },
  { char: 'ء', name: 'Hamzah', hint: 'Bentuk kecil melengkung' },
  { char: 'ي', name: 'Ya', hint: 'Dua titik di bawah' },
];

const WORLDS_DATA = [
  {
    id: 1,
    title: "Yuk, Kenali Al-Qur'an",
    subtitle: 'Mengenal kitab suci umat Islam',
    badgeName: 'Penjelajah Awal',
    color: 'from-emerald-500 to-teal-600',
    accent: 'bg-emerald-100 text-emerald-800',
    type: 'quiz',
    lessons: [
      "Al-Qur'an adalah kitab suci umat Islam yang berisi firman Allah SWT.",
      "Al-Qur'an diturunkan kepada Nabi Muhammad SAW melalui Malaikat Jibril.",
      "Belajar mengaji membuat hati tenang dan mendapat pahala dari Allah."
    ],
    questions: [
      {
        q: "Siapakah yang menciptakan dan menurunkan Al-Qur'an?",
        options: ['Allah SWT', 'Manusia', 'Malaikat', 'Raja'],
        answer: 0,
        explain: "Benar sekali! Al-Qur'an adalah firman Allah SWT yang menjadi pedoman hidup kita."
      },
      {
        q: "Melalui malaikat siapa Al-Qur'an diturunkan?",
        options: ['Malaikat Mikail', 'Malaikat Jibril', 'Malaikat Israfil', 'Malaikat Malik'],
        answer: 1,
        explain: "Hebat! Malaikat Jibril bertugas menyampaikan wahyu kepada Nabi Muhammad SAW."
      },
      {
        q: "Kepada nabi siapa Al-Qur'an diturunkan?",
        options: ['Nabi Musa AS', 'Nabi Ibrahim AS', 'Nabi Muhammad SAW', 'Nabi Isa AS'],
        answer: 2,
        explain: "MasyaAllah, tepat! Nabi Muhammad SAW adalah nabi terakhir umat Islam."
      }
    ]
  },
  {
    id: 2,
    title: 'Aku Senang Belajar Mengaji',
    subtitle: 'Kebiasaan baik setiap hari',
    badgeName: 'Pejuang Mengaji',
    color: 'from-sky-500 to-blue-600',
    accent: 'bg-sky-100 text-sky-800',
    type: 'habit',
    lessons: [
      'Belajar mengaji bisa dilakukan di rumah, masjid, atau TPQ bersama ustaz dan ustazah.',
      'Jika ada huruf yang belum hafal, kita tidak boleh mudah menyerah.',
      'Membiasakan mengaji setiap hari membuat bacaan kita semakin lancar.'
    ],
    questions: [
      {
        q: 'Saat belajar mengaji dan merasa kesulitan, apa yang harus dilakukan?',
        options: ['Berhenti dan marah', 'Berusaha lagi dengan sabar', 'Pergi bermain', 'Menangis terus'],
        answer: 1,
        explain: 'Anak hebat selalu sabar dan terus berusaha saat belajar!'
      },
      {
        q: 'Di mana tempat yang baik untuk belajar mengaji bersama ustaz/ustazah?',
        options: ['TPQ dan Masjid', 'Di tengah jalan', 'Di tempat yang ramai suara TV', 'Sambil berlari'],
        answer: 0,
        explain: 'Betul! TPQ, masjid, dan rumah yang tenang adalah tempat terbaik untuk mengaji.'
      },
      {
        q: 'Kapan sebaiknya kita belajar mengaji?',
        options: ['Sebulan sekali', 'Kalau sedang mau saja', 'Rutin setiap hari', 'Saat sudah besar nanti'],
        answer: 2,
        explain: 'MasyaAllah! Sedikit demi sedikit tetapi rutin setiap hari sangat disukai Allah.'
      }
    ]
  },
  {
    id: 3,
    title: 'Mengenal Huruf Hijaiyah',
    subtitle: 'Belajar 29 huruf & titiknya',
    badgeName: 'Sahabat Hijaiyah',
    color: 'from-amber-500 to-orange-500',
    accent: 'bg-amber-100 text-amber-800',
    type: 'hijaiyah',
    lessons: [
      'Huruf Hijaiyah ditulis dari kanan ke kiri.',
      'Kenali bentuk dan jumlah titik setiap huruf agar tidak tertukar.',
      'Contoh: Ba (ب) punya 1 titik di bawah, Ta (ت) 2 titik di atas, Tsa (ث) 3 titik di atas.'
    ],
    questions: [
      { q: 'Manakah huruf "Ba"?', targetArabic: 'ب', options: ['ا', 'ب', 'ت', 'ث'], answer: 1, explain: 'Benar! Ba memiliki 1 titik di bawah.' },
      { q: 'Manakah huruf "Jim"?', targetArabic: 'ج', options: ['ج', 'ح', 'خ', 'د'], answer: 0, explain: 'Pintar! Jim memiliki 1 titik di tengah perut.' },
      { q: 'Manakah huruf "Syin"?', targetArabic: 'ش', options: ['س', 'ص', 'ش', 'ض'], answer: 2, explain: 'Hebat! Syin memiliki 3 titik di atas.' },
      { q: 'Manakah huruf "Nun"?', targetArabic: 'ن', options: ['م', 'و', 'ي', 'ن'], answer: 3, explain: 'Tepat! Nun berbentuk mangkuk dengan 1 titik di atas.' }
    ]
  },
  {
    id: 4,
    title: 'Mengenal Harakat',
    subtitle: 'Fathah, Kasrah, Dammah & Tanwin',
    badgeName: 'Ahli Harakat',
    color: 'from-emerald-600 to-green-700',
    accent: 'bg-emerald-100 text-emerald-900',
    type: 'harakat',
    lessons: [
      'Fathah (ـَ) berada di atas huruf dan berbunyi "A". Contoh: بَ (Ba).',
      'Kasrah (ـِ) berada di bawah huruf dan berbunyi "I". Contoh: بِ (Bi).',
      'Dammah (ـُ) berada di atas huruf seperti wau kecil dan berbunyi "U". Contoh: بُ (Bu).'
    ],
    questions: [
      { q: 'Bagaimana bunyi huruf ini?', displayArabic: 'بَ', options: ['Ba', 'Bi', 'Bu', 'Ta'], answer: 0, explain: 'Fathah di atas berbunyi A, jadi dibaca Ba!' },
      { q: 'Bagaimana bunyi huruf ini?', displayArabic: 'تِ', options: ['Ta', 'Ti', 'Tu', 'Ja'], answer: 1, explain: 'Kasrah di bawah berbunyi I, jadi dibaca Ti!' },
      { q: 'Bagaimana bunyi huruf ini?', displayArabic: 'جُ', options: ['Ja', 'Ji', 'Ju', 'Ba'], answer: 2, explain: 'Dammah di atas berbunyi U, jadi dibaca Ju!' },
      { q: 'Tanda garis miring di atas huruf disebut?', options: ['Kasrah', 'Dammah', 'Fathah', 'Sukun'], answer: 2, explain: 'Benar! Fathah adalah tanda di atas huruf yang berbunyi A.' }
    ]
  },
  {
    id: 5,
    title: 'Belajar Membaca Hijaiyah',
    subtitle: 'Membaca dua huruf berharakat',
    badgeName: 'Pembaca Cilik',
    color: 'from-teal-500 to-cyan-600',
    accent: 'bg-cyan-100 text-cyan-800',
    type: 'reading',
    lessons: [
      'Mari gabungkan dua huruf berharakat dan baca dari kanan ke kiri.',
      'Contoh: بَ تَ dibaca "Ba - Ta", sedangkan مَ نَ dibaca "Ma - Na".',
      'Bacalah dengan tenang dan tidak terburu-buru.'
    ],
    questions: [
      { q: 'Pilih bacaan yang tepat untuk:', displayArabic: 'بَ بَ', options: ['Ba - Ta', 'Ba - Ba', 'Ta - Ba', 'Ma - Na'], answer: 1, explain: 'Bagus sekali! Kedua hurufnya adalah Ba dan Ba.' },
      { q: 'Pilih bacaan yang tepat untuk:', displayArabic: 'مَ نُ', options: ['Ma - Na', 'Ma - Ni', 'Ma - Nu', 'Na - Mu'], answer: 2, explain: 'Hebat! Mim fathah (Ma) dan Nun dammah (Nu).' },
      { q: 'Pilih bacaan yang tepat untuk:', displayArabic: 'نَ مِ', options: ['Na - Mi', 'Ni - Ma', 'Ma - Ni', 'Ba - Bi'], answer: 0, explain: 'Tepat! Nun fathah (Na) dan Mim kasrah (Mi).' }
    ]
  },
  {
    id: 6,
    title: "Adab Membaca Al-Qur'an",
    subtitle: 'Sopan santun saat mengaji',
    badgeName: 'Anak Beradab',
    color: 'from-indigo-500 to-purple-600',
    accent: 'bg-indigo-100 text-indigo-800',
    type: 'habit',
    lessons: [
      "Berwudhu sebelum menyentuh dan membaca Al-Qur'an.",
      "Awali dengan membaca Ta'awudz dan Basmalah.",
      'Duduk dengan sopan, membaca dengan tartil, dan menghormati guru.'
    ],
    questions: [
      {
        q: "Apa yang sebaiknya kita lakukan sebelum memegang Al-Qur'an?",
        options: ['Berwudhu terlebih dahulu', 'Makan camilan dulu', 'Bermain pasir', 'Tidur'],
        answer: 0,
        explain: "Benar! Berwudhu membuat diri kita suci dan bersih saat membaca Al-Qur'an."
      },
      {
        q: 'Bagaimana sikap duduk yang baik saat mengaji?',
        options: ['Berbaring di lantai', 'Duduk sopan dan rapi', 'Kaki di atas meja', 'Sambil melompat'],
        answer: 1,
        explain: "MasyaAllah! Duduk sopan menunjukkan rasa hormat kepada Al-Qur'an."
      },
      {
        q: "Bagaimana cara membaca Al-Qur'an yang baik?",
        options: ['Sangat cepat', 'Berteriak keras', 'Dengan tartil dan tenang', 'Sambil bercanda'],
        answer: 2,
        explain: 'Tepat sekali! Tartil artinya membaca pelan, jelas, dan indah.'
      }
    ]
  },
  {
    id: 7,
    title: 'Belajar Surah Pendek',
    subtitle: 'Al-Fatihah, Al-Ikhlas, Al-Falaq, An-Nas',
    badgeName: 'Penghafal Cilik',
    color: 'from-rose-500 to-pink-600',
    accent: 'bg-rose-100 text-rose-800',
    type: 'order',
    lessons: [
      'Urutan surah pendek: Al-Fatihah (pembukaan), Al-Ikhlas, Al-Falaq, dan An-Nas.',
      'Penting: Untuk pelafalan ayat yang tepat, selalu belajar bersama orang tua atau guru TPQ.'
    ],
    orderTarget: ['Al-Fatihah', 'Al-Ikhlas', 'Al-Falaq', 'An-Nas']
  },
  {
    id: 8,
    title: 'Doa Sebelum & Sesudah Belajar',
    subtitle: 'Membiasakan berdoa dengan hati',
    badgeName: 'Anak Rajin Berdoa',
    color: 'from-amber-600 to-yellow-600',
    accent: 'bg-yellow-100 text-yellow-900',
    type: 'match',
    lessons: [
      'Doa adalah cara kita memohon kebaikan dan ilmu kepada Allah SWT.',
      "Doa sebelum belajar: Rabbi zidnii 'ilmaa warzuqnii fahmaa."
    ],
    pairs: [
      { id: '1', left: 'Doa Sebelum Belajar', right: 'Memohon tambahan ilmu & pemahaman' },
      { id: '2', left: 'Basmalah', right: 'Dengan menyebut nama Allah' },
      { id: '3', left: 'Alhamdulillah', right: 'Segala puji bagi Allah (sesudah belajar)' }
    ]
  },
  {
    id: 9,
    title: "Kisah Anak Cinta Al-Qur'an",
    subtitle: 'Cerita interaktif Rafi & Aisyah',
    badgeName: 'Sahabat Kisah',
    color: 'from-emerald-500 to-teal-500',
    accent: 'bg-teal-100 text-teal-800',
    type: 'story',
    lessons: [
      'Rafi selalu mengaji setiap sore setelah bermain bersama teman-temannya.',
      "Aisyah senang membaca Al-Qur'an dengan suara pelan dan penuh kesabaran."
    ],
    questions: [
      {
        q: 'Rafi pulang bermain dan waktunya mengaji tiba. Apa yang sebaiknya dilakukan Rafi?',
        options: ['Mencuci tangan, berwudhu, lalu mengaji', 'Lanjut bermain sampai malam', 'Menonton TV saja'],
        answer: 0,
        explain: "Pintar! Rafi anak yang disiplin dan mencintai Al-Qur'an."
      },
      {
        q: 'Aisyah sedang belajar huruf yang sulit. Apa yang ia lakukan?',
        options: ['Menyerah dan menutup buku', 'Belajar dengan sabar bersama ustazah', 'Marah-marah'],
        answer: 1,
        explain: "Hebat! Kesabaran membuat Aisyah semakin pandai membaca Al-Qur'an."
      }
    ]
  },
  {
    id: 10,
    title: 'Ayo Berlatih & Bermain',
    subtitle: "Tantangan Akhir Pecinta Al-Qur'an",
    badgeName: "Pecinta Al-Qur'an",
    color: 'from-amber-500 via-yellow-500 to-emerald-600',
    accent: 'bg-amber-100 text-amber-900',
    type: 'boss',
    lessons: [
      'Selamat! Kamu sudah tiba di Tantangan Akhir.',
      "Selesaikan kuis gabungan ini untuk meraih gelar Pecinta Al-Qur'an dan Sertifikat Anak Hebat!"
    ],
    questions: [
      { q: 'Apa nama kitab suci umat Islam?', options: ["Al-Qur'an", 'Komik', 'Majalah', 'Kamus'], answer: 0, explain: "Benar! Al-Qur'an adalah kitab suci kita." },
      { q: 'Huruf بَ dibaca?', options: ['Bi', 'Bu', 'Ba', 'Ta'], answer: 2, explain: 'Tepat! Fathah di atas Ba berbunyi Ba.' },
      { q: "Sebelum menyentuh Al-Qur'an, sebaiknya kita?", options: ['Berwudhu', 'Lari-lari', 'Makan', 'Tidur'], answer: 0, explain: 'MasyaAllah! Berwudhu adalah adab yang baik.' },
      { q: 'Surah yang artinya "Manusia" adalah?', options: ['Al-Fatihah', 'Al-Ikhlas', 'Al-Falaq', 'An-Nas'], answer: 3, explain: 'Luar biasa! Kamu berhasil menyelesaikan Tantangan Akhir!' }
    ]
  }
];

// ============================================================================
// UTILITAS AUDIO (Web Audio API - Tanpa file eksternal)
// ============================================================================

function useSoundEffects() {
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [volume, setVolume] = useState(0.5);
  const audioCtxRef = useRef(null);

  const getCtx = () => {
    if (!audioCtxRef.current && typeof window !== 'undefined') {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) {
        audioCtxRef.current = new AudioCtx();
      }
    }
    if (audioCtxRef.current && audioCtxRef.current.state === 'suspended') {
      audioCtxRef.current.resume().catch(() => {});
    }
    return audioCtxRef.current;
  };

  const playTone = (freq, duration = 0.15, type = 'sine', delay = 0) => {
    if (!soundEnabled) return;
    try {
      const ctx = getCtx();
      if (!ctx) return;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, ctx.currentTime + delay);
      gain.gain.setValueAtTime(0.001, ctx.currentTime + delay);
      gain.gain.exponentialRampToValueAtTime(volume * 0.25, ctx.currentTime + delay + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + delay + duration);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(ctx.currentTime + delay);
      osc.stop(ctx.currentTime + delay + duration + 0.02);
    } catch {
      // Abaikan jika browser memblokir audio
    }
  };

  const playClick = () => playTone(520, 0.08, 'sine');
  const playCorrect = () => {
    playTone(523.25, 0.14, 'triangle', 0);
    playTone(659.25, 0.14, 'triangle', 0.1);
    playTone(783.99, 0.22, 'triangle', 0.2);
  };
  const playWrong = () => {
    playTone(300, 0.16, 'sine', 0);
    playTone(240, 0.22, 'sine', 0.12);
  };
  const playWin = () => {
    [523.25, 659.25, 783.99, 1046.5].forEach((n, i) => playTone(n, 0.25, 'triangle', i * 0.12));
  };

  return {
    soundEnabled,
    setSoundEnabled,
    volume,
    setVolume,
    playClick,
    playCorrect,
    playWrong,
    playWin
  };
}

// ============================================================================
// KOMPONEN ILUSTRASI VEKTOR ISLAMI PREMIUM (SVG)
// ============================================================================

function LogoMCB09({ size = 'md' }) {
  const cls = size === 'sm' ? 'h-9' : 'h-12';
  return (
    <div className="flex items-center gap-2.5 select-none">
      <div className={`${cls} aspect-square rounded-2xl bg-gradient-to-br from-emerald-600 to-teal-700 shadow-lg border-2 border-amber-300 flex items-center justify-center relative overflow-hidden`}>
        <svg viewBox="0 0 64 64" className="w-8 h-8">
          <path d="M32 10c-9 0-16 7-16 16v20h32V26c0-9-7-16-16-16z" fill="#fef3c7" opacity="0.2" />
          <path d="M32 14l4 8h-8l4-8z" fill="#fbbf24" />
          <path d="M18 44c0-10 6-18 14-18s14 8 14 18H18z" fill="#fde68a" />
          <path d="M14 44h36v6H14z" fill="#fbbf24" />
          <circle cx="32" cy="12" r="2.5" fill="#fef08a" />
        </svg>
      </div>
      <div>
        <div className="font-extrabold tracking-tight text-emerald-900 leading-none text-lg">MCB09</div>
        <div className="text-[10px] font-semibold text-amber-700 tracking-wide uppercase">MC Berkah Ilahi 09</div>
      </div>
    </div>
  );
}

function IslamicAdventureIllustration() {
  return (
    <svg viewBox="0 0 420 260" className="w-full h-auto max-w-md mx-auto drop-shadow-xl">
      <defs>
        <linearGradient id="skyGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#bae6fd" />
          <stop offset="100%" stopColor="#fef9c3" />
        </linearGradient>
        <linearGradient id="domeGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#10b981" />
          <stop offset="100%" stopColor="#047857" />
        </linearGradient>
        <linearGradient id="hillGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#34d399" />
          <stop offset="100%" stopColor="#059669" />
        </linearGradient>
      </defs>
      <rect x="0" y="0" width="420" height="260" rx="28" fill="url(#skyGrad)" />
      <g fill="#ffffff" opacity="0.85">
        <circle cx="75" cy="58" r="18" />
        <circle cx="95" cy="52" r="22" />
        <circle cx="118" cy="58" r="16" />
        <circle cx="315" cy="48" r="16" />
        <circle cx="335" cy="44" r="20" />
        <circle cx="355" cy="50" r="14" />
      </g>
      <path d="M62 28a14 14 0 1 0 14 18 11 11 0 1 1-14-18z" fill="#f59e0b" />
      <circle cx="370" cy="30" r="3" fill="#f59e0b" />
      <circle cx="290" cy="36" r="2.5" fill="#fbbf24" />
      <rect x="128" y="88" width="18" height="90" rx="4" fill="#fef3c7" stroke="#d97706" strokeWidth="1.5" />
      <polygon points="126,88 137,62 148,88" fill="#10b981" />
      <rect x="274" y="88" width="18" height="90" rx="4" fill="#fef3c7" stroke="#d97706" strokeWidth="1.5" />
      <polygon points="272,88 283,62 294,88" fill="#10b981" />
      <path d="M162 130c0-30 22-52 48-52s48 22 48 52v50h-96v-50z" fill="url(#domeGrad)" />
      <rect x="148" y="130" width="124" height="58" rx="8" fill="#fffbeb" stroke="#d97706" strokeWidth="2" />
      <path d="M194 188v-28c0-10 7-18 16-18s16 8 16 18v28h-32z" fill="#065f46" />
      <line x1="210" y1="62" x2="210" y2="78" stroke="#f59e0b" strokeWidth="3" />
      <circle cx="210" cy="60" r="5" fill="#fbbf24" />
      <path d="M0 195 Q110 155 210 190 T420 185 L420 260 L0 260 Z" fill="url(#hillGrad)" />
      <path d="M0 218 Q160 192 260 215 T420 205 L420 260 L0 260 Z" fill="#047857" opacity="0.25" />
      <g transform="translate(88, 152)">
        <ellipse cx="26" cy="78" rx="18" ry="6" fill="#064e3b" opacity="0.25" />
        <rect x="10" y="34" width="32" height="38" rx="12" fill="#0ea5e9" />
        <circle cx="26" cy="22" r="16" fill="#fde68a" />
        <path d="M10 20c0-10 7-16 16-16s16 6 16 16H10z" fill="#065f46" />
        <circle cx="21" cy="22" r="2" fill="#1e293b" />
        <circle cx="31" cy="22" r="2" fill="#1e293b" />
        <path d="M22 28q4 4 8 0" stroke="#92400e" strokeWidth="2" fill="none" strokeLinecap="round" />
      </g>
      <g transform="translate(278, 154)">
        <ellipse cx="26" cy="76" rx="18" ry="6" fill="#064e3b" opacity="0.25" />
        <path d="M8 70c0-26 6-40 18-40s18 14 18 40H8z" fill="#f43f5e" />
        <circle cx="26" cy="22" r="16" fill="#fbcfe8" />
        <circle cx="26" cy="22" r="11" fill="#fde68a" />
        <circle cx="22" cy="22" r="1.8" fill="#1e293b" />
        <circle cx="30" cy="22" r="1.8" fill="#1e293b" />
        <path d="M23 27q3 3.5 6 0" stroke="#9d174d" strokeWidth="1.8" fill="none" strokeLinecap="round" />
      </g>
    </svg>
  );
}

// ============================================================================
// KOMPONEN UTAMA APLIKASI
// ============================================================================

export default function App() {
  const sfx = useSoundEffects();

  const [authUser, setAuthUser] = useState(null);
  const [accessInput, setAccessInput] = useState('');
  const [playerNameInput, setPlayerNameInput] = useState('Rafi');
  const [loginError, setLoginError] = useState('');
  const [failedAttempts, setFailedAttempts] = useState(0);
  const [lockUntil, setLockUntil] = useState(0);
  const [showAdminModal, setShowAdminModal] = useState(false);

  const [serverCodes, setServerCodes] = useState([
    {
      id: 'C-001',
      codeHash: 'mCbo9@gK1',
      customer: 'Pembeli Perdana Winme',
      active: true,
      expires: '2027-12-31',
      usedCount: 0,
      maxDevices: 2
    },
    {
      id: 'C-002',
      codeHash: 'QURAN-ANAK',
      customer: 'TPQ Al-Ikhlas',
      active: true,
      expires: '2027-06-30',
      usedCount: 3,
      maxDevices: 5
    }
  ]);

  const [activeView, setActiveView] = useState('dashboard');
  const [selectedWorldId, setSelectedWorldId] = useState(null);

  const [progress, setProgress] = useState(() => {
    try {
      const saved = localStorage.getItem('mcb09_progress_v1');
      if (saved) return JSON.parse(saved);
    } catch {
      // ignore
    }
    return {
      playerName: 'Rafi',
      avatar: 'boy',
      xp: 0,
      stars: 0,
      completedWorlds: [],
      worldScores: {},
      history: []
    };
  });

  useEffect(() => {
    try {
      localStorage.setItem('mcb09_progress_v1', JSON.stringify(progress));
    } catch {
      // ignore
    }
  }, [progress]);

  const playerLevel = Math.min(10, Math.floor(progress.xp / 100) + 1);
  const totalWorlds = WORLDS_DATA.length;
  const completedCount = progress.completedWorlds.length;
  const progressPercent = Math.round((completedCount / totalWorlds) * 100);

  const handlePlayerLogin = (e) => {
    e.preventDefault();
    sfx.playClick();
    if (Date.now() < lockUntil) {
      const waitSec = Math.ceil((lockUntil - Date.now()) / 1000);
      setLoginError(`Terlalu banyak percobaan. Silakan tunggu ${waitSec} detik.`);
      return;
    }
    const cleanCode = accessInput.trim();
    if (!cleanCode) {
      setLoginError('Mohon masukkan kode akses produk terlebih dahulu.');
      return;
    }

    const found = serverCodes.find((c) => c.codeHash === cleanCode && c.active);
    if (!found) {
      const nextFails = failedAttempts + 1;
      setFailedAttempts(nextFails);
      sfx.playWrong();
      if (nextFails >= 5) {
        setLockUntil(Date.now() + 30000);
        setLoginError('Akses ditunda 30 detik karena terlalu banyak percobaan salah.');
      } else {
        setLoginError('Kode akses tidak valid atau sudah dinonaktifkan.');
      }
      return;
    }

    if (found.expires && new Date(found.expires) < new Date()) {
      setLoginError('Masa berlaku kode akses Anda telah berakhir.');
      return;
    }

    setFailedAttempts(0);
    setLoginError('');
    setServerCodes((prev) =>
      prev.map((c) => (c.id === found.id ? { ...c, usedCount: c.usedCount + 1 } : c))
    );
    const finalName = playerNameInput.trim() || 'Rafi';
    setProgress((prev) => ({ ...prev, playerName: finalName }));
    setAuthUser({ name: finalName, role: 'player', accessCodeId: found.id });
    setActiveView('dashboard');
    sfx.playCorrect();
  };

  const handleAdminLogin = (pin) => {
    if (pin === '@Dm1n234') {
      setAuthUser({ name: 'Administrator MCB09', role: 'admin', accessCodeId: 'ADMIN' });
      setShowAdminModal(false);
      setActiveView('admin');
      sfx.playCorrect();
      return true;
    }
    sfx.playWrong();
    return false;
  };

  const handleLogout = () => {
    sfx.playClick();
    setAuthUser(null);
    setAccessInput('');
    setSelectedWorldId(null);
    setActiveView('dashboard');
  };

  const handleStartWorld = (worldId) => {
    sfx.playClick();
    setSelectedWorldId(worldId);
    setActiveView('play');
  };

  const handleCompleteWorld = (worldId, earnedStars, earnedXp, scoreText) => {
    sfx.playWin();
    const world = WORLDS_DATA.find((w) => w.id === worldId);
    setProgress((prev) => {
      const alreadyDone = prev.completedWorlds.includes(worldId);
      const nextCompleted = alreadyDone ? prev.completedWorlds : [...prev.completedWorlds, worldId];
      return {
        ...prev,
        xp: prev.xp + earnedXp,
        stars: prev.stars + earnedStars,
        completedWorlds: nextCompleted,
        worldScores: { ...prev.worldScores, [worldId]: Math.max(prev.worldScores[worldId] || 0, earnedStars) },
        history: [
          {
            id: Date.now(),
            worldTitle: world?.title || `Dunia ${worldId}`,
            score: scoreText,
            stars: earnedStars,
            date: new Date().toLocaleDateString('id-ID')
          },
          ...prev.history.slice(0, 14)
        ]
      };
    });
  };

  if (!authUser) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-amber-50/40 to-sky-100 flex items-center justify-center p-4 sm:p-6">
        <div className="w-full max-w-5xl bg-white/90 backdrop-blur-xl rounded-[2rem] shadow-2xl border border-amber-200/70 overflow-hidden grid grid-cols-1 lg:grid-cols-2">
          <div className="bg-gradient-to-br from-emerald-700 via-emerald-600 to-teal-700 p-8 sm:p-10 text-white flex flex-col justify-between relative overflow-hidden">
            <div className="absolute -top-20 -right-20 w-64 h-64 bg-amber-400/20 rounded-full blur-3xl pointer-events-none" />
            <div className="relative z-10 flex items-center justify-between">
              <div className="bg-white/95 rounded-2xl px-3.5 py-2 shadow-md">
                <LogoMCB09 size="sm" />
              </div>
              <span className="px-3 py-1 rounded-full bg-amber-400/20 border border-amber-300/40 text-amber-100 text-xs font-semibold">
                Edisi Premium
              </span>
            </div>

            <div className="my-8 relative z-10">
              <IslamicAdventureIllustration />
            </div>

            <div className="relative z-10 text-center lg:text-left">
              <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-amber-100">
                AKU CINTA AL-QUR&apos;AN
              </h1>
              <p className="mt-2 text-emerald-100 font-medium text-base sm:text-lg">
                Islamic Learning Adventure — Belajar Mengaji dan Mengenal Al-Qur&apos;an untuk Usia 4–8 Tahun
              </p>
            </div>
          </div>

          <div className="p-8 sm:p-10 flex flex-col justify-center">
            <div className="mb-6">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold mb-3">
                <Lock className="w-3.5 h-3.5" /> Akses Pembeli Resmi
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-800">
                Selamat Datang, Petualang!
              </h2>
              <p className="text-slate-600 mt-1 text-sm">
                Masukkan nama panggilan anak dan kode akses unik yang Anda terima setelah pembelian di Winme.
              </p>
            </div>

            <form onSubmit={handlePlayerLogin} className="space-y-4">
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-1.5">
                  Nama Panggilan Anak
                </label>
                <div className="relative">
                  <User className="w-5 h-5 text-emerald-600 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={playerNameInput}
                    onChange={(e) => setPlayerNameInput(e.target.value)}
                    placeholder="Contoh: Rafi atau Aisyah"
                    className="w-full pl-11 pr-4 py-3.5 rounded-2xl border-2 border-emerald-200 focus:border-emerald-500 focus:ring-4 focus:ring-emerald-100 outline-none font-semibold text-slate-800 transition"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-bold text-slate-700 mb-1.5">
                  Kode Akses Pelanggan
                </label>
                <div className="relative">
                  <KeyRound className="w-5 h-5 text-amber-600 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="password"
                    value={accessInput}
                    onChange={(e) => setAccessInput(e.target.value)}
                    placeholder="Masukkan kode akses Anda"
                    className="w-full pl-11 pr-4 py-3.5 rounded-2xl border-2 border-amber-200 focus:border-amber-500 focus:ring-4 focus:ring-amber-100 outline-none font-semibold text-slate-800 tracking-wider transition"
                  />
                </div>
              </div>

              {loginError && (
                <div className="flex items-start gap-2 p-3.5 rounded-2xl bg-rose-50 border border-rose-200 text-rose-700 text-sm font-semibold">
                  <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
                  <span>{loginError}</span>
                </div>
              )}

              <button
                type="submit"
                className="w-full py-4 rounded-2xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white font-extrabold text-lg shadow-lg shadow-emerald-600/30 active:scale-[0.99] transition flex items-center justify-center gap-2 cursor-pointer"
              >
                <Play className="w-5 h-5 fill-current" /> Login &amp; Mulai Bermain
              </button>
            </form>

            <div className="mt-6 pt-5 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
              <span>Produk Digital MCB09 &copy; 2026</span>
              <button
                type="button"
                onClick={() => setShowAdminModal(true)}
                className="text-emerald-700 hover:text-emerald-900 font-bold flex items-center gap-1 cursor-pointer"
              >
                <ShieldCheck className="w-3.5 h-3.5" /> Panel Admin
              </button>
            </div>
          </div>
        </div>

        {showAdminModal && (
          <AdminLoginModal
            onClose={() => setShowAdminModal(false)}
            onSubmit={handleAdminLogin}
          />
        )}
      </div>
    );
  }

  if (authUser.role === 'admin' || activeView === 'admin') {
    return (
      <AdminPanel
        serverCodes={serverCodes}
        setServerCodes={setServerCodes}
        onLogout={handleLogout}
      />
    );
  }

  const selectedWorld = WORLDS_DATA.find((w) => w.id === selectedWorldId);

  return (
    <div className="min-h-screen bg-gradient-to-b from-sky-50 via-emerald-50/30 to-amber-50/40 text-slate-800 pb-20 lg:pb-8">
      <header className="sticky top-0 z-30 bg-white/90 backdrop-blur-lg border-b border-emerald-100 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-18 py-2.5 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 cursor-pointer" onClick={() => setActiveView('dashboard')}>
            <LogoMCB09 size="sm" />
          </div>

          <nav className="hidden lg:flex items-center gap-1.5 bg-emerald-50/80 p-1.5 rounded-2xl border border-emerald-100">
            {[
              { id: 'dashboard', label: 'Beranda', icon: LayoutDashboard },
              { id: 'worlds', label: '10 Dunia', icon: Compass },
              { id: 'badges', label: 'Penghargaan', icon: Trophy },
              { id: 'parent', label: 'Orang Tua', icon: Users },
              { id: 'certificate', label: 'Sertifikat', icon: Award }
            ].map((item) => {
              const Icon = item.icon;
              const active = activeView === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => { sfx.playClick(); setActiveView(item.id); }}
                  className={`px-4 py-2 rounded-xl font-bold text-sm flex items-center gap-2 transition cursor-pointer ${
                    active
                      ? 'bg-emerald-600 text-white shadow-md'
                      : 'text-emerald-900 hover:bg-emerald-100/70'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  {item.label}
                </button>
              );
            })}
          </nav>

          <div className="flex items-center gap-2 sm:gap-3">
            <div className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-amber-100 text-amber-800 font-extrabold text-sm border border-amber-200">
              <Star className="w-4 h-4 fill-amber-500 text-amber-500" />
              {progress.stars}
            </div>
            <button
              onClick={() => sfx.setSoundEnabled((s) => !s)}
              title={sfx.soundEnabled ? 'Matikan Suara' : 'Hidupkan Suara'}
              className="p-2.5 rounded-xl bg-emerald-50 hover:bg-emerald-100 text-emerald-700 border border-emerald-200 cursor-pointer"
            >
              {sfx.soundEnabled ? <Volume2 className="w-5 h-5" /> : <VolumeX className="w-5 h-5" />}
            </button>
            <button
              onClick={handleLogout}
              title="Keluar"
              className="p-2.5 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-600 border border-rose-200 cursor-pointer"
            >
              <LogOut className="w-5 h-5" />
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 pt-6 sm:pt-8">
        {activeView === 'dashboard' && (
          <div className="space-y-6">
            <div className="rounded-[2rem] bg-gradient-to-r from-emerald-600 via-teal-600 to-emerald-700 p-6 sm:p-8 text-white shadow-xl relative overflow-hidden">
              <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center relative z-10">
                <div className="md:col-span-7 space-y-4">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-400/25 border border-amber-300/40 text-amber-100 text-xs font-bold">
                    <Sparkles className="w-3.5 h-3.5" /> Assalamu&apos;alaikum, {progress.playerName}!
                  </span>
                  <h2 className="text-3xl sm:text-4xl font-extrabold leading-tight">
                    Ayo Lanjutkan Petualangan Mengajimu!
                  </h2>
                  <p className="text-emerald-100 text-sm sm:text-base max-w-xl">
                    Kumpulkan bintang, buka semua badge penghargaan, dan selesaikan 10 Dunia untuk mendapatkan Sertifikat Anak Hebat.
                  </p>
                  <div className="flex flex-wrap gap-3 pt-2">
                    <button
                      onClick={() => {
                        const nextWorld = WORLDS_DATA.find((w) => !progress.completedWorlds.includes(w.id)) || WORLDS_DATA[0];
                        handleStartWorld(nextWorld.id);
                      }}
                      className="px-6 py-3.5 rounded-2xl bg-amber-400 hover:bg-amber-300 text-emerald-950 font-extrabold shadow-lg shadow-amber-900/20 flex items-center gap-2 transition cursor-pointer"
                    >
                      <Play className="w-5 h-5 fill-current" /> Lanjutkan Petualangan
                    </button>
                    <button
                      onClick={() => { sfx.playClick(); setActiveView('worlds'); }}
                      className="px-6 py-3.5 rounded-2xl bg-white/15 hover:bg-white/25 border border-white/30 text-white font-bold flex items-center gap-2 transition cursor-pointer"
                    >
                      <Compass className="w-5 h-5" /> Pilih Dunia
                    </button>
                  </div>
                </div>
                <div className="md:col-span-5">
                  <IslamicAdventureIllustration />
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              <StatCard icon={Star} color="amber" label="Total Bintang" value={progress.stars} />
              <StatCard icon={Trophy} color="emerald" label="Level Pemain" value={`Level ${playerLevel}`} />
              <StatCard icon={BookOpen} color="sky" label="Dunia Selesai" value={`${completedCount} / ${totalWorlds}`} />
              <StatCard icon={Sparkles} color="rose" label="Total XP" value={`${progress.xp} XP`} />
            </div>

            <div className="bg-white rounded-3xl p-6 shadow-md border border-emerald-100">
              <div className="flex items-center justify-between mb-3">
                <h3 className="font-extrabold text-slate-800 text-lg">Progress Belajar Keseluruhan</h3>
                <span className="font-extrabold text-emerald-700">{progressPercent}%</span>
              </div>
              <div className="w-full h-4 bg-emerald-100 rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-emerald-500 to-amber-400 rounded-full transition-all duration-700"
                  style={{ width: `${progressPercent}%` }}
                />
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-xl font-extrabold text-slate-800">Peta 10 Dunia Pembelajaran</h3>
                <button
                  onClick={() => setActiveView('worlds')}
                  className="text-sm font-bold text-emerald-700 hover:underline cursor-pointer"
                >
                  Lihat Semua →
                </button>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
                {WORLDS_DATA.slice(0, 5).map((world) => (
                  <WorldCard
                    key={world.id}
                    world={world}
                    isCompleted={progress.completedWorlds.includes(world.id)}
                    stars={progress.worldScores[world.id] || 0}
                    onPlay={() => handleStartWorld(world.id)}
                  />
                ))}
              </div>
            </div>
          </div>
        )}

        {activeView === 'worlds' && (
          <div className="space-y-6">
            <div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-800">Pilih Dunia Petualangan</h2>
              <p className="text-slate-600 mt-1">Selesaikan seluruh 10 dunia untuk membuka Sertifikat Anak Hebat.</p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
              {WORLDS_DATA.map((world) => (
                <WorldCard
                  key={world.id}
                  world={world}
                  isCompleted={progress.completedWorlds.includes(world.id)}
                  stars={progress.worldScores[world.id] || 0}
                  onPlay={() => handleStartWorld(world.id)}
                />
              ))}
            </div>
          </div>
        )}

        {activeView === 'play' && selectedWorld && (
          <WorldGamePlayer
            world={selectedWorld}
            sfx={sfx}
            onBack={() => setActiveView('worlds')}
            onComplete={handleCompleteWorld}
          />
        )}

        {activeView === 'badges' && (
          <div className="space-y-6">
            <div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-800">Koleksi Penghargaan (Badge)</h2>
              <p className="text-slate-600 mt-1">Setiap dunia yang diselesaikan akan membuka lencana khusus.</p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
              {WORLDS_DATA.map((world) => {
                const unlocked = progress.completedWorlds.includes(world.id);
                return (
                  <div
                    key={world.id}
                    className={`rounded-3xl p-5 border-2 text-center transition ${
                      unlocked
                        ? 'bg-white border-amber-300 shadow-lg'
                        : 'bg-slate-100/80 border-slate-200 opacity-65'
                    }`}
                  >
                    <div
                      className={`w-16 h-16 mx-auto rounded-2xl flex items-center justify-center mb-3 ${
                        unlocked ? `bg-gradient-to-br ${world.color} text-white shadow-md` : 'bg-slate-300 text-slate-500'
                      }`}
                    >
                      {unlocked ? <Award className="w-8 h-8" /> : <Lock className="w-7 h-7" />}
                    </div>
                    <h4 className="font-extrabold text-slate-800">{world.badgeName}</h4>
                    <p className="text-xs text-slate-500 mt-1">Dunia {world.id}: {world.title}</p>
                    <div className="mt-3 text-xs font-bold">
                      {unlocked ? (
                        <span className="text-emerald-700 bg-emerald-100 px-2.5 py-1 rounded-full">Terbuka</span>
                      ) : (
                        <span className="text-slate-500 bg-slate-200 px-2.5 py-1 rounded-full">Terkunci</span>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {activeView === 'parent' && (
          <ParentDashboard
            progress={progress}
            completedCount={completedCount}
            totalWorlds={totalWorlds}
            playerLevel={playerLevel}
            onSelectWorld={handleStartWorld}
            onUpdateName={(name) => setProgress((prev) => ({ ...prev, playerName: name }))}
          />
        )}

        {activeView === 'certificate' && (
          <CertificateView
            playerName={progress.playerName}
            completedCount={completedCount}
            totalWorlds={totalWorlds}
            stars={progress.stars}
          />
        )}
      </main>

      <nav className="lg:hidden fixed bottom-0 inset-x-0 bg-white/95 backdrop-blur-lg border-t border-emerald-100 px-2 py-2 flex justify-around z-30 shadow-[0_-4px_20px_rgba(0,0,0,0.06)]">
        {[
          { id: 'dashboard', label: 'Beranda', icon: LayoutDashboard },
          { id: 'worlds', label: '10 Dunia', icon: Compass },
          { id: 'badges', label: 'Badge', icon: Trophy },
          { id: 'parent', label: 'Ortu', icon: Users },
          { id: 'certificate', label: 'Sertifikat', icon: Award }
        ].map((item) => {
          const Icon = item.icon;
          const active = activeView === item.id;
          return (
            <button
              key={item.id}
              onClick={() => { sfx.playClick(); setActiveView(item.id); }}
              className={`flex flex-col items-center gap-0.5 px-2 py-1 rounded-xl text-[11px] font-bold ${
                active ? 'text-emerald-700' : 'text-slate-400'
              }`}
            >
              <Icon className="w-5 h-5" />
              {item.label}
            </button>
          );
        })}
      </nav>
    </div>
  );
}

// ============================================================================
// KOMPONEN PENDUKUNG
// ============================================================================

function StatCard({ icon: Icon, color, label, value }) {
  const styles = {
    amber: 'bg-amber-50 border-amber-200 text-amber-700',
    emerald: 'bg-emerald-50 border-emerald-200 text-emerald-700',
    sky: 'bg-sky-50 border-sky-200 text-sky-700',
    rose: 'bg-rose-50 border-rose-200 text-rose-700'
  };
  return (
    <div className="bg-white rounded-3xl p-5 border border-slate-100 shadow-sm flex items-center gap-4">
      <div className={`w-12 h-12 rounded-2xl border flex items-center justify-center shrink-0 ${styles[color]}`}>
        <Icon className="w-6 h-6" />
      </div>
      <div>
        <div className="text-xs font-bold text-slate-500 uppercase tracking-wide">{label}</div>
        <div className="text-xl sm:text-2xl font-extrabold text-slate-800">{value}</div>
      </div>
    </div>
  );
}

function WorldCard({ world, isCompleted, stars, onPlay }) {
  return (
    <button
      onClick={onPlay}
      className="text-left group bg-white rounded-3xl p-5 border-2 border-slate-100 hover:border-emerald-400 shadow-sm hover:shadow-xl transition-all flex flex-col justify-between h-full cursor-pointer"
    >
      <div>
        <div className="flex items-center justify-between mb-3">
          <span className={`px-2.5 py-1 rounded-full text-xs font-extrabold ${world.accent}`}>
            Dunia {world.id}
          </span>
          {isCompleted && <CheckCircle2 className="w-5 h-5 text-emerald-500" />}
        </div>
        <div className={`w-full h-2 rounded-full bg-gradient-to-r ${world.color} mb-3`} />
        <h4 className="font-extrabold text-slate-800 group-hover:text-emerald-700 transition leading-snug">
          {world.title}
        </h4>
        <p className="text-xs text-slate-500 mt-1">{world.subtitle}</p>
      </div>
      <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between">
        <div className="flex items-center gap-0.5">
          {[1, 2, 3].map((s) => (
            <Star
              key={s}
              className={`w-4 h-4 ${s <= stars ? 'fill-amber-400 text-amber-400' : 'text-slate-200'}`}
            />
          ))}
        </div>
        <span className="text-xs font-extrabold text-emerald-700">
          {isCompleted ? 'Ulangi' : 'Main →'}
        </span>
      </div>
    </button>
  );
}

function WorldGamePlayer({ world, sfx, onBack, onComplete }) {
  const [stage, setStage] = useState('lesson');
  const [qIndex, setQIndex] = useState(0);
  const [selectedOpt, setSelectedOpt] = useState(null);
  const [feedback, setFeedback] = useState(null);
  const [correctCount, setCorrectCount] = useState(0);

  const [orderPick, setOrderPick] = useState([]);
  const [shuffledOrder, setShuffledOrder] = useState(() =>
    world.orderTarget ? [...world.orderTarget].sort(() => Math.random() - 0.5) : []
  );

  const [matchLeft, setMatchLeft] = useState(null);
  const [matchedIds, setMatchedIds] = useState([]);

  const finishWorld = (score, total) => {
    const ratio = total > 0 ? score / total : 1;
    const earnedStars = ratio >= 0.8 ? 3 : ratio >= 0.5 ? 2 : 1;
    const earnedXp = earnedStars * 40;
    onComplete(world.id, earnedStars, earnedXp, `${score}/${total}`);
    setStage('result');
  };

  const handleAnswer = (idx) => {
    if (selectedOpt !== null) return;
    const q = world.questions[qIndex];
    setSelectedOpt(idx);
    const isCorrect = idx === q.answer;
    if (isCorrect) {
      sfx.playCorrect();
      setCorrectCount((c) => c + 1);
      setFeedback({ ok: true, text: q.explain });
    } else {
      sfx.playWrong();
      setFeedback({ ok: false, text: `Belum tepat, tidak apa-apa! ${q.explain}` });
    }
  };

  const nextQuestion = () => {
    sfx.playClick();
    if (qIndex + 1 < world.questions.length) {
      setQIndex((i) => i + 1);
      setSelectedOpt(null);
      setFeedback(null);
    } else {
      finishWorld(correctCount, world.questions.length);
    }
  };

  const handleOrderPick = (item) => {
    sfx.playClick();
    const expected = world.orderTarget[orderPick.length];
    if (item === expected) {
      sfx.playCorrect();
      const next = [...orderPick, item];
      setOrderPick(next);
      setShuffledOrder((prev) => prev.filter((x) => x !== item));
      if (next.length === world.orderTarget.length) {
        setTimeout(() => finishWorld(4, 4), 500);
      }
    } else {
      sfx.playWrong();
    }
  };

  const handleMatchRight = (pairId) => {
    if (!matchLeft) return;
    if (matchLeft === pairId) {
      sfx.playCorrect();
      const next = [...matchedIds, pairId];
      setMatchedIds(next);
      setMatchLeft(null);
      if (next.length === world.pairs.length) {
        setTimeout(() => finishWorld(3, 3), 500);
      }
    } else {
      sfx.playWrong();
      setMatchLeft(null);
    }
  };

  return (
    <div className="max-w-3xl mx-auto space-y-5">
      <div className="flex items-center justify-between">
        <button
          onClick={onBack}
          className="px-4 py-2 rounded-xl bg-white border border-slate-200 font-bold text-slate-700 flex items-center gap-2 hover:bg-slate-50 cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" /> Kembali
        </button>
        <span className={`px-3 py-1 rounded-full text-xs font-extrabold ${world.accent}`}>
          Dunia {world.id} dari 10
        </span>
      </div>

      <div className="bg-white rounded-[2rem] shadow-xl border border-emerald-100 overflow-hidden">
        <div className={`bg-gradient-to-r ${world.color} p-6 text-white`}>
          <h2 className="text-2xl sm:text-3xl font-extrabold">{world.title}</h2>
          <p className="text-white/90 text-sm mt-1">{world.subtitle}</p>
        </div>

        <div className="p-6 sm:p-8">
          {stage === 'lesson' && (
            <div className="space-y-6">
              <div className="space-y-3">
                {world.lessons.map((text, i) => (
                  <div key={i} className="flex items-start gap-3 p-4 rounded-2xl bg-emerald-50/70 border border-emerald-100">
                    <div className="w-7 h-7 rounded-full bg-emerald-600 text-white font-extrabold text-sm flex items-center justify-center shrink-0">
                      {i + 1}
                    </div>
                    <p className="text-slate-700 font-semibold leading-relaxed">{text}</p>
                  </div>
                ))}
              </div>

              {world.id === 3 && (
                <div className="pt-2">
                  <h4 className="font-extrabold text-slate-800 mb-3 text-sm">Kartu Pengenalan Huruf Hijaiyah</h4>
                  <div className="grid grid-cols-3 sm:grid-cols-6 gap-2 max-h-56 overflow-y-auto pr-1">
                    {HIJAIYAH_DATA.map((h) => (
                      <div key={h.name} className="p-2.5 rounded-2xl bg-amber-50 border border-amber-200 text-center">
                        <div dir="rtl" className="text-3xl font-bold text-emerald-900">{h.char}</div>
                        <div className="text-[11px] font-bold text-amber-800 mt-1">{h.name}</div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <button
                onClick={() => { sfx.playClick(); setStage('game'); }}
                className="w-full py-4 rounded-2xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white font-extrabold text-lg shadow-lg flex items-center justify-center gap-2 cursor-pointer"
              >
                <Play className="w-5 h-5 fill-current" /> Mulai Mini-Game
              </button>
            </div>
          )}

          {stage === 'game' && world.questions && (
            <div className="space-y-6">
              <div className="flex items-center justify-between text-sm font-bold text-slate-500">
                <span>Pertanyaan {qIndex + 1} / {world.questions.length}</span>
                <span>Skor: {correctCount}</span>
              </div>

              <div className="text-center space-y-4">
                <h3 className="text-xl sm:text-2xl font-extrabold text-slate-800">
                  {world.questions[qIndex].q}
                </h3>
                {world.questions[qIndex].displayArabic && (
                  <div dir="rtl" className="inline-block px-10 py-6 rounded-3xl bg-amber-50 border-2 border-amber-200 text-6xl font-bold text-emerald-900 shadow-inner">
                    {world.questions[qIndex].displayArabic}
                  </div>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {world.questions[qIndex].options.map((opt, idx) => {
                  const isArabicOpt = world.type === 'hijaiyah';
                  let btnCls = 'bg-slate-50 hover:bg-emerald-50 border-slate-200 hover:border-emerald-400 text-slate-800';
                  if (selectedOpt !== null) {
                    if (idx === world.questions[qIndex].answer) {
                      btnCls = 'bg-emerald-100 border-emerald-500 text-emerald-900';
                    } else if (idx === selectedOpt) {
                      btnCls = 'bg-rose-100 border-rose-400 text-rose-800';
                    }
                  }
                  return (
                    <button
                      key={idx}
                      onClick={() => handleAnswer(idx)}
                      className={`p-4 rounded-2xl border-2 font-extrabold transition cursor-pointer ${
                        isArabicOpt ? 'text-4xl py-6' : 'text-base'
                      } ${btnCls}`}
                    >
                      {opt}
                    </button>
                  );
                })}
              </div>

              {feedback && (
                <div className={`p-4 rounded-2xl border font-bold text-sm flex items-start gap-2.5 ${
                  feedback.ok ? 'bg-emerald-50 border-emerald-200 text-emerald-800' : 'bg-amber-50 border-amber-200 text-amber-900'
                }`}>
                  {feedback.ok ? <CheckCircle2 className="w-5 h-5 shrink-0" /> : <Heart className="w-5 h-5 shrink-0" />}
                  <span>{feedback.text}</span>
                </div>
              )}

              {selectedOpt !== null && (
                <button
                  onClick={nextQuestion}
                  className="w-full py-3.5 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold flex items-center justify-center gap-2 cursor-pointer"
                >
                  {qIndex + 1 < world.questions.length ? 'Pertanyaan Berikutnya' : 'Lihat Hasil'}
                  <ArrowRight className="w-5 h-5" />
                </button>
              )}
            </div>
          )}

          {stage === 'game' && world.type === 'order' && (
            <div className="space-y-6">
              <p className="text-center font-bold text-slate-700">
                Ketuk nama surah sesuai urutan yang benar (1 sampai 4):
              </p>
              <div className="flex flex-wrap justify-center gap-2 min-h-[56px] p-3 rounded-2xl bg-emerald-50 border-2 border-dashed border-emerald-300">
                {orderPick.length === 0 && <span className="text-emerald-600/70 text-sm font-semibold">Urutan surah akan muncul di sini...</span>}
                {orderPick.map((item, i) => (
                  <span key={item} className="px-4 py-2 rounded-xl bg-emerald-600 text-white font-extrabold text-sm">
                    {i + 1}. {item}
                  </span>
                ))}
              </div>
              <div className="grid grid-cols-2 gap-3">
                {shuffledOrder.map((item) => (
                  <button
                    key={item}
                    onClick={() => handleOrderPick(item)}
                    className="p-4 rounded-2xl bg-amber-50 hover:bg-amber-100 border-2 border-amber-300 text-amber-900 font-extrabold text-lg cursor-pointer"
                  >
                    {item}
                  </button>
                ))}
              </div>
            </div>
          )}

          {stage === 'game' && world.type === 'match' && (
            <div className="space-y-5">
              <p className="text-center font-bold text-slate-700">
                Pilih satu bacaan di kiri, lalu ketuk artinya yang sesuai di kanan!
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-2.5">
                  {world.pairs.map((p) => {
                    const done = matchedIds.includes(p.id);
                    const active = matchLeft === p.id;
                    return (
                      <button
                        key={p.id}
                        disabled={done}
                        onClick={() => { sfx.playClick(); setMatchLeft(p.id); }}
                        className={`w-full p-4 rounded-2xl border-2 font-extrabold text-sm text-left transition cursor-pointer ${
                          done
                            ? 'bg-emerald-100 border-emerald-400 text-emerald-800 opacity-70'
                            : active
                            ? 'bg-amber-100 border-amber-500 text-amber-900 shadow-md'
                            : 'bg-slate-50 border-slate-200 hover:border-amber-400'
                        }`}
                      >
                        {p.left}
                      </button>
                    );
                  })}
                </div>
                <div className="space-y-2.5">
                  {world.pairs.map((p) => {
                    const done = matchedIds.includes(p.id);
                    return (
                      <button
                        key={p.id}
                        disabled={done}
                        onClick={() => handleMatchRight(p.id)}
                        className={`w-full p-4 rounded-2xl border-2 font-semibold text-sm text-left transition cursor-pointer ${
                          done
                            ? 'bg-emerald-100 border-emerald-400 text-emerald-800 opacity-70'
                            : 'bg-sky-50 border-sky-200 hover:border-sky-400 text-sky-900'
                        }`}
                      >
                        {p.right}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {stage === 'result' && (
            <div className="text-center space-y-5 py-4">
              <div className="w-20 h-20 mx-auto rounded-3xl bg-amber-100 border-2 border-amber-300 flex items-center justify-center text-amber-500">
                <Trophy className="w-10 h-10" />
              </div>
              <h3 className="text-3xl font-extrabold text-slate-800">MasyaAllah, Hebat Sekali!</h3>
              <p className="text-slate-600 font-medium">
                Kamu telah menyelesaikan <strong>{world.title}</strong> dan membuka lencana <strong>{world.badgeName}</strong>.
              </p>
              <div className="flex flex-wrap justify-center gap-3 pt-2">
                <button
                  onClick={() => {
                    setStage('game');
                    setQIndex(0);
                    setSelectedOpt(null);
                    setFeedback(null);
                    setCorrectCount(0);
                  }}
                  className="px-6 py-3 rounded-2xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold flex items-center gap-2 cursor-pointer"
                >
                  <RotateCcw className="w-4 h-4" /> Ulangi
                </button>
                <button
                  onClick={onBack}
                  className="px-6 py-3 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold flex items-center gap-2 cursor-pointer"
                >
                  Pilih Dunia Lain <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function ParentDashboard({ progress, completedCount, totalWorlds, playerLevel, onSelectWorld, onUpdateName }) {
  const [nameDraft, setNameDraft] = useState(progress.playerName);
  const notCompleted = WORLDS_DATA.filter((w) => !progress.completedWorlds.includes(w.id));

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-800">Halaman Khusus Orang Tua</h2>
        <p className="text-slate-600 mt-1">Pantau perkembangan belajar dan riwayat permainan anak Anda.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        <div className="bg-white rounded-3xl p-6 border border-slate-100 shadow-sm space-y-4">
          <h3 className="font-extrabold text-slate-800 text-lg">Profil Anak</h3>
          <div>
            <label className="text-xs font-bold text-slate-500">Nama Pemain</label>
            <div className="flex gap-2 mt-1">
              <input
                value={nameDraft}
                onChange={(e) => setNameDraft(e.target.value)}
                className="flex-1 px-3 py-2 rounded-xl border border-slate-200 font-semibold text-sm outline-none focus:border-emerald-500"
              />
              <button
                onClick={() => onUpdateName(nameDraft.trim() || 'Rafi')}
                className="px-3 py-2 rounded-xl bg-emerald-600 text-white font-bold text-sm cursor-pointer"
              >
                Simpan
              </button>
            </div>
          </div>
          <div className="pt-2 space-y-2 text-sm">
            <div className="flex justify-between"><span className="text-slate-500">Level Saat Ini</span><span className="font-extrabold">Level {playerLevel}</span></div>
            <div className="flex justify-between"><span className="text-slate-500">Total Bintang</span><span className="font-extrabold text-amber-600">{progress.stars} Bintang</span></div>
            <div className="flex justify-between"><span className="text-slate-500">Dunia Selesai</span><span className="font-extrabold text-emerald-700">{completedCount} dari {totalWorlds}</span></div>
          </div>
        </div>

        <div className="lg:col-span-2 bg-white rounded-3xl p-6 border border-slate-100 shadow-sm">
          <h3 className="font-extrabold text-slate-800 text-lg mb-3">Materi yang Belum Selesai</h3>
          {notCompleted.length === 0 ? (
            <p className="text-emerald-700 font-bold bg-emerald-50 p-4 rounded-2xl">
              Alhamdulillah! Seluruh 10 dunia telah selesai dipelajari.
            </p>
          ) : (
            <div className="flex flex-wrap gap-2">
              {notCompleted.map((w) => (
                <button
                  key={w.id}
                  onClick={() => onSelectWorld(w.id)}
                  className="px-3.5 py-2 rounded-xl bg-amber-50 hover:bg-amber-100 border border-amber-200 text-amber-900 font-bold text-xs cursor-pointer"
                >
                  Dunia {w.id}: {w.title}
                </button>
              ))}
            </div>
          )}

          <h3 className="font-extrabold text-slate-800 text-lg mt-6 mb-3">Riwayat Permainan Terbaru</h3>
          {progress.history.length === 0 ? (
            <p className="text-slate-500 text-sm">Belum ada riwayat permainan.</p>
          ) : (
            <div className="divide-y divide-slate-100">
              {progress.history.slice(0, 6).map((h) => (
                <div key={h.id} className="py-2.5 flex items-center justify-between text-sm">
                  <div>
                    <div className="font-bold text-slate-800">{h.worldTitle}</div>
                    <div className="text-xs text-slate-500">{h.date} • Skor {h.score}</div>
                  </div>
                  <div className="font-extrabold text-amber-600 flex items-center gap-1">
                    <Star className="w-4 h-4 fill-amber-400 text-amber-400" /> {h.stars}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function CertificateView({ playerName, completedCount, totalWorlds, stars }) {
  const unlocked = completedCount >= totalWorlds;
  return (
    <div className="max-w-3xl mx-auto space-y-5">
      {!unlocked && (
        <div className="p-4 rounded-2xl bg-amber-50 border border-amber-200 text-amber-900 font-semibold text-sm flex items-center gap-2">
          <Lock className="w-5 h-5 shrink-0" />
          Sertifikat pratinjau. Selesaikan {totalWorlds - completedCount} dunia lagi untuk membuka sertifikat kelulusan resmi.
        </div>
      )}

      <div className="bg-white rounded-[2rem] p-8 sm:p-12 border-[10px] border-double border-amber-400 shadow-2xl text-center space-y-5 relative overflow-hidden">
        <div className="flex justify-center">
          <LogoMCB09 />
        </div>
        <div className="text-xs font-extrabold tracking-[0.25em] text-emerald-700 uppercase">
          Penghargaan Kelulusan
        </div>
        <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900">
          SERTIFIKAT ANAK HEBAT
        </h2>
        <p className="text-slate-600 font-medium">Dengan bangga diberikan kepada:</p>
        <div className="text-3xl sm:text-4xl font-extrabold text-emerald-700 border-b-2 border-amber-300 inline-block px-8 pb-2">
          {playerName}
        </div>
        <p className="text-slate-600 max-w-lg mx-auto leading-relaxed text-sm sm:text-base">
          Telah menyelesaikan game edukasi <strong>AKU CINTA AL-QUR&apos;AN</strong> (Belajar Mengaji dan Mengenal Al-Qur&apos;an) dengan perolehan <strong>{stars} Bintang</strong>.
        </p>
        <div className="pt-4 flex items-center justify-center gap-8 text-xs text-slate-500 font-bold">
          <span>Brand: MCB09 – MC Berkah Ilahi 09</span>
          <span>Tahun: 2026</span>
        </div>
      </div>

      <div className="flex justify-center">
        <button
          onClick={() => window.print()}
          className="px-6 py-3.5 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold shadow-lg flex items-center gap-2 cursor-pointer"
        >
          <Printer className="w-5 h-5" /> Cetak / Simpan PDF
        </button>
      </div>
    </div>
  );
}

function AdminLoginModal({ onClose, onSubmit }) {
  const [pin, setPin] = useState('');
  const [err, setErr] = useState('');
  return (
    <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="w-full max-w-sm bg-white rounded-3xl p-6 shadow-2xl space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="font-extrabold text-slate-800 text-lg">Akses Administrator</h3>
          <button onClick={onClose} className="p-1.5 rounded-lg hover:bg-slate-100 cursor-pointer"><X className="w-5 h-5" /></button>
        </div>
        <input
          type="password"
          value={pin}
          onChange={(e) => setPin(e.target.value)}
          placeholder="Masukkan PIN Admin"
          className="w-full px-4 py-3 rounded-2xl border-2 border-slate-200 focus:border-emerald-500 outline-none font-semibold"
        />
        {err && <p className="text-xs font-bold text-rose-600">{err}</p>}
        <button
          onClick={() => {
            if (!onSubmit(pin)) setErr('PIN administrator tidak valid.');
          }}
          className="w-full py-3 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold cursor-pointer"
        >
          Masuk Panel Admin
        </button>
      </div>
    </div>
  );
}

function AdminPanel({ serverCodes, setServerCodes, onLogout }) {
  const [customer, setCustomer] = useState('');
  const [expires, setExpires] = useState('2027-12-31');

  const createCode = () => {
    const random = Math.random().toString(36).substring(2, 7).toUpperCase();
    const newCode = {
      id: `C-${Date.now().toString().slice(-3)}`,
      codeHash: `MCB09-${random}`,
      customer: customer.trim() || 'Pelanggan Baru Winme',
      active: true,
      expires,
      usedCount: 0,
      maxDevices: 2
    };
    setServerCodes((prev) => [newCode, ...prev]);
    setCustomer('');
  };

  const toggleCode = (id) => {
    setServerCodes((prev) =>
      prev.map((c) => (c.id === id ? { ...c, active: !c.active } : c))
    );
  };

  return (
    <div className="min-h-screen bg-slate-50 p-4 sm:p-8">
      <div className="max-w-5xl mx-auto space-y-6">
        <div className="bg-white rounded-3xl p-6 shadow-sm border border-slate-200 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <LogoMCB09 size="sm" />
            <span className="px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-extrabold">Panel Admin</span>
          </div>
          <button onClick={onLogout} className="px-4 py-2 rounded-xl bg-rose-50 text-rose-700 font-bold text-sm flex items-center gap-2 cursor-pointer">
            <LogOut className="w-4 h-4" /> Keluar
          </button>
        </div>

        <div className="bg-white rounded-3xl p-6 shadow-sm border border-slate-200 space-y-4">
          <h3 className="font-extrabold text-slate-800 text-lg">Buat Kode Akses Pelanggan Baru</h3>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <input
              value={customer}
              onChange={(e) => setCustomer(e.target.value)}
              placeholder="Nama pembeli / TPQ"
              className="px-4 py-2.5 rounded-xl border border-slate-200 font-semibold text-sm"
            />
            <input
              type="date"
              value={expires}
              onChange={(e) => setExpires(e.target.value)}
              className="px-4 py-2.5 rounded-xl border border-slate-200 font-semibold text-sm"
            />
            <button
              onClick={createCode}
              className="px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-sm flex items-center justify-center gap-2 cursor-pointer"
            >
              <Plus className="w-4 h-4" /> Buat Kode Unik
            </button>
          </div>
        </div>

        <div className="bg-white rounded-3xl p-6 shadow-sm border border-slate-200 overflow-x-auto">
          <h3 className="font-extrabold text-slate-800 text-lg mb-4">Daftar Kode Akses</h3>
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="text-slate-500 border-b">
                <th className="py-2 pr-4">Kode</th>
                <th className="py-2 pr-4">Pelanggan</th>
                <th className="py-2 pr-4">Masa Berlaku</th>
                <th className="py-2 pr-4">Pemakaian</th>
                <th className="py-2 pr-4">Status</th>
                <th className="py-2">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {serverCodes.map((c) => (
                <tr key={c.id}>
                  <td className="py-3 pr-4 font-mono font-bold text-emerald-700">{c.codeHash}</td>
                  <td className="py-3 pr-4 font-semibold">{c.customer}</td>
                  <td className="py-3 pr-4">{c.expires}</td>
                  <td className="py-3 pr-4">{c.usedCount} / {c.maxDevices} perangkat</td>
                  <td className="py-3 pr-4">
                    <span className={`px-2.5 py-1 rounded-full text-xs font-bold ${c.active ? 'bg-emerald-100 text-emerald-800' : 'bg-rose-100 text-rose-700'}`}>
                      {c.active ? 'Aktif' : 'Nonaktif'}
                    </span>
                  </td>
                  <td className="py-3">
                    <button
                      onClick={() => toggleCode(c.id)}
                      className="text-xs font-bold text-slate-700 hover:text-emerald-700 underline cursor-pointer"
                    >
                      {c.active ? 'Nonaktifkan' : 'Aktifkan'}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}