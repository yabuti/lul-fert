const STORAGE_KEY = 'lul_works_v1'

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