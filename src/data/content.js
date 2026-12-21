// Site content in one place. Replace placeholders here once PESONA approves the details.
// Text that changes with the language switch is written as { ms: '...', en: '...' }.
// Names and email addresses stay as plain strings.

export const navLinks = [
  { href: '#home', label: { ms: 'Utama', en: 'Home' } },
  { href: '#about', label: { ms: 'Tentang', en: 'About' } },
  { href: '#leadership', label: { ms: 'Kepimpinan', en: 'Leadership' } },
  { href: '#exco', label: { ms: 'EXCO', en: 'EXCO' } },
  { href: '#branches', label: { ms: 'Cawangan', en: 'Branches' } },
  { href: '#events', label: { ms: 'Acara', en: 'Events' } },
  { href: '#news', label: { ms: 'Berita & Galeri', en: 'News & Gallery' } },
  { href: '#membership', label: { ms: 'Keahlian', en: 'Membership' } },
  { href: '#contact', label: { ms: 'Hubungi', en: 'Contact' } },
]

export const officialEmail = 'pesona.official@example.com'

// About: from Perlembagaan PESONA, Fasal 1 (Nama). The Malay text is the official wording;
// the English text is a translation for the English version of the site.
export const about = {
  fullName: 'Persatuan Solusi Niaga Sabah',
  shortName: 'PESONA',
  status: { ms: 'Negeri', en: 'State' },
  definition: {
    ms: '"Persatuan Solusi Niaga Sabah" ditakrifkan sebagai sebuah entiti pertubuhan kolektif yang menghimpunkan komuniti peniaga dan usahawan di negeri Sabah, berperanan sebagai pemangkin daya saing melalui penyediaan jalan penyelesaian strategik, inovatif, dan berdaya laksana bagi memacu pertumbuhan ekonomi, kemampanan ekosistem perniagaan tempatan, serta pembelaan kebajikan warganya.',
    en: '"Persatuan Solusi Niaga Sabah" (Sabah Business Solutions Association) is a collective organisation that brings together the business and entrepreneur community of Sabah. It acts as a catalyst for competitiveness by providing strategic, innovative and practical solutions that drive economic growth, strengthen the sustainability of the local business ecosystem and safeguard the welfare of its members.',
  },
  nameMeaning: [
    {
      word: 'Persatuan',
      meaning: {
        ms: 'Satu gabungan, muafakat, dan kesatuan kolektif dalam kalangan usahawan, peniaga, penggiat industri, dan profesional ekonomi yang berteraskan kerjasama erat demi kepentingan bersama.',
        en: '(Association) A coalition and collective union of entrepreneurs, traders, industry players and economic professionals, built on close cooperation for the common good.',
      },
    },
    {
      word: 'Solusi',
      meaning: {
        ms: 'Mencerminkan peranan persatuan sebagai pusat resolusi, inovasi, dan strategi praktikal. Kata ini menekankan komitmen persatuan dalam merungkai cabaran operasi, pemasaran, kewangan, digitalisasi, dan dasar yang dihadapi ekosistem perniagaan.',
        en: '(Solutions) Reflects the association’s role as a centre for resolution, innovation and practical strategy, and its commitment to solving the operational, marketing, financial, digitalisation and policy challenges faced by the business ecosystem.',
      },
    },
    {
      word: 'Niaga',
      meaning: {
        ms: 'Mewakili teras aktiviti ekonomi, perdagangan, keusahawanan, dan pembangunan perniagaan mampan bagi menjana pertumbuhan nilai, peluang pekerjaan, dan daya saing pasaran.',
        en: '(Business) Represents the core of economic activity, trade, entrepreneurship and sustainable business development that creates value, jobs and market competitiveness.',
      },
    },
    {
      word: 'Sabah',
      meaning: {
        ms: 'Menandakan identiti geografi, fokus komuniti, serta komitmen persatuan dalam memacu pembangunan sosioekonomi tempatan berasaskan potensi sumber dan landskap perdagangan negeri Sabah.',
        en: 'Marks the association’s geographical identity, community focus and commitment to driving local socio-economic development based on the resources and trade landscape of Sabah.',
      },
    },
  ],
  // Fill in as { ms: '...', en: '...' } once approved by the Majlis Tertinggi (MT).
  vision: null,
  mission: null,
}

