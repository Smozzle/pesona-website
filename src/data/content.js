// Site content in one place. Replace placeholders here once PESONA approves the details.

import sharonPhoto from '../assets/leaders/sharon-june-martin.webp'

export const navLinks = [
  { href: '#home', label: 'Home' },
  { href: '#about', label: 'About' },
  { href: '#leadership', label: 'Leadership' },
  { href: '#exco', label: 'EXCO' },
  { href: '#branches', label: 'Branches' },
  { href: '#events', label: 'Events' },
  { href: '#news', label: 'News & Gallery' },
  { href: '#membership', label: 'Membership' },
  { href: '#contact', label: 'Contact' },
]

export const officialEmail = 'pesona.official@example.com'

// About: from Perlembagaan PESONA, Fasal 1 (Nama).
export const about = {
  fullName: 'Persatuan Solusi Niaga Sabah',
  shortName: 'PESONA',
  status: 'Negeri',
  definition:
    '"Persatuan Solusi Niaga Sabah" ditakrifkan sebagai sebuah entiti pertubuhan kolektif yang menghimpunkan komuniti peniaga dan usahawan di negeri Sabah, berperanan sebagai pemangkin daya saing melalui penyediaan jalan penyelesaian strategik, inovatif, dan berdaya laksana bagi memacu pertumbuhan ekonomi, kemampanan ekosistem perniagaan tempatan, serta pembelaan kebajikan warganya.',
  nameMeaning: [
    {
      word: 'Persatuan',
      meaning:
        'Satu gabungan, muafakat, dan kesatuan kolektif dalam kalangan usahawan, peniaga, penggiat industri, dan profesional ekonomi yang berteraskan kerjasama erat demi kepentingan bersama.',
    },
    {
      word: 'Solusi',
      meaning:
        'Mencerminkan peranan persatuan sebagai pusat resolusi, inovasi, dan strategi praktikal. Kata ini menekankan komitmen persatuan dalam merungkai cabaran operasi, pemasaran, kewangan, digitalisasi, dan dasar yang dihadapi ekosistem perniagaan.',
    },
    {
      word: 'Niaga',
      meaning:
        'Mewakili teras aktiviti ekonomi, perdagangan, keusahawanan, dan pembangunan perniagaan mampan bagi menjana pertumbuhan nilai, peluang pekerjaan, dan daya saing pasaran.',
    },
    {
      word: 'Sabah',
      meaning:
        'Menandakan identiti geografi, fokus komuniti, serta komitmen persatuan dalam memacu pembangunan sosioekonomi tempatan berasaskan potensi sumber dan landskap perdagangan negeri Sabah.',
    },
  ],
  // Fill in once approved by the Majlis Tertinggi (MT).
  vision: null,
  mission: null,
}

// Majlis Tertinggi (MT). Add a photo path once supplied.
const mtData = [
  { position: 'President', name: 'Sitti Zaynab binti Basalie' },
  { position: 'Deputy President', name: 'Danial Asyraf bin Abd Rahman' },
  { position: 'Secretary', name: 'Sharon June Martin', photo: sharonPhoto },
  { position: 'Deputy Secretary', name: 'Suziliana Mosingkil' },
  { position: 'Treasurer', name: 'Siti Nur Sofia binti Saat' },
  { position: 'Deputy Treasurer', name: 'Mohd Fadzli bin Abd Mumin' },
]

export const mtLeaders = mtData.map((leader) => ({
  category: 'Majlis Tertinggi',
  photo: null,
  ...leader,
}))

// EXCO: 18 portfolios in 4 clusters. Fill in name and photo once confirmed.
const excoData = [
  {
    id: 'A',
    title: 'Tadbir Urus, Dasar & Jaringan',
    portfolios: [
      'Perancangan Strategik, Dasar & Hubungan Kerajaan',
      'Kewangan, Pelaburan & Akses Pembiayaan',
      'Perundangan, Tadbir Urus & Pematuhan',
      'Komunikasi Korporat, Media & Penjenamaan',
      'Penyelidikan, Data & Khidmat Nasihat Pensijilan',
    ],
  },
  {
    id: 'B',
    title: 'Ekonomi Digital, Industri & Infrastruktur',
    portfolios: [
      'Keusahawanan, PKS & Pemula Niaga (Startup)',
      'Teknologi, Inovasi & Kecerdasan Buatan (AI)',
      'Ekonomi Gig, Pekerja Bebas & Ekonomi Oren',
      'Logistik, Rantaian Bekalan & Infrastruktur Niaga',
      'Perdagangan Serantau & Antarabangsa (BIMP-EAGA / IKN)',
    ],
  },
  {
    id: 'C',
    title: 'Sektor Tunjang Sabah & Kelestarian',
    portfolios: [
      'Agro-Makanan, Perikanan & Ekonomi Biru',
      'Pelancongan, Kebudayaan & Kelestarian Hijau (ESG)',
    ],
  },
  {
    id: 'D',
    title: 'Modal Insan, Wilayah & Kesejahteraan Komuniti',
    portfolios: [
      'Pendidikan, Latihan & Pembangunan Bakat (TVET)',
      'Belia & Sukan',
      'Pemerkasaan Wanita, Kesihatan & Inklusiviti',
      'Kebajikan, Sosial & Tanggungjawab Korporat (CSR)',
      'Pembangunan Luar Bandar & Wilayah',
      'Keahlian, Cawangan Parlimen & Advokasi PBT',
    ],
  },
];

let excoNumber = 0
export const excoClusters = excoData.map((cluster) => ({
  id: cluster.id,
  title: cluster.title,
  portfolios: cluster.portfolios.map((portfolio) => {
    excoNumber += 1
    return {
      category: `EXCO ${String(excoNumber).padStart(2, '0')}`,
      position: `EXCO ${portfolio}`,
      name: null,
      photo: null,
    }
  }),
}))

export const events = [
  {
    title: 'Upcoming PESONA programme',
    day: '—',
    dateLabel: 'Date TBC',
    description: 'Event details and venue will be announced soon.',
  },
  {
    title: 'Community gathering',
    day: '—',
    dateLabel: 'Date TBC',
    description: 'More information will be shared once confirmed.',
  },
]

export const newsItems = [
  {
    image: 'News image placeholder',
    tag: 'Announcement · To be updated',
    title: 'Latest PESONA updates',
    summary: 'Official news and announcements will appear here.',
  },
  {
    image: 'Bulletin placeholder',
    tag: 'Bulletin · To be updated',
    title: 'Community bulletin',
    summary: 'Read notices, highlights and important information.',
  },
  {
    image: 'Photo gallery placeholder',
    tag: 'Gallery · To be updated',
    title: 'Moments together',
    summary: 'Browse photos from programmes and activities.',
  },
]

export const adminAreas = [
  { title: 'Content management', text: 'Update homepage, news, bulletins and gallery.' },
  { title: 'Leadership profiles', text: 'Manage MT and EXCO names, photos and posts.' },
  { title: 'Membership review', text: 'View applications and approve or reject membership requests.' },
  { title: 'Payment verification', text: 'Check membership payment evidence and record verification decisions.' },
  { title: 'Audit log', text: 'Review sign-ins, content changes and membership decisions by account.' },
]
