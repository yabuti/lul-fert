import { useRef, useState, useEffect } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import {
  Menu,
  X,
  ArrowRight,
  ArrowUpRight,
  Instagram,
  Twitter,
  Linkedin,
  Youtube,
  Globe,
  MessageSquare,
  TrendingUp,
  Users,
  Eye,
  MousePointerClick,
  Palette,
  Send,
  CheckCircle2,
  Target,
  Rocket,
  Megaphone,
  PenTool,
  Share2,
  Bot,
  Smartphone,
  Code2,
  Box,
  Phone,
  Mail,
  Shield,
  Leaf,
  Boxes,
  Landmark,
  Layers,
  Server,
  Sparkles,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react'
import Admin from './Admin'
import { loadWorks, featuredWebWorks } from './worksStore'

const workIcons = { globe: Globe, trending: TrendingUp, bot: Bot, instagram: Instagram }
const featuredIcons = { leaf: Leaf, boxes: Boxes, landmark: Landmark }

const webThemePalette = [
  {
    banner: 'from-sky-900 via-blue-900 to-navy-deep',
    glow: 'bg-sky/30',
    badge: 'text-sky-soft bg-sky/20 border-sky/40',
    chip: 'text-navy bg-sky-bg border-sky-soft',
    iconBg: 'bg-sky/20 border-sky/40 text-sky-soft',
    hoverBorder: 'hover:border-sky',
  },
  {
    banner: 'from-slate-900 via-cyan-950 to-navy-deep',
    glow: 'bg-teal-400/25',
    badge: 'text-teal-200 bg-teal-500/20 border-teal-400/30',
    chip: 'text-teal-900 bg-teal-50 border-teal-200/80',
    iconBg: 'bg-teal-400/20 border-teal-300/30 text-teal-200',
    hoverBorder: 'hover:border-teal-400',
  },
  {
    banner: 'from-indigo-950 via-slate-900 to-navy-deep',
    glow: 'bg-indigo-400/25',
    badge: 'text-indigo-200 bg-indigo-500/20 border-indigo-400/30',
    chip: 'text-indigo-900 bg-indigo-50 border-indigo-200/80',
    iconBg: 'bg-indigo-400/20 border-indigo-300/30 text-indigo-200',
    hoverBorder: 'hover:border-indigo-400',
  },
  {
    banner: 'from-navy-deep via-sky-950 to-violet-950',
    glow: 'bg-violet-400/25',
    badge: 'text-violet-200 bg-violet-500/20 border-violet-400/30',
    chip: 'text-violet-900 bg-violet-50 border-violet-200/80',
    iconBg: 'bg-violet-400/20 border-violet-300/30 text-violet-200',
    hoverBorder: 'hover:border-violet-400',
  },
]

const socialThemePalette = [
  {
    banner: 'from-navy-deep via-sky-900 to-cyan-800',
    glow: 'bg-sky/30',
    badge: 'text-sky-soft bg-sky/20 border-sky/40',
    chip: 'text-navy bg-sky-bg border-sky-soft',
    iconBg: 'bg-sky/20 border-sky/40 text-sky-soft',
    hoverBorder: 'hover:border-sky',
  },
  {
    banner: 'from-rose-950 via-slate-900 to-navy-deep',
    glow: 'bg-rose-400/25',
    badge: 'text-rose-200 bg-rose-500/20 border-rose-400/30',
    chip: 'text-rose-900 bg-rose-50 border-rose-200/80',
    iconBg: 'bg-rose-400/20 border-rose-300/30 text-rose-200',
    hoverBorder: 'hover:border-rose-400',
  },
  {
    banner: 'from-fuchsia-950 via-purple-950 to-navy-deep',
    glow: 'bg-fuchsia-400/25',
    badge: 'text-fuchsia-200 bg-fuchsia-500/20 border-fuchsia-400/30',
    chip: 'text-fuchsia-900 bg-fuchsia-50 border-fuchsia-200/80',
    iconBg: 'bg-fuchsia-400/20 border-fuchsia-300/30 text-fuchsia-200',
    hoverBorder: 'hover:border-fuchsia-400',
  },
]

function parseWebMeta(w, idx) {
  const num = String(featuredWebWorks.length + idx + 1).padStart(2, '0')
  const theme = webThemePalette[idx % webThemePalette.length]
  const stackParts = (w.stat || '').split('+').map((s) => s.trim()).filter(Boolean)
  const category = w.statTxt || 'Web Project'
  const stack =
    stackParts.length > 0
      ? stackParts.map((name, i) => ({
          name,
          role: stackParts.length > 1 ? (i === 0 ? 'Tech' : 'Stack') : category,
        }))
      : [{ name: 'Custom', role: category }]

  let highlights = ['Custom Build', 'Responsive UI']
  if (w.id === 'w1') highlights = ['Car Listings', 'Booking System', 'Customer Portal']
  else if (w.id === 'w2') highlights = ['Route Tracking', 'Driver Monitoring', 'Logistics']
  else if (w.id === 'w3') highlights = ['X-Ray Analysis', 'Early Diagnosis', 'Deep Learning']
  else if (w.id === 'w4') highlights = ['Real-Time Detection', 'Gesture AI', 'Accessibility']

  return {
    id: w.id,
    num,
    category,
    icon: w.icon || 'globe',
    title: w.title,
    description: w.tagline,
    highlights,
    stack,
    link: w.link,
    linkLabel: w.linkLabel || 'View Project',
    theme,
    isFeatured: false,
  }
}

function parseSocialMeta(w, idx) {
  const num = String(idx + 1).padStart(2, '0')
  const isLavish = /lavish/i.test(w.title)
  const theme = isLavish
    ? socialThemePalette[idx % 2 === 0 ? 1 : 2]
    : socialThemePalette[0]
  const category = /tiktok/i.test(w.tagline) ? 'TikTok Growth' : 'Social Media'
  const highlights = isLavish
    ? ['Brand Reach', 'Content Creation', 'Engagement']
    : ['Content Strategy', 'Page Growth', 'Community']

  return {
    id: w.id,
    num,
    category,
    icon: w.icon || 'instagram',
    title: w.title,
    description: w.tagline,
    highlights,
    handle: w.handle,
    link: w.link,
    theme,
  }
}

const Logo = ({ h = 42, className = '' }) => (
  <img
    src="/lul-logo.png"
    alt="Lul Fert"
    style={h ? { height: h } : undefined}
    className={`w-auto max-w-full object-contain ${className}`}
  />
)

const navLinks = [
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Our Works', href: '#works' },
  { label: 'Contact', href: '#contact' },
]

// ---------- NAVBAR ----------
function Navbar() {
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth >= 768) setOpen(false)
    }
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setOpen(false)
    }
    window.addEventListener('resize', onResize)
    window.addEventListener('keydown', onKeyDown)
    return () => {
      window.removeEventListener('resize', onResize)
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [])

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/85 backdrop-blur-md border-b border-sky-soft pt-[env(safe-area-inset-top)]">
      <div className="max-w-6xl 2xl:max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between py-2.5 sm:py-3">
        <a href="#" className="flex items-center shrink-0">
          <Logo h={null} className="h-9 sm:h-[42px]" />
        </a>
        <ul className="hidden md:flex items-center gap-6 lg:gap-8">
          {navLinks.map((l) => (
            <li key={l.label}>
              <a href={l.href} className="text-sm font-medium text-slate-700 hover:text-sky-dark transition-colors whitespace-nowrap">
                {l.label}
              </a>
            </li>
          ))}
        </ul>
        <a
          href="#contact"
          className="hidden md:inline-flex items-center gap-2 bg-sky text-white text-sm font-semibold px-5 py-2.5 rounded-full hover:bg-sky-dark transition-colors shrink-0 whitespace-nowrap"
        >
          Get Started
          <ArrowRight size={14} />
        </a>
        <button
          onClick={() => setOpen(!open)}
          className="md:hidden text-slate-800 p-2 -mr-2 min-w-[44px] min-h-[44px] flex items-center justify-center rounded-lg hover:bg-sky-bg transition-colors"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>
      {open && (
        <div className="md:hidden bg-white border-t border-sky-soft px-4 sm:px-6 py-4 flex flex-col gap-1 max-h-[calc(100svh-4rem)] overflow-y-auto shadow-lg">
          {navLinks.map((l) => (
            <a
              key={l.label}
              href={l.href}
              onClick={() => setOpen(false)}
              className="text-base font-medium text-slate-700 hover:text-sky-dark hover:bg-sky-bg px-3 py-2.5 rounded-xl transition-colors"
            >
              {l.label}
            </a>
          ))}
          <a
            href="#contact"
            onClick={() => setOpen(false)}
            className="mt-2 bg-sky text-white text-sm font-semibold text-center px-5 py-3.5 rounded-full hover:bg-sky-dark transition-colors"
          >
            Get Started
          </a>
        </div>
      )}
    </nav>
  )
}