// Majlis Tertinggi (MT). Add a photo path once supplied.
// bio and expertise are draft role summaries; confirm each with the MT member before launch.
const mtData = [
  {
    position: { ms: 'Presiden', en: 'President' },
    name: 'Zay Basalie',
    bio: {
      ms: 'Menerajui hala tuju strategik PESONA dan mewakili persatuan dalam hubungan bersama kerajaan, industri dan rakan strategik.',
      en: 'Leads PESONA’s strategic direction and represents the association with government, industry and strategic partners.',
    },
    expertise: [
      { ms: 'Kepimpinan strategik', en: 'Strategic leadership' },
      { ms: 'Jaringan industri', en: 'Industry networks' },
      { ms: 'Advokasi usahawan', en: 'Entrepreneur advocacy' },
    ],
  },
  {
    position: { ms: 'Timbalan Presiden', en: 'Deputy President' },
    name: 'Danial Asyraf',
    bio: {
      ms: 'Membantu Presiden memacu agenda persatuan dan menyelaras pelaksanaan program serta portfolio EXCO.',
      en: 'Supports the President in driving the association’s agenda and coordinates programmes and EXCO portfolios.',
    },
    expertise: [
      { ms: 'Pengurusan program', en: 'Programme management' },
      { ms: 'Penyelarasan EXCO', en: 'EXCO coordination' },
      { ms: 'Pembangunan perniagaan', en: 'Business development' },
    ],
  },
  {
    position: { ms: 'Naib Presiden I', en: 'Vice President I' },
    name: 'Dr Sharifah Milda',
    bio: {
      ms: 'Mengetuai inisiatif ilmu dan penyelidikan bagi memperkukuh kapasiti usahawan serta keputusan berasaskan data.',
      en: 'Leads knowledge and research initiatives that build entrepreneur capacity and data-informed decisions.',
    },
    expertise: [
      { ms: 'Penyelidikan & akademik', en: 'Research & academia' },
      { ms: 'Pembangunan kapasiti', en: 'Capacity building' },
      { ms: 'Khidmat nasihat', en: 'Advisory' },
    ],
  },
  {
    position: { ms: 'Naib Presiden II', en: 'Vice President II' },
    name: 'Nasrul Sharuddin',
    bio: {
      ms: 'Menerajui penglibatan ahli dan kerjasama cawangan supaya manfaat persatuan sampai ke seluruh Sabah.',
      en: 'Leads member engagement and branch collaboration so the association’s benefits reach all of Sabah.',
    },
    expertise: [
      { ms: 'Penglibatan ahli', en: 'Member engagement' },
      { ms: 'Hubungan cawangan', en: 'Branch relations' },
      { ms: 'Kerjasama komuniti', en: 'Community partnerships' },
    ],
  },
  {
    position: { ms: 'Setiausaha', en: 'Secretary' },
    name: 'Sharon June',
    bio: {
      ms: 'Mengurus pentadbiran, mesyuarat dan rekod rasmi persatuan serta memastikan tadbir urus yang teratur.',
      en: 'Manages the association’s administration, meetings and official records, keeping governance in order.',
    },
    expertise: [
      { ms: 'Pentadbiran', en: 'Administration' },
      { ms: 'Tadbir urus', en: 'Governance' },
      { ms: 'Komunikasi rasmi', en: 'Official communications' },
    ],
  },
  {
    position: { ms: 'Timbalan Setiausaha', en: 'Deputy Secretary' },
    name: 'Suziliana Mo',
    bio: {
      ms: 'Menyokong urusan kesetiausahaan dan menerajui platform digital persatuan, termasuk laman web rasmi PESONA.',
      en: 'Supports secretariat work and leads the association’s digital platforms, including the official PESONA website.',
    },
    expertise: [
      { ms: 'Pembangunan perisian', en: 'Software development' },
      { ms: 'Transformasi digital', en: 'Digital transformation' },
      { ms: 'Dokumentasi sistem', en: 'System documentation' },
    ],
  },
  {
    position: { ms: 'Bendahari', en: 'Treasurer' },
    name: 'Sofia Saat',
    bio: {
      ms: 'Mengurus kewangan persatuan, termasuk belanjawan, kutipan yuran dan laporan kewangan kepada ahli.',
      en: 'Manages the association’s finances, including budgeting, fee collection and financial reporting to members.',
    },
    expertise: [
      { ms: 'Pengurusan kewangan', en: 'Financial management' },
      { ms: 'Belanjawan', en: 'Budgeting' },
      { ms: 'Pelaporan kewangan', en: 'Financial reporting' },
    ],
  },
  {
    position: { ms: 'Timbalan Bendahari', en: 'Deputy Treasurer' },
    name: 'Mohd Fadzli',
    bio: {
      ms: 'Membantu Bendahari dalam rekod akaun dan pematuhan kewangan bagi memastikan ketelusan dana persatuan.',
      en: 'Assists the Treasurer with account records and financial compliance to keep the association’s funds transparent.',
    },
    expertise: [
      { ms: 'Perakaunan', en: 'Accounting' },
      { ms: 'Pematuhan', en: 'Compliance' },
      { ms: 'Kawalan dalaman', en: 'Internal controls' },
    ],
  },
]

