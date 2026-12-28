const STORAGE_KEY = 'lul_works_v1'

export const featuredWebWorks = [
  {
    id: 'fw1',
    num: '01',
    category: 'Civic Tech',
    icon: 'leaf',
    title: 'Urban Beauty and Green Development Management System',
    description:
      'Developed a digital solution to support urban greenery and city beautification activities, helping manage green development initiatives and improve the coordination and monitoring of urban beautification projects.',
    highlights: ['Green Initiatives', 'Project Coordination', 'Progress Monitoring'],
    stack: [
      { role: 'Frontend', name: 'React' },
      { role: 'Backend', name: 'Laravel' },
    ],
    theme: {
      banner: 'from-emerald-900 via-teal-800 to-navy-deep',
      glow: 'bg-emerald-400/25',
      badge: 'text-emerald-200 bg-emerald-500/20 border-emerald-400/30',
      chip: 'text-emerald-800 bg-emerald-50 border-emerald-200/80',
      iconBg: 'bg-emerald-400/20 border-emerald-300/30 text-emerald-200',
      hoverBorder: 'hover:border-emerald-400',
    },
  },
  {
    id: 'fw2',
    num: '02',
    category: 'Inventory & Logistics',
    icon: 'boxes',
    title: 'Heineken Stock Management System',
    description:
      'Worked on a stock management system designed to manage inventory operations, monitor stock movements, and improve the tracking and control of products.',
    highlights: ['Inventory Operations', 'Stock Movements', 'Product Control'],
    stack: [
      { role: 'Frontend', name: 'React' },
      { role: 'Backend', name: 'Laravel' },
    ],
    theme: {
      banner: 'from-navy-deep via-slate-900 to-emerald-950',
      glow: 'bg-amber-400/20',
      badge: 'text-amber-200 bg-amber-500/20 border-amber-400/30',
      chip: 'text-amber-900 bg-amber-50 border-amber-200/80',
      iconBg: 'bg-amber-400/20 border-amber-300/30 text-amber-200',
      hoverBorder: 'hover:border-amber-400',
    },
  },
  {
    id: 'fw3',
    num: '03',
    category: 'FinTech · Ethiopia',
    icon: 'landmark',
    title: 'Digital Equb Management System',
    description:
      'Digital Equb management system designed to modernize traditional Ethiopian rotating savings practices. Automates member registration, contribution tracking, payment management, collection schedules, and Equb administration, improving transparency, efficiency, and financial record management.',
    highlights: ['Member Registration', 'Contribution Tracking', 'Payout Schedules', 'Financial Records'],
    stack: [
      { role: 'Frontend', name: 'React' },
      { role: 'Backend', name: 'Laravel' },
    ],
    theme: {
      banner: 'from-navy-deep via-sky-900 to-cyan-900',
      glow: 'bg-sky/30',
      badge: 'text-sky-soft bg-sky/20 border-sky/40',
      chip: 'text-navy bg-sky-bg border-sky-soft',
      iconBg: 'bg-sky/20 border-sky/40 text-sky-soft',
      hoverBorder: 'hover:border-sky',
    },
  },
]

const defaultWebWorks = [
  {
    id: 'w1',
    icon: 'globe',
    title: 'Black Diamond Car Company',
    tagline: 'Web + Android dealership platform with car listings, bookings, and a customer portal.',
    link: 'https://blackdiamondcar.com',
    linkLabel: 'Live Demo',
    stat: 'Flutter + React',
    statTxt: 'Web & App',
  },
  {
    id: 'w2',
    icon: 'trending',
    title: 'Fleet Management System',
    tagline: 'Route tracking and driver monitoring for simple, optimized logistics.',
    link: '',
    linkLabel: '',
    stat: 'React + Django',
    statTxt: 'Full-Stack',
  },
  {
    id: 'w3',
    icon: 'bot',
    title: 'Pneumonia Detection AI',
    tagline: 'AI that analyzes chest X-rays to help with early diagnosis.',
    link: '',
    linkLabel: '',
    stat: 'TensorFlow',
    statTxt: 'AI',
  },
  {
    id: 'w4',
    icon: 'bot',
    title: 'Sign Language Detection AI',
    tagline: 'Real-time sign language recognition to bridge communication gaps.',
    link: 'https://github.com/yabuti/sign_language',
    linkLabel: 'Source Code',
    stat: 'MediaPipe',
    statTxt: 'AI',
  },
]

const defaultSocialWorks = [
  {
    id: 's1',
    icon: 'instagram',
    title: 'Blue Ocean Creatives',
    tagline: 'TikTok management — content, posting, and page growth.',
    handle: '@blue_ocean_creatives',
    link: 'https://www.tiktok.com/@blue_ocean_creatives',
  },
  {
    id: 's2',
    icon: 'instagram',
    title: 'Lavish Med Spa Dire Dawa',
    tagline: 'TikTok management — growing brand reach and engagement.',
    handle: '@lavish_medspa_diredawa',
    link: 'https://www.tiktok.com/@lavish_medspa_diredawa',
  },
  {
    id: 's3',
    icon: 'instagram',
    title: 'Lavish Med Spa Adama',
    tagline: 'TikTok management — growing brand reach and engagement.',
    handle: '@lavish_medspa_adama',
    link: 'https://www.tiktok.com/@lavish_medspa_adama',
  },
  {
    id: 's4',
    icon: 'instagram',
    title: 'Lavish Med Spa Addis Ababa',
    tagline: 'TikTok management — growing brand reach and engagement.',
    handle: '@lavish_medspa_addisababa',
    link: 'https://www.tiktok.com/@lavish_medspa_addisababa',
  },
  {
    id: 's5',
    icon: 'instagram',
    title: 'Blue Ocean Creatives ET',
    tagline: 'TikTok management — community building done right.',
    handle: '@blue_ocean_creatives_et',
    link: 'https://www.tiktok.com/@blue_ocean_creatives_et',
  },
]

function defaults() {
  return { webWorks: JSON.parse(JSON.stringify(defaultWebWorks)), socialWorks: JSON.parse(JSON.stringify(defaultSocialWorks)) }
}

export function loadWorks() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (raw) {
      const data = JSON.parse(raw)
      return {
        webWorks: Array.isArray(data.webWorks) ? data.webWorks : defaults().webWorks,
        socialWorks: Array.isArray(data.socialWorks) ? data.socialWorks : defaults().socialWorks,
      }
    }
  } catch {
    /* fall through to defaults */
  }
  return defaults()
}

export function saveWorks(works) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(works))
}

export function addWork(kind, item) {
  const works = loadWorks()
  const id = (crypto?.randomUUID?.() || Date.now() + Math.random()).toString()
  works[kind] = [{ id, ...item }, ...works[kind]]
  saveWorks(works)
  return works
}

export function removeWork(kind, id) {
  const works = loadWorks()
  works[kind] = works[kind].filter((w) => w.id !== id)
  saveWorks(works)
  return works
}