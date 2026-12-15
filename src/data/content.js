// Site content in one place. Replace placeholders here once PESONA approves the details.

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

const mtPositions = [
  'President',
  'Deputy President',
  'Secretary',
  'Deputy Secretary',
  'Treasurer',
  'Deputy Treasurer',
]

// Majlis Tertinggi (MT): fill in name and photo once confirmed.
export const mtLeaders = mtPositions.map((position) => ({
  category: 'Majlis Tertinggi',
  position,
  name: null,
  photo: null,
}))

// EXCO: rename each portfolio (e.g. 'Youth & Sports') once PESONA confirms them.
export const excoPortfolios = Array.from({ length: 18 }, (_, i) => ({
  category: 'EXCO',
  position: `EXCO Portfolio ${String(i + 1).padStart(2, '0')}`,
  name: null,
  photo: null,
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