export const mtLeaders = mtData.map((leader) => ({
  id: leader.position.en,
  photo: null,
  ...leader,
}))

// EXCO: 18 portfolios in 4 clusters. Fill in name and photo once confirmed.
const excoData = [
  {
    id: 'A',
    title: { ms: 'Tadbir Urus, Dasar & Jaringan', en: 'Governance, Policy & Networks' },
    portfolios: [
      { ms: 'Perancangan Strategik, Dasar & Hubungan Kerajaan', en: 'Strategic Planning, Policy & Government Relations' },
      { ms: 'Kewangan, Pelaburan & Akses Pembiayaan', en: 'Finance, Investment & Access to Financing' },
      { ms: 'Perundangan, Tadbir Urus & Pematuhan', en: 'Legal, Governance & Compliance' },
      { ms: 'Komunikasi Korporat, Media & Penjenamaan', en: 'Corporate Communications, Media & Branding' },
      { ms: 'Penyelidikan, Data & Khidmat Nasihat Pensijilan', en: 'Research, Data & Certification Advisory' },
    ],
  },
  {
    id: 'B',
    title: { ms: 'Ekonomi Digital, Industri & Infrastruktur', en: 'Digital Economy, Industry & Infrastructure' },
    portfolios: [
      { ms: 'Keusahawanan, PKS & Pemula Niaga (Startup)', en: 'Entrepreneurship, SMEs & Startups' },
      { ms: 'Teknologi, Inovasi & Kecerdasan Buatan (AI)', en: 'Technology, Innovation & Artificial Intelligence (AI)' },
      { ms: 'Ekonomi Gig, Pekerja Bebas & Ekonomi Oren', en: 'Gig Economy, Freelancers & Orange Economy' },
      { ms: 'Logistik, Rantaian Bekalan & Infrastruktur Niaga', en: 'Logistics, Supply Chain & Business Infrastructure' },
      { ms: 'Perdagangan Serantau & Antarabangsa (BIMP-EAGA / IKN)', en: 'Regional & International Trade (BIMP-EAGA / IKN)' },
    ],
  },
  {
    id: 'C',
    title: { ms: 'Sektor Tunjang Sabah & Kelestarian', en: 'Sabah’s Key Sectors & Sustainability' },
    portfolios: [
      { ms: 'Agro-Makanan, Perikanan & Ekonomi Biru', en: 'Agro-Food, Fisheries & Blue Economy' },
      { ms: 'Pelancongan, Kebudayaan & Kelestarian Hijau (ESG)', en: 'Tourism, Culture & Green Sustainability (ESG)' },
    ],
  },
  {
    id: 'D',
    title: { ms: 'Modal Insan, Wilayah & Kesejahteraan Komuniti', en: 'Human Capital, Regions & Community Wellbeing' },
    portfolios: [
      { ms: 'Pendidikan, Latihan & Pembangunan Bakat (TVET)', en: 'Education, Training & Talent Development (TVET)' },
      { ms: 'Belia & Sukan', en: 'Youth & Sports' },
      { ms: 'Pemerkasaan Wanita, Kesihatan & Inklusiviti', en: 'Women’s Empowerment, Health & Inclusivity' },
      { ms: 'Kebajikan, Sosial & Tanggungjawab Korporat (CSR)', en: 'Welfare, Social & Corporate Responsibility (CSR)' },
      { ms: 'Pembangunan Luar Bandar & Wilayah', en: 'Rural & Regional Development' },
      { ms: 'Keahlian, Cawangan Parlimen & Advokasi PBT', en: 'Membership, Parliamentary Branches & Local Authority Advocacy' },
    ],
  },
]