// ---------- HERO (with parallax 3D device image) ----------
function Hero() {
  const ref = useRef(null)
  // Scroll-linked parallax: gentle drift & rotation on desktop without overlapping text
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const x = useTransform(scrollYProgress, [0, 1], [16, -40])
  const rotate = useTransform(scrollYProgress, [0, 1], [0, -5])
  const y = useTransform(scrollYProgress, [0, 1], [0, 36])

  return (
    <section ref={ref} className="pt-24 pb-12 sm:pt-28 sm:pb-16 lg:pt-32 lg:pb-24 bg-gradient-to-b from-sky-bg to-white overflow-x-clip">
      <div className="max-w-6xl 2xl:max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row items-center gap-10 sm:gap-12 lg:gap-14">
        <div className="flex-1 text-center lg:text-left min-w-0">
          <span className="inline-block bg-sky/10 text-sky-dark text-xs font-semibold px-3.5 sm:px-4 py-1.5 rounded-full border border-sky/30 mb-5 sm:mb-6">
            Social Media &amp; Website Experts
          </span>
          <h1 className="text-[2rem] min-[400px]:text-4xl sm:text-5xl lg:text-6xl font-black text-navy leading-[1.12] mb-5 sm:mb-6">
            Grow Your Brand with{' '}
            <span className="text-sky-dark">Social Media</span> &amp;{' '}
            <span className="text-sky-dark">Websites</span>
          </h1>
          <p className="text-base sm:text-lg text-slate-600 max-w-lg mx-auto lg:mx-0 mb-7 sm:mb-8">
            We manage your social channels and build websites that turn visitors into customers.
          </p>
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center lg:justify-start gap-3 sm:gap-4 max-w-sm sm:max-w-none mx-auto lg:mx-0">
            <a
              href="#contact"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-sky text-white font-semibold px-7 py-3.5 rounded-full hover:bg-sky-dark transition-colors shadow-lg shadow-sky/30 whitespace-nowrap"
            >
              Book a Free Call <ArrowRight size={16} />
            </a>
            <a
              href="#services"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-white text-navy border border-slate-300 font-semibold px-7 py-3.5 rounded-full hover:border-sky hover:text-sky-dark transition-colors whitespace-nowrap"
            >
              Explore Services
            </a>
          </div>
        </div>

        {/* Parallax device image — fills the right side on desktop */}
        <div className="flex-1 w-full relative max-w-xs min-[420px]:max-w-sm sm:max-w-md lg:max-w-none mx-auto">
          <motion.div style={{ x, rotate, y }} className="hidden lg:block relative">
            <img
              src="/hero-devices.png"
              alt="Social media and website on devices"
              onError={(e) => (e.currentTarget.style.display = 'none')}
              className="w-full h-auto select-none"
            />
            <motion.div className="absolute -top-2 right-0 bg-white rounded-2xl shadow-lg border border-sky-soft px-4 py-3">
              <div className="flex items-center gap-2">
                <Users className="text-sky-dark shrink-0" size={16} />
                <div>
                  <div className="text-sm font-black text-navy">+120K</div>
                  <div className="text-[10px] text-slate-500">Followers</div>
                </div>
              </div>
            </motion.div>
          </motion.div>
          <div className="lg:hidden relative">
            <img
              src="/hero-devices.png"
              alt="Social media and website on devices"
              onError={(e) => (e.currentTarget.style.display = 'none')}
              className="w-full h-auto select-none"
            />
            <div className="absolute top-2 right-2 sm:top-3 sm:right-3 bg-white/95 backdrop-blur-sm rounded-xl sm:rounded-2xl shadow-lg border border-sky-soft px-3 py-2 sm:px-4 sm:py-2.5">
              <div className="flex items-center gap-2">
                <Users className="text-sky-dark shrink-0" size={15} />
                <div>
                  <div className="text-xs sm:text-sm font-black text-navy leading-tight">+120K</div>
                  <div className="text-[10px] text-slate-500 leading-tight">Followers</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

// ---------- ABOUT ----------
function About() {
  const imgRef = useRef(null)
  const { scrollYProgress } = useScroll({ target: imgRef, offset: ['start end', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], [10, -14])

  const founders = [
    {
      icon: Code2,
      initials: 'YG',
      badge: 'Engineering',
      name: 'Yeabsera Getachew',
      role: 'Web & App Development',
      desc: 'Full-stack developer behind our website work — building web, Android and AI-powered platforms, from dealership sites to fleet and management systems.',
      skills: ['React', 'Laravel', 'Python', 'Flutter', 'AI'],
      link: 'https://yeabsera.netlify.app',
      banner: 'from-navy-deep via-sky-900 to-blue-900',
      glow: 'bg-sky/30',
      badgeCls: 'text-sky-soft bg-sky/20 border-sky/40',
      chipCls: 'text-navy bg-sky-bg border-sky-soft',
      iconCls: 'bg-sky/20 border-sky/40 text-sky-soft',
      hoverBorder: 'hover:border-sky',
    },
    {
      icon: Instagram,
      initials: 'YT',
      badge: 'Marketing',
      name: 'Yeabsira Terefe',
      role: 'Social Media Manager & Digital Marketer',
      desc: 'Certified social media manager and digital marketer leading our social work — strategy, content, reels and Meta ads that grow engaged communities.',
      skills: ['Khilx Academy Certified', 'Meta Ads', 'Content Strategy', 'Reels'],
      link: 'https://yeabsiraterefe.netlify.app',
      banner: 'from-navy-deep via-slate-900 to-teal-900',
      glow: 'bg-teal-400/25',
      badgeCls: 'text-teal-200 bg-teal-500/20 border-teal-400/30',
      chipCls: 'text-teal-900 bg-teal-50 border-teal-200/80',
      iconCls: 'bg-teal-400/20 border-teal-300/30 text-teal-200',
      hoverBorder: 'hover:border-teal-400',
    },
  ]

  const pillars = [
    { icon: Users, label: 'Direct Team Access' },
    { icon: Layers, label: 'End-to-End Delivery' },
    { icon: Rocket, label: 'Built for Growth' },
  ]

  const stats = [
    { icon: Target, v: '2', t: 'Specialists, One Team' },
    { icon: Rocket, v: '7+', t: 'Web & AI Projects' },
    { icon: Users, v: '5+', t: 'Social Brands Managed' },
    { icon: TrendingUp, v: '8+', t: 'Services Offered' },
  ]

  return (
    <section id="about" className="py-14 sm:py-20 lg:py-24 px-4 sm:px-6 lg:px-8 overflow-x-clip bg-white">
      <div className="max-w-6xl 2xl:max-w-7xl mx-auto">
        {/* Top intro — balanced 2-column split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Copy column */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-6 text-center lg:text-left"
          >
            <span className="inline-flex items-center gap-1.5 bg-sky-bg text-sky-dark text-xs font-bold uppercase tracking-widest px-3.5 py-1.5 rounded-full border border-sky-soft">
              <Sparkles size={13} className="shrink-0" /> About Lul Fert
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-[2.6rem] font-black text-navy leading-[1.15] mt-4 mb-5">
              One Team, <span className="text-sky-dark">Two Superpowers</span>
            </h2>
            <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-xl mx-auto lg:mx-0">
              Lul Fert is a digital growth partner built on a developer and a social media manager working as one team.
              Your website is built by someone who codes it from scratch, and your social media is run by a
              certified social media manager and digital marketer — so everything lives under one roof.
            </p>
            <p className="text-sm sm:text-base text-slate-500 leading-relaxed max-w-xl mx-auto lg:mx-0 mt-3.5">
              From AI-powered platforms and full-stack management systems to TikTok and Meta campaigns, we handle the
              whole journey: build the technology, then grow the audience.
            </p>

            {/* Trust / value pills */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2.5 mt-6">
              {pillars.map((p) => (
                <span
                  key={p.label}
                  className="inline-flex items-center gap-2 bg-sky-bg border border-sky-soft text-navy text-xs font-bold px-3.5 py-2 rounded-full"
                >
                  <p.icon size={14} className="text-sky-dark shrink-0" />
                  {p.label}
                </span>
              ))}
            </div>
          </motion.div>

          {/* Visual frame column */}
          <div ref={imgRef} className="lg:col-span-6 w-full max-w-xl mx-auto lg:max-w-none">
            <div className="relative bg-gradient-to-br from-sky-bg via-white to-sky-soft/70 border border-sky-soft rounded-3xl p-5 sm:p-8 shadow-sm overflow-hidden">
              {/* Soft background glows */}
              <div className="absolute -top-16 -right-16 w-48 h-48 rounded-full bg-sky/20 blur-3xl pointer-events-none" />
              <div className="absolute -bottom-16 -left-16 w-44 h-44 rounded-full bg-sky-dark/10 blur-3xl pointer-events-none" />

              <motion.img
                style={{ y }}
                src="/laptop-transparent.png"
                alt="Our workstation"
                onError={(e) => (e.currentTarget.style.display = 'none')}
                className="relative w-full h-auto select-none drop-shadow-xl"
              />

              {/* Top-right floating badge */}
              <div className="absolute top-3 right-3 sm:top-5 sm:right-5 bg-white/95 backdrop-blur-sm rounded-2xl shadow-lg border border-sky-soft px-3 py-2 sm:px-4 sm:py-2.5">
                <div className="flex items-center gap-2">
                  <div className="w-7 h-7 rounded-lg bg-sky-bg flex items-center justify-center shrink-0">
                    <Globe className="text-sky-dark" size={15} />
                  </div>
                  <div>
                    <div className="text-xs sm:text-sm font-black text-navy leading-tight">Web + Social</div>
                    <div className="text-[10px] text-slate-500 leading-tight">Under one roof</div>
                  </div>
                </div>
              </div>

              {/* Bottom-left floating badge */}
              <div className="hidden sm:flex absolute bottom-4 left-4 sm:bottom-5 sm:left-5 bg-navy-deep/95 backdrop-blur-sm text-white rounded-2xl shadow-lg border border-white/10 px-4 py-2.5 items-center gap-2.5">
                <CheckCircle2 className="text-sky shrink-0" size={16} />
                <div className="text-xs font-semibold tracking-wide">React &middot; Laravel &middot; Meta Ads</div>
              </div>
            </div>
          </div>
        </div>

        {/* Founders section */}
        <div className="mt-14 sm:mt-16">
          <div className="flex items-center gap-3 mb-6 min-w-0">
            <Users className="text-sky-dark shrink-0" size={20} />
            <h3 className="text-sm sm:text-base md:text-lg font-black text-navy uppercase tracking-wider shrink-0">
              Meet the Founders
            </h3>
            <div className="flex-1 min-w-[16px] h-px bg-sky-soft" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
            {founders.map((f, idx) => (
              <motion.article
                key={f.name}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                className={`group bg-white border border-sky-soft ${f.hoverBorder} rounded-2xl sm:rounded-3xl overflow-hidden shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col`}
              >
                {/* Dark gradient header matching Works cards */}
                <div className={`relative bg-gradient-to-br ${f.banner} p-5 sm:p-6 overflow-hidden`}>
                  <div className={`absolute -top-10 -right-10 w-36 h-36 rounded-full blur-2xl ${f.glow} pointer-events-none`} />
                  <div className="absolute -bottom-5 -right-1 text-7xl sm:text-8xl font-black text-white/[0.06] leading-none select-none pointer-events-none">
                    {f.initials}
                  </div>
                  <div className="relative flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3.5 min-w-0">
                      <div className={`w-12 h-12 sm:w-14 sm:h-14 shrink-0 rounded-2xl border backdrop-blur-sm flex items-center justify-center shadow-lg ${f.iconCls}`}>
                        <f.icon size={24} />
                      </div>
                      <div className="min-w-0">
                        <h4 className="text-lg sm:text-xl font-black text-white leading-tight break-words">{f.name}</h4>
                        <p className="text-xs sm:text-sm font-medium text-sky-soft/90 mt-0.5">{f.role}</p>
                      </div>
                    </div>
                    <span className={`hidden sm:inline-flex items-center text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full border backdrop-blur-sm shrink-0 ${f.badgeCls}`}>
                      {f.badge}
                    </span>
                  </div>
                </div>

                {/* Body */}
                <div className="p-5 sm:p-6 flex flex-col flex-1">
                  <p className="text-sm text-slate-600 leading-relaxed mb-5">{f.desc}</p>

                  {/* Skills chips */}
                  <div className="flex flex-wrap gap-1.5 mb-6">
                    {f.skills.map((skill) => (
                      <span
                        key={skill}
                        className={`text-[11px] font-semibold px-2.5 py-1 rounded-lg border ${f.chipCls}`}
                      >
                        {skill}
                      </span>
                    ))}
                  </div>

                  <div className="mt-auto pt-4 border-t border-slate-100">
                    <a
                      href={f.link}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 text-sm font-bold text-sky-dark hover:text-navy group-hover:gap-2.5 transition-all py-0.5"
                    >
                      View portfolio <ArrowUpRight size={15} className="shrink-0" />
                    </a>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>

        {/* Stats strip — sleek dark navy accent bar */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45 }}
          className="relative mt-10 sm:mt-12 bg-navy-deep rounded-2xl sm:rounded-3xl p-6 sm:p-8 overflow-hidden shadow-xl"
        >
          <div className="absolute -top-20 -right-20 w-56 h-56 rounded-full bg-sky/15 blur-3xl pointer-events-none" />
          <div className="absolute -bottom-20 -left-20 w-56 h-56 rounded-full bg-sky-dark/15 blur-3xl pointer-events-none" />
          <div className="relative grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-0 lg:divide-x lg:divide-white/10">
            {stats.map((s) => (
              <div key={s.t} className="text-center px-2 sm:px-4">
                <div className="w-10 h-10 rounded-xl bg-sky/15 border border-sky/25 text-sky flex items-center justify-center mx-auto mb-3">
                  <s.icon size={19} />
                </div>
                <div className="text-2xl sm:text-3xl font-black text-white tracking-tight">{s.v}</div>
                <div className="text-xs sm:text-sm text-slate-300 mt-1">{s.t}</div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}

// ---------- SERVICES (Social Media + Website) ----------
function Services() {
  const pillars = [
    {
      icon: Megaphone,
      title: 'Social Media Work',
      tag: 'Grow your audience',
      desc: 'Strategy-led social media managed by a certified social media manager and digital marketer — content, reels, ads and community that turn followers into customers.',
      gradient: 'from-sky to-sky-dark',
      items: [
        { icon: Share2, t: 'Social Media Management', d: 'Full-page management — planning, scheduling, posting, and engagement.' },
        { icon: TrendingUp, t: 'Digital Marketing Strategy', d: 'Data-driven plans tailored to your brand and goals.' },
        { icon: Eye, t: 'Facebook & Instagram Ads', d: 'Targeted Meta ad campaigns built to convert.' },
        { icon: PenTool, t: 'Script Writer & Host', d: 'Reels, scripts and hosting that make your brand watchable.' },
        { icon: Users, t: 'Community Building', d: 'Engagement and community growth across platforms.' },
      ],
    },
    {
      icon: Code2,
      title: 'Website Work',
      tag: 'Convert visitors',
      desc: 'Websites and apps built from scratch by a full-stack developer — fast, secure, and designed to win business.',
      gradient: 'from-sky-dark to-navy-deep',
      items: [
        { icon: Globe, t: 'Full-Stack Web Development', d: 'Custom websites with clean code and modern stacks.' },
        { icon: Smartphone, t: 'Android & Mobile Apps', d: 'Native-quality apps built with Flutter and Android.' },
        { icon: Bot, t: 'AI-Powered Solutions', d: 'Machine learning features, from detection AI to smart tools.' },
        { icon: Box, t: '3D & Interactive Builds', d: '3D modeling and interactive experiences with Blender.' },
        { icon: MousePointerClick, t: 'Speed, SEO & Support', d: 'Fast load times, search visibility, and long-term care.' },
      ],
    },
  ]
  const steps = [
    { n: '01', t: 'Discover', d: 'Free call to learn your brand, goals, and audience.' },
    { n: '02', t: 'Build & Create', d: 'We build the website and craft the content strategy.' },
    { n: '03', t: 'Launch', d: 'Your site goes live and your social pages come to life.' },
    { n: '04', t: 'Grow', d: 'Continuous posts, ads, and improvements keep you growing.' },
  ]
  return (
    <section id="services" className="py-14 sm:py-20 px-4 sm:px-6 lg:px-8 bg-sky-bg">
      <div className="max-w-6xl 2xl:max-w-7xl mx-auto">
        <div className="text-center mb-10 sm:mb-14">
          <span className="text-xs font-bold text-sky-dark uppercase tracking-widest">Our Services</span>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-black text-navy mt-3">What We Do</h2>
          <p className="text-sm sm:text-base text-slate-600 max-w-2xl mx-auto mt-3">
            Two specialties, one team. Choose the service you need — or take both and grow everywhere.
          </p>
        </div>

        {/* Pillars */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 sm:gap-6">
          {pillars.map((p) => (
            <div key={p.title} className="bg-white border border-sky-soft rounded-2xl sm:rounded-3xl p-5 sm:p-8 flex flex-col">
              <div className="flex items-center gap-3.5 sm:gap-4 mb-4 sm:mb-5">
                <div className={`w-11 h-11 sm:w-12 sm:h-12 shrink-0 rounded-2xl bg-gradient-to-br ${p.gradient} text-white flex items-center justify-center shadow-sm`}>
                  <p.icon size={22} />
                </div>
                <div className="min-w-0">
                  <h3 className="text-lg sm:text-xl font-black text-navy">{p.title}</h3>
                  <span className="text-xs font-semibold text-sky-dark uppercase tracking-wider">{p.tag}</span>
                </div>
              </div>
              <p className="text-sm text-slate-600 mb-5 sm:mb-6">{p.desc}</p>
              <div className="space-y-3.5 sm:space-y-4 mt-auto">
                {p.items.map((item) => (
                  <div key={item.t} className="flex items-start gap-3">
                    <item.icon className="text-sky-dark shrink-0 mt-0.5" size={16} />
                    <div className="min-w-0">
                      <h4 className="text-sm font-bold text-navy">{item.t}</h4>
                      <p className="text-xs text-slate-500 mt-0.5">{item.d}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Process */}
        <div className="mt-10 sm:mt-14 grid grid-cols-1 min-[480px]:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
          {steps.map((s) => (
            <div key={s.n} className="bg-white border border-sky-soft rounded-2xl p-5 sm:p-6">
              <div className="text-2xl sm:text-3xl font-black text-sky-soft">{s.n}</div>
              <div className="font-bold text-navy mt-2">{s.t}</div>
              <div className="text-sm text-slate-500 mt-1">{s.d}</div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="mt-10 sm:mt-12 bg-gradient-to-r from-sky to-sky-dark rounded-2xl sm:rounded-3xl p-6 sm:p-8 md:p-10 text-center">
          <h3 className="text-xl sm:text-2xl md:text-3xl font-black text-white mb-3">Not sure what you need?</h3>
          <p className="text-sm sm:text-base text-sky-soft max-w-xl mx-auto mb-6">
            Book a free call — we'll look at your brand and put together a plan that fits your goals and budget.
          </p>
          <a
            href="#contact"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-white text-navy text-sm sm:text-base font-bold px-6 sm:px-7 py-3.5 rounded-full hover:bg-navy hover:text-white transition-colors"
          >
            Book a Free Consultation <ArrowRight size={18} className="shrink-0" />
          </a>
        </div>
      </div>
    </section>
  )
}

// ---------- HORIZONTAL SHOWCASE CAROUSEL ----------
function HorizontalShowcase({ id, icon: HeaderIcon, title, subtitle, itemCount, children }) {
  const scrollRef = useRef(null)
  const [canPrev, setCanPrev] = useState(false)
  const [canNext, setCanNext] = useState(true)
  const [progress, setProgress] = useState(0)

  const syncScrollState = () => {
    const el = scrollRef.current
    if (!el) return
    const maxScroll = el.scrollWidth - el.clientWidth
    setCanPrev(el.scrollLeft > 4)
    setCanNext(maxScroll > 4 && el.scrollLeft < maxScroll - 4)
    setProgress(maxScroll > 0 ? Math.min(1, Math.max(0, el.scrollLeft / maxScroll)) : 1)
  }

  useEffect(() => {
    syncScrollState()
    const el = scrollRef.current
    window.addEventListener('resize', syncScrollState)
    el?.addEventListener('scroll', syncScrollState, { passive: true })
    const timer = setTimeout(syncScrollState, 150)
    return () => {
      window.removeEventListener('resize', syncScrollState)
      el?.removeEventListener('scroll', syncScrollState)
      clearTimeout(timer)
    }
  }, [itemCount])

  const slide = (direction) => {
    const el = scrollRef.current
    if (!el) return
    const firstCard = el.firstElementChild
    const gap = window.innerWidth >= 640 ? 20 : 16
    const cardStep = firstCard ? firstCard.getBoundingClientRect().width + gap : el.clientWidth * 0.85
    el.scrollBy({ left: direction * cardStep, behavior: 'smooth' })
  }

  return (
    <div id={id} className="mb-12 sm:mb-14 last:mb-0">
      {/* Row header */}
      <div className="flex items-center gap-2.5 sm:gap-3 mb-2 min-w-0">
        <HeaderIcon className="text-sky-dark shrink-0" size={20} />
        <h3 className="text-sm sm:text-base md:text-lg font-black text-navy uppercase tracking-wider truncate">
          {title}
        </h3>
        <div className="flex-1 min-w-[16px] h-px bg-sky-soft" />
      </div>

      {/* Subtitle hint */}
      {subtitle && (
        <div className="flex flex-wrap items-center justify-between gap-2 mb-5">
          {subtitle}
          <span className="text-[11px] font-semibold text-slate-400">
            {itemCount} projects &middot; swipe or use arrows
          </span>
        </div>
      )}

      {/* Horizontal scroll track with Left & Right arrows */}
      <div className="relative">
        <button
          type="button"
          onClick={() => slide(-1)}
          disabled={!canPrev}
          aria-label={`Previous ${title}`}
          className={`absolute left-1.5 sm:-left-5 top-1/2 -translate-y-1/2 z-10 w-9 h-9 sm:w-11 sm:h-11 rounded-full border border-sky-soft bg-white/95 backdrop-blur-sm text-navy flex items-center justify-center shadow-lg hover:border-sky hover:text-sky-dark hover:bg-sky-bg hover:scale-105 active:scale-95 transition-all cursor-pointer ${
            canPrev ? 'opacity-100' : 'opacity-0 pointer-events-none'
          }`}
        >
          <ChevronLeft size={20} />
        </button>

        <div
          ref={scrollRef}
          className="flex items-stretch gap-4 sm:gap-5 overflow-x-auto snap-x snap-mandatory scroll-smooth no-scrollbar pb-4 pt-1 -mx-4 px-4 sm:-mx-6 sm:px-6 lg:mx-0 lg:px-0"
        >
          {children}
        </div>

        <button
          type="button"
          onClick={() => slide(1)}
          disabled={!canNext}
          aria-label={`Next ${title}`}
          className={`absolute right-1.5 sm:-right-5 top-1/2 -translate-y-1/2 z-10 w-9 h-9 sm:w-11 sm:h-11 rounded-full border border-sky bg-sky/95 backdrop-blur-sm text-white flex items-center justify-center shadow-lg shadow-sky/30 hover:bg-sky-dark hover:border-sky-dark hover:scale-105 active:scale-95 transition-all cursor-pointer ${
            canNext ? 'opacity-100' : 'opacity-0 pointer-events-none'
          }`}
        >
          <ChevronRight size={20} />
        </button>
      </div>

      {/* Minimal scroll progress track */}
      <div className="mt-2 h-1 w-full bg-sky-soft/70 rounded-full overflow-hidden">
        <div
          className="h-full bg-gradient-to-r from-sky to-sky-dark rounded-full transition-all duration-300"
          style={{ width: `${Math.max(16, progress * 100)}%` }}
        />
      </div>
    </div>
  )
}

// ---------- OUR WORKS (Social + Website) ----------
function Works() {
  const { webWorks, socialWorks } = loadWorks()
  const allWebWorks = [
    ...featuredWebWorks.map((w) => ({ ...w, isFeatured: true })),
    ...webWorks.map((w, idx) => parseWebMeta(w, idx)),
  ]
  const allSocialWorks = socialWorks.map((w, idx) => parseSocialMeta(w, idx))

  return (
    <section id="works" className="py-14 sm:py-20 px-4 sm:px-6 lg:px-8 overflow-x-clip">
      <div className="max-w-6xl 2xl:max-w-7xl mx-auto">
        <div className="text-center mb-10 sm:mb-14">
          <span className="text-xs font-bold text-sky-dark uppercase tracking-widest">Our Works</span>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-black text-navy mt-3">Real Results, Real Brands</h2>
          <p className="text-sm sm:text-base text-slate-600 max-w-2xl mx-auto mt-3">
            A look at the websites, AI platforms, and social brands we've built and manage.
          </p>
        </div>

        {/* Website & AI Work — Single Horizontal Carousel */}
        <HorizontalShowcase
          id="works-web"
          icon={Code2}
          title="Website & AI Work"
          itemCount={allWebWorks.length}
          subtitle={
            <span className="inline-flex items-center gap-1.5 text-xs font-bold text-sky-dark bg-sky-bg border border-sky-soft rounded-full px-3 py-1">
              <Sparkles size={13} className="shrink-0" /> Full-Stack Systems &amp; AI Builds
            </span>
          }
        >
          {allWebWorks.map((w, idx) => {
            const Icon = featuredIcons[w.icon] || workIcons[w.icon] || Globe
            return (
              <motion.article
                key={w.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{ duration: 0.4, delay: Math.min(idx, 3) * 0.06 }}
                className={`group w-[84vw] max-w-[330px] sm:w-[330px] sm:max-w-none lg:w-[355px] shrink-0 snap-start bg-white border border-sky-soft ${w.theme.hoverBorder} rounded-2xl sm:rounded-3xl overflow-hidden shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col min-w-0`}
              >
                {/* Visual Gradient Header */}
                <div className={`relative bg-gradient-to-br ${w.theme.banner} p-5 sm:p-6 overflow-hidden min-h-[176px] flex flex-col`}>
                  <div className={`absolute -top-10 -right-10 w-36 h-36 rounded-full blur-2xl ${w.theme.glow} pointer-events-none`} />
                  <div className="absolute -bottom-5 -right-2 text-7xl sm:text-8xl font-black text-white/[0.06] leading-none select-none pointer-events-none">
                    {w.num}
                  </div>
                  <div className="relative flex items-start justify-between gap-2.5">
                    <div className={`w-11 h-11 sm:w-12 sm:h-12 shrink-0 rounded-2xl border backdrop-blur-sm flex items-center justify-center shadow-lg ${w.theme.iconBg}`}>
                      <Icon size={22} />
                    </div>
                    <span className={`inline-flex items-center text-[10px] sm:text-[11px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full border backdrop-blur-sm ${w.theme.badge}`}>
                      {w.category}
                    </span>
                  </div>
                  <h4 className="relative text-lg font-black text-white leading-snug mt-auto pt-4 break-words">
                    {w.title}
                  </h4>
                </div>

                {/* Body */}
                <div className="p-5 sm:p-6 flex flex-col flex-1 min-w-0">
                  <p className="text-sm text-slate-600 leading-relaxed mb-4">
                    {w.description}
                  </p>

                  {/* Key highlights */}
                  <div className="flex flex-wrap gap-1.5 mb-5">
                    {w.highlights.map((h) => (
                      <span
                        key={h}
                        className={`text-[11px] font-semibold px-2.5 py-1 rounded-lg border ${w.theme.chip}`}
                      >
                        {h}
                      </span>
                    ))}
                  </div>

                  {/* Stack & Action footer */}
                  <div className="mt-auto pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-1.5">
                      {w.stack.map((s) => (
                        <span
                          key={`${s.name}-${s.role}`}
                          className="inline-flex items-center gap-1.5 bg-slate-50 border border-slate-200/80 rounded-full px-2.5 py-1 text-xs font-bold text-navy"
                        >
                          {s.role === 'Frontend' ? (
                            <Code2 size={11} className="text-sky-dark shrink-0" />
                          ) : s.role === 'Backend' ? (
                            <Server size={11} className="text-rose-500 shrink-0" />
                          ) : (
                            <Layers size={11} className="text-sky-dark shrink-0" />
                          )}
                          <span>{s.name}</span>
                          {w.isFeatured && (
                            <span className="text-[10px] font-medium text-slate-400">{s.role}</span>
                          )}
                        </span>
                      ))}
                    </div>
                    {w.link && (
                      <a
                        href={w.link}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 text-xs font-bold text-sky-dark hover:text-navy transition-colors shrink-0 py-1"
                      >
                        {w.linkLabel} <ArrowUpRight size={14} className="shrink-0" />
                      </a>
                    )}
                  </div>
                </div>
              </motion.article>
            )
          })}
        </HorizontalShowcase>

        {/* Social Media Work — Single Horizontal Carousel */}
        <HorizontalShowcase
          id="works-social"
          icon={Megaphone}
          title="Social Media Work"
          itemCount={allSocialWorks.length}
          subtitle={
            <span className="inline-flex items-center gap-1.5 text-xs font-bold text-sky-dark bg-sky-bg border border-sky-soft rounded-full px-3 py-1">
              <Instagram size={13} className="shrink-0" /> Active Brands Managed
            </span>
          }
        >
          {allSocialWorks.map((w, idx) => {
            const Icon = workIcons[w.icon] || Instagram
            return (
              <motion.a
                key={w.id}
                href={w.link}
                target="_blank"
                rel="noreferrer"
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{ duration: 0.4, delay: Math.min(idx, 3) * 0.06 }}
                className={`group w-[84vw] max-w-[330px] sm:w-[320px] sm:max-w-none lg:w-[355px] shrink-0 snap-start bg-white border border-sky-soft ${w.theme.hoverBorder} rounded-2xl sm:rounded-3xl overflow-hidden shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col min-w-0`}
              >
                {/* Visual Gradient Header */}
                <div className={`relative bg-gradient-to-br ${w.theme.banner} p-5 sm:p-6 overflow-hidden min-h-[144px] flex flex-col`}>
                  <div className={`absolute -top-10 -right-10 w-36 h-36 rounded-full blur-2xl ${w.theme.glow} pointer-events-none`} />
                  <div className="absolute -bottom-5 -right-2 text-7xl sm:text-8xl font-black text-white/[0.06] leading-none select-none pointer-events-none">
                    {w.num}
                  </div>
                  <div className="relative flex items-start justify-between gap-2.5">
                    <div className={`w-11 h-11 sm:w-12 sm:h-12 shrink-0 rounded-2xl border backdrop-blur-sm flex items-center justify-center shadow-lg ${w.theme.iconBg}`}>
                      <Icon size={22} />
                    </div>
                    <span className={`inline-flex items-center text-[10px] sm:text-[11px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full border backdrop-blur-sm ${w.theme.badge}`}>
                      {w.category}
                    </span>
                  </div>
                  <h4 className="relative text-lg font-black text-white leading-snug mt-auto pt-4 break-words">
                    {w.title}
                  </h4>
                </div>

                {/* Body */}
                <div className="p-5 sm:p-6 flex flex-col flex-1 min-w-0">
                  <p className="text-sm text-slate-600 leading-relaxed mb-4">
                    {w.description}
                  </p>

                  {/* Key highlights */}
                  <div className="flex flex-wrap gap-1.5 mb-5">
                    {w.highlights.map((h) => (
                      <span
                        key={h}
                        className={`text-[11px] font-semibold px-2.5 py-1 rounded-lg border ${w.theme.chip}`}
                      >
                        {h}
                      </span>
                    ))}
                  </div>

                  {/* Handle & Action footer */}
                  <div className="mt-auto pt-4 border-t border-slate-100 flex items-center justify-between gap-2 min-w-0">
                    <span className="inline-flex items-center gap-1.5 text-xs font-bold text-navy bg-slate-50 border border-slate-200/80 rounded-full px-3 py-1 min-w-0">
                      <Instagram size={12} className="text-sky-dark shrink-0" />
                      <span className="truncate">{w.handle}</span>
                    </span>
                    <span className="inline-flex items-center gap-0.5 text-xs font-bold text-sky-dark group-hover:translate-x-0.5 transition-transform shrink-0">
                      Visit <ArrowUpRight size={14} className="shrink-0" />
                    </span>
                  </div>
                </div>
              </motion.a>
            )
          })}
        </HorizontalShowcase>
      </div>
    </section>
  )
}

// ---------- CONTACT ----------
function Contact() {
  const [form, setForm] = useState({ name: '', email: '', service: '', message: '' })
  const [done, setDone] = useState(false)
  const [error, setError] = useState(false)
  const update = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }))
  const submit = (e) => {
    e.preventDefault()
    const body = new FormData()
    body.append('form-name', 'contact')
    Object.entries(form).forEach(([k, v]) => body.append(k, v))
    fetch('/', { method: 'POST', headers: { Accept: 'application/json' }, body })
      .then((res) => (res.ok ? setDone(true) : setError(true)))
      .catch(() => setError(true))
  }

  if (done) {
    return (
      <section id="contact" className="py-14 sm:py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-md mx-auto bg-white border border-sky-soft rounded-2xl sm:rounded-3xl p-6 sm:p-10 text-center shadow-lg">
          <CheckCircle2 className="text-sky-dark mx-auto mb-4" size={44} />
          <h3 className="text-xl sm:text-2xl font-black text-navy mb-2">Thank You!</h3>
          <p className="text-sm sm:text-base text-slate-500">We'll get back to you within 24 hours at both team emails.</p>
        </div>
      </section>
    )
  }

  if (error) {
    return (
      <section id="contact" className="py-14 sm:py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-md mx-auto bg-white border border-red-200 rounded-2xl sm:rounded-3xl p-6 sm:p-10 text-center shadow-lg">
          <h3 className="text-xl sm:text-2xl font-black text-navy mb-2">Something went wrong.</h3>
          <p className="text-sm sm:text-base text-slate-500 mb-5">Please try again, or email us directly.</p>
          <a href="mailto:yeabsragetachew6789@gmail.com" className="text-sm sm:text-base text-sky-dark font-semibold break-all">yeabsragetachew6789@gmail.com</a>
        </div>
      </section>
    )
  }

  return (
    <section id="contact" className="py-14 sm:py-20 px-4 sm:px-6 lg:px-8 bg-sky-bg">
      <div className="max-w-6xl 2xl:max-w-7xl mx-auto">
        <div className="bg-navy-deep rounded-2xl sm:rounded-[2rem] p-5 sm:p-8 lg:p-12 grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-10 lg:gap-12 items-start lg:items-center">
          <div className="min-w-0">
            <span className="text-xs font-bold text-sky uppercase tracking-widest">Get In Touch</span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-black text-white mt-3 mb-4 sm:mb-5">Let's Work Together</h2>
            <p className="text-sm sm:text-base text-slate-300 mb-6 sm:mb-8 max-w-sm">
              Tell us about your project and we'll get back to you with a free plan.
            </p>
            <div className="space-y-2.5 sm:space-y-3">
              <ContactRow icon={Instagram} text="Social media management" />
              <ContactRow icon={Globe} text="Website design & build" />
              <ContactRow icon={MousePointerClick} text="Both — full digital growth" />
            </div>

            <div className="mt-7 sm:mt-8 space-y-3 border-t border-white/10 pt-6">
              <p className="text-xs font-bold text-sky uppercase tracking-widest">Reach the team</p>
              <div className="rounded-2xl bg-white/5 border border-white/10 p-4 min-w-0">
                <div className="text-sm font-bold text-white">Yeabsera — Web &amp; Apps</div>
                <a
                  href="mailto:yeabsragetachew6789@gmail.com"
                  className="text-xs text-slate-300 hover:text-sky transition-colors flex items-center gap-1.5 mt-1 break-all"
                >
                  <Mail size={12} className="shrink-0" />
                  <span>yeabsragetachew6789@gmail.com</span>
                </a>
                <a
                  href="tel:+251905841982"
                  className="text-xs text-slate-300 hover:text-sky transition-colors flex items-center gap-1.5 mt-1"
                >
                  <Phone size={12} className="shrink-0" />
                  <span>+251 905 841 982</span>
                </a>
              </div>
              <div className="rounded-2xl bg-white/5 border border-white/10 p-4 min-w-0">
                <div className="text-sm font-bold text-white">Yeabsira — Social Media Manager &amp; Digital Marketer</div>
                <a
                  href="mailto:yeabsiraterefe21@gmail.com"
                  className="text-xs text-slate-300 hover:text-sky transition-colors flex items-center gap-1.5 mt-1 break-all"
                >
                  <Mail size={12} className="shrink-0" />
                  <span>yeabsiraterefe21@gmail.com</span>
                </a>
                <div className="text-xs text-slate-300 flex flex-wrap items-center gap-x-1.5 gap-y-0.5 mt-1">
                  <Phone size={12} className="shrink-0" />
                  <a href="tel:0967033544" className="hover:text-sky transition-colors">0967 033 544</a>
                  <span>/</span>
                  <a href="tel:0915840037" className="hover:text-sky transition-colors">0915 840 037</a>
                </div>
                <a
                  href="https://t.me/yeabbt21"
                  target="_blank"
                  rel="noreferrer"
                  className="text-xs text-slate-300 hover:text-sky transition-colors flex items-center gap-1.5 mt-1"
                >
                  <MessageSquare size={12} className="shrink-0" />
                  <span>@yeabbt21 (Telegram)</span>
                </a>
              </div>
            </div>
          </div>

          <form onSubmit={submit} className="bg-white rounded-2xl sm:rounded-3xl p-5 sm:p-8 space-y-4 shadow-xl min-w-0">
            <Field label="Name">
              <input name="name" required value={form.name} onChange={update} placeholder="Your full name"
                className="inp" />
            </Field>
            <Field label="Email">
              <input name="email" type="email" required value={form.email} onChange={update} placeholder="you@company.com"
                className="inp" />
            </Field>
            <Field label="What do you need?">
              <select name="service" value={form.service} onChange={update} className="inp">
                <option value="">Select a service</option>
                <option>Social Media Management</option>
                <option>Website Work</option>
                <option>Both</option>
              </select>
            </Field>
            <Field label="Message">
              <textarea name="message" rows={3} value={form.message} onChange={update} placeholder="Tell us about your project..."
                className="inp" />
            </Field>
            <button type="submit"
              className="w-full flex items-center justify-center gap-2 bg-sky text-white font-bold px-6 py-3.5 sm:py-4 rounded-xl hover:bg-sky-dark transition-colors shadow-lg shadow-sky/30">
              Send Message <Send size={15} />
            </button>
          </form>
        </div>
      </div>
    </section>
  )
}

function ContactRow({ icon: Icon, text }) {
  return (
    <div className="flex w-full sm:w-fit items-center gap-3 bg-white/5 border border-white/10 rounded-2xl px-4 py-3">
      <Icon className="text-sky shrink-0" size={18} />
      <span className="text-sm text-white/80">{text}</span>
    </div>
  )
}

function Field({ label, children }) {
  return (
    <div>
      <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">{label}</label>
      {children}
    </div>
  )
}

// ---------- FOOTER ----------
function Footer() {
  const socials = [
    { icon: Instagram, label: 'Instagram' },
    { icon: Twitter, label: 'Twitter' },
    { icon: Linkedin, label: 'LinkedIn' },
    { icon: Youtube, label: 'YouTube' },
  ]
  return (
    <footer className="bg-navy text-slate-300">
      <div className="max-w-6xl 2xl:max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 sm:gap-10">
        <div>
          <Logo h={36} className="mb-4 rounded" />
          <p className="text-sm text-slate-400 max-w-xs">Social media management &amp; website work for growing brands.</p>
        </div>
        <div>
          <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-3 sm:mb-4">Links</h4>
          <ul className="space-y-2">
            {navLinks.map((l) => (
              <li key={l.label}>
                <a href={l.href} className="inline-block py-0.5 text-sm hover:text-sky transition-colors">{l.label}</a>
              </li>
            ))}
          </ul>
        </div>
        <div className="sm:col-span-2 md:col-span-1">
          <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-3 sm:mb-4">Follow Us</h4>
          <div className="flex flex-wrap gap-3">
            {socials.map((s) => (
              <a key={s.label} className="p-2.5 min-w-[40px] min-h-[40px] flex items-center justify-center bg-white/5 border border-white/10 rounded-lg hover:text-sky transition-colors" aria-label={s.label}>
                <s.icon size={18} />
              </a>
            ))}
          </div>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="max-w-6xl 2xl:max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-5 pb-[max(1.25rem,env(safe-area-inset-bottom))] flex flex-col sm:flex-row items-center justify-between gap-2 text-center sm:text-left">
          <p className="text-xs text-slate-400">&copy; {new Date().getFullYear()} Lul Fert. All rights reserved.</p>
          <a href="#/admin" className="inline-flex items-center gap-1.5 text-xs text-slate-500 hover:text-sky transition-colors py-1">
            <Shield size={12} /> Admin
          </a>
        </div>
      </div>
    </footer>
  )
}

// ---------- APP ----------
export default function App() {
  const [hash, setHash] = useState(window.location.hash)
  useEffect(() => {
    const onHash = () => setHash(window.location.hash)
    window.addEventListener('hashchange', onHash)
    return () => window.removeEventListener('hashchange', onHash)
  }, [])

  if (hash.startsWith('#/admin')) return <Admin />

  return (
    <div className="min-h-screen bg-white overflow-x-clip">
      <Navbar />
      <Hero />
      <About />
      <Services />
      <Works />
      <Contact />
      <Footer />
    </div>
  )
}