let excoNumber = 0
export const excoClusters = excoData.map((cluster) => ({
  id: cluster.id,
  title: cluster.title,
  portfolios: cluster.portfolios.map((portfolio) => {
    excoNumber += 1
    return {
      id: `exco-${excoNumber}`,
      position: { ms: `EXCO ${portfolio.ms}`, en: `EXCO ${portfolio.en}` },
      name: null,
      photo: null,
    }
  }),
}))

export const events = [
  {
    id: 'programme',
    title: { ms: 'Program PESONA akan datang', en: 'Upcoming PESONA programme' },
    day: '—',
    dateLabel: { ms: 'Tarikh akan diumum', en: 'Date TBC' },
    description: {
      ms: 'Butiran acara dan lokasi akan diumumkan tidak lama lagi.',
      en: 'Event details and venue will be announced soon.',
    },
  },
  {
    id: 'gathering',
    title: { ms: 'Perhimpunan komuniti', en: 'Community gathering' },
    day: '—',
    dateLabel: { ms: 'Tarikh akan diumum', en: 'Date TBC' },
    description: {
      ms: 'Maklumat lanjut akan dikongsi setelah disahkan.',
      en: 'More information will be shared once confirmed.',
    },
  },
]

export const newsItems = [
  {
    id: 'updates',
    image: { ms: 'Ruang gambar berita', en: 'News image placeholder' },
    tag: { ms: 'Pengumuman · Akan dikemas kini', en: 'Announcement · To be updated' },
    title: { ms: 'Berita terkini PESONA', en: 'Latest PESONA updates' },
    summary: {
      ms: 'Berita dan pengumuman rasmi akan dipaparkan di sini.',
      en: 'Official news and announcements will appear here.',
    },
  },
  {
    id: 'bulletin',
    image: { ms: 'Ruang buletin', en: 'Bulletin placeholder' },
    tag: { ms: 'Buletin · Akan dikemas kini', en: 'Bulletin · To be updated' },
    title: { ms: 'Buletin komuniti', en: 'Community bulletin' },
    summary: {
      ms: 'Baca notis, sorotan dan maklumat penting.',
      en: 'Read notices, highlights and important information.',
    },
  },
  {
    id: 'gallery',
    image: { ms: 'Ruang galeri foto', en: 'Photo gallery placeholder' },
    tag: { ms: 'Galeri · Akan dikemas kini', en: 'Gallery · To be updated' },
    title: { ms: 'Detik bersama', en: 'Moments together' },
    summary: {
      ms: 'Lihat foto daripada program dan aktiviti.',
      en: 'Browse photos from programmes and activities.',
    },
  },
]

export const adminAreas = [
  {
    title: { ms: 'Pengurusan kandungan', en: 'Content management' },
    text: { ms: 'Kemas kini halaman utama, berita, buletin dan galeri.', en: 'Update homepage, news, bulletins and gallery.' },
  },
  {
    title: { ms: 'Profil kepimpinan', en: 'Leadership profiles' },
    text: { ms: 'Urus nama, foto dan jawatan MT serta EXCO.', en: 'Manage MT and EXCO names, photos and posts.' },
  },
  {
    title: { ms: 'Semakan keahlian', en: 'Membership review' },
    text: {
      ms: 'Lihat permohonan dan luluskan atau tolak permohonan keahlian.',
      en: 'View applications and approve or reject membership requests.',
    },
  },
  {
    title: { ms: 'Pengesahan bayaran', en: 'Payment verification' },
    text: {
      ms: 'Semak bukti bayaran keahlian dan rekod keputusan pengesahan.',
      en: 'Check membership payment evidence and record verification decisions.',
    },
  },
  {
    title: { ms: 'Log audit', en: 'Audit log' },
    text: {
      ms: 'Semak log masuk, perubahan kandungan dan keputusan keahlian mengikut akaun.',
      en: 'Review sign-ins, content changes and membership decisions by account.',
    },
  },
]
