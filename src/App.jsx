import { useRef, useState } from 'react'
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
} from 'lucide-react'

const Logo = ({ h = 42 }) => (
  <img src="/lul-logo.png" alt="Lul Fert" style={{ height: h }} className="w-auto object-contain" />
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
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-sky-soft">
      <div className="max-w-6xl mx-auto px-5 flex items-center justify-between py-3">
        <a href="#" className="flex items-center">
          <Logo />
        </a>
        <ul className="hidden md:flex items-center gap-8">
          {navLinks.map((l) => (
            <li key={l.label}>
              <a href={l.href} className="text-sm font-medium text-slate-700 hover:text-sky-dark transition-colors">
                {l.label}
              </a>
            </li>
          ))}
        </ul>
        <a
          href="#contact"
          className="hidden md:inline-flex items-center gap-2 bg-sky text-white text-sm font-semibold px-5 py-2.5 rounded-full hover:bg-sky-dark transition-colors"
        >
          Get Started
          <ArrowRight size={14} />
        </a>
        <button onClick={() => setOpen(!open)} className="md:hidden text-slate-800 p-1" aria-label="Menu">
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>
      {open && (
        <div className="md:hidden bg-white border-t border-sky-soft px-5 py-4 flex flex-col gap-3">
          {navLinks.map((l) => (
            <a key={l.label} href={l.href} onClick={() => setOpen(false)} className="text-sm font-medium text-slate-700">
              {l.label}
            </a>
          ))}
          <a
            href="#contact"
            onClick={() => setOpen(false)}
            className="bg-sky text-white text-sm font-semibold text-center px-5 py-3 rounded-full"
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
  // Scroll-linked parallax: image drifts right->left and rotates as you scroll
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const x = useTransform(scrollYProgress, [0, 1], [40, -120])
  const rotate = useTransform(scrollYProgress, [0, 1], [0, -10])
  const y = useTransform(scrollYProgress, [0, 1], [0, 60])

  return (
    <section ref={ref} className="pt-28 pb-20 bg-gradient-to-b from-sky-bg to-white overflow-hidden">
      <div className="max-w-6xl mx-auto px-5 flex flex-col lg:flex-row items-center gap-14">
        <div className="flex-1 text-center lg:text-left">
          <span className="inline-block bg-sky/10 text-sky-dark text-xs font-semibold px-4 py-1.5 rounded-full border border-sky/30 mb-6">
            Social Media &amp; Website Experts
          </span>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-navy leading-tight mb-6">
            Grow Your Brand with{' '}
            <span className="text-sky-dark">Social Media</span> &amp;{' '}
            <span className="text-sky-dark">Websites</span>
          </h1>
          <p className="text-lg text-slate-600 max-w-lg mx-auto lg:mx-0 mb-8">
            We manage your social channels and build websites that turn visitors into customers.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
            <a
              href="#contact"
              className="inline-flex items-center gap-2 bg-sky text-white font-semibold px-7 py-3.5 rounded-full hover:bg-sky-dark transition-colors shadow-lg shadow-sky/30"
            >
              Book a Free Call <ArrowRight size={16} />
            </a>
            <a
              href="#services"
              className="inline-flex items-center gap-2 bg-white text-navy border border-slate-300 font-semibold px-7 py-3.5 rounded-full hover:border-sky hover:text-sky-dark transition-colors"
            >
              Explore Services
            </a>
          </div>
        </div>

        {/* Parallax device image — fills the right side on desktop */}
        <div className="flex-1 w-full relative max-w-md lg:max-w-none mx-auto">
          <motion.div style={{ x, rotate, y }} className="hidden lg:block relative">
            <img
              src="/hero-devices.png"
              alt="Social media and website on devices"
              onError={(e) => (e.currentTarget.style.display = 'none')}
              className="w-full h-auto"
            />
            <motion.div className="absolute -top-3 -right-2 bg-white rounded-2xl shadow-lg border border-sky-soft px-4 py-3">
              <div className="flex items-center gap-2">
                <Users className="text-sky-dark" size={16} />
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
              className="w-full h-auto"
            />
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
  const x = useTransform(scrollYProgress, [0, 1], [-30, 30])
  const y = useTransform(scrollYProgress, [0, 1], [0, -30])
  const founders = [
    {
      icon: Globe,
      name: 'Yeabsera Getachew',
      role: 'Web & App Development',
      desc: 'Full-stack developer behind our website work — building web, Android and AI-powered platforms, from dealership sites to fleet systems.',
      fact: 'React · Python · Flutter · AI',
      link: 'https://yeabsera.netlify.app',
      gradient: 'from-sky to-sky-dark',
    },
    {
      icon: Instagram,
      name: 'Yeabsira Terefe',
      role: 'Social Media Manager & Digital Marketer',
      desc: 'Certified social media manager and digital marketer leading our social work — strategy, content, reels and Meta ads that grow engaged communities.',
      fact: 'Khilx Academy Certified · Meta Ads',
      link: 'https://yeabsiraterefe.netlify.app',
      gradient: 'from-sky-dark to-sky-soft',
    },
  ]
  return (
    <section id="about" className="py-20 px-5 overflow-hidden">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-center">
          <div ref={imgRef} className="lg:col-span-2 relative">
            <motion.div style={{ y }} className="relative">
              <motion.img
                src="/laptop-transparent.png"
                alt="Our workstation"
                onError={(e) => (e.currentTarget.style.display = 'none')}
                className="w-full h-auto"
                style={{ x }}
              />
              <motion.div className="absolute -top-5 -right-3 sm:-right-5 bg-white rounded-2xl shadow-lg border border-sky-soft px-4 py-3">
                <div className="flex items-center gap-2">
                  <Globe className="text-sky-dark" size={16} />
                  <div>
                    <div className="text-sm font-black text-navy">Web + Social</div>
                    <div className="text-[10px] text-slate-500">One team</div>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </div>

          <div className="text-center lg:text-left lg:-ml-2">
            <span className="text-xs font-bold text-sky-dark uppercase tracking-widest">About Lul Fert</span>
            <h2 className="text-3xl sm:text-4xl font-black text-navy mt-3 mb-6">One Team, Two Superpowers</h2>
            <p className="text-lg text-slate-600 max-w-3xl mx-auto lg:mx-0">
              Lul Fert is a digital growth partner built on a developer and a social media manager working as one team.
              Your website is built by someone who codes it from scratch, and your social media is run by a
              certified social media manager and digital marketer — so everything lives under one roof.
            </p>
            <p className="text-slate-500 max-w-2xl mx-auto lg:mx-0 mt-3">
              From AI-powered platforms and booking systems to TikTok and Meta campaigns, we handle the
              whole journey: build the technology, then grow the audience.
            </p>
          </div>
        </div>

        {/* Founders */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-14">
          {founders.map((f) => (
            <div key={f.name} className="bg-sky-bg border border-sky-soft rounded-3xl p-7 flex flex-col text-left">
              <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${f.gradient} text-white flex items-center justify-center shadow-md mb-5`}>
                <f.icon size={22} />
              </div>
              <h3 className="text-xl font-black text-navy">{f.name}</h3>
              <p className="text-sm font-semibold text-sky-dark mb-3">{f.role}</p>
              <p className="text-sm text-slate-600 mb-4">{f.desc}</p>
              <p className="text-xs font-medium text-slate-500 mb-5">{f.fact}</p>
              <a
                href={f.link}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-sky-dark hover:gap-2.5 transition-all mt-auto"
              >
                View portfolio <ArrowUpRight size={15} />
              </a>
            </div>
          ))}
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-12">
          {[
            { icon: Target, v: '2', t: 'Specialists, One Team' },
            { icon: Rocket, v: '4', t: 'Web & AI Projects' },
            { icon: Users, v: '3', t: 'Social Brands Managed' },
            { icon: TrendingUp, v: '8+', t: 'Services Offered' },
          ].map((s) => (
            <div key={s.t} className="bg-sky-bg border border-sky-soft rounded-2xl p-5">
              <s.icon className="text-sky-dark mx-auto mb-2" size={22} />
              <div className="text-2xl font-black text-navy">{s.v}</div>
              <div className="text-xs text-slate-500">{s.t}</div>
            </div>
          ))}
        </div>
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
    <section id="services" className="py-20 px-5 bg-sky-bg">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-14">
          <span className="text-xs font-bold text-sky-dark uppercase tracking-widest">Our Services</span>
          <h2 className="text-3xl sm:text-4xl font-black text-navy mt-3">What We Do</h2>
          <p className="text-slate-600 max-w-2xl mx-auto mt-3">
            Two specialties, one team. Choose the service you need — or take both and grow everywhere.
          </p>
        </div>

        {/* Pillars */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {pillars.map((p) => (
            <div key={p.title} className="bg-white border border-sky-soft rounded-3xl p-8 flex flex-col">
              <div className="flex items-center gap-4 mb-5">
                <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${p.gradient} text-white flex items-center justify-center shadow-sm`}>
                  <p.icon size={22} />
                </div>
                <div>
                  <h3 className="text-xl font-black text-navy">{p.title}</h3>
                  <span className="text-xs font-semibold text-sky-dark uppercase tracking-wider">{p.tag}</span>
                </div>
              </div>
              <p className="text-sm text-slate-600 mb-6">{p.desc}</p>
              <div className="space-y-4 mt-auto">
                {p.items.map((item) => (
                  <div key={item.t} className="flex items-start gap-3">
                    <item.icon className="text-sky-dark shrink-0 mt-0.5" size={16} />
                    <div>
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
        <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {steps.map((s) => (
            <div key={s.n} className="bg-white border border-sky-soft rounded-2xl p-6">
              <div className="text-3xl font-black text-sky-soft">{s.n}</div>
              <div className="font-bold text-navy mt-2">{s.t}</div>
              <div className="text-sm text-slate-500 mt-1">{s.d}</div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="mt-12 bg-gradient-to-r from-sky to-sky-dark rounded-3xl p-8 md:p-10 text-center">
          <h3 className="text-2xl md:text-3xl font-black text-white mb-3">Not sure what you need?</h3>
          <p className="text-sky-soft max-w-xl mx-auto mb-6">
            Book a free call — we'll look at your brand and put together a plan that fits your goals and budget.
          </p>
          <a
            href="#contact"
            className="inline-flex items-center gap-2 bg-white text-navy font-bold px-7 py-3.5 rounded-full hover:bg-navy hover:text-white transition-colors"
          >
            Book a Free Consultation <ArrowRight size={18} />
          </a>
        </div>
      </div>
    </section>
  )
}

// ---------- OUR WORKS (Social + Website) ----------
function Works() {
  const webWorks = [
    {
      icon: Globe,
      title: 'Black Diamond Car Company',
      tagline: 'Web + Android dealership platform with car listings, bookings, and a customer portal.',
      link: 'https://blackdiamondcar.com',
      linkLabel: 'Live Demo',
      stat: 'Flutter + React',
      statTxt: 'Web & App',
    },
    {
      icon: TrendingUp,
      title: 'Fleet Management System',
      tagline: 'Route tracking and driver monitoring for simple, optimized logistics.',
      stat: 'React + Django',
      statTxt: 'Full-Stack',
    },
    {
      icon: Bot,
      title: 'Pneumonia Detection AI',
      tagline: 'AI that analyzes chest X-rays to help with early diagnosis.',
      stat: 'TensorFlow',
      statTxt: 'AI',
    },
    {
      icon: Bot,
      title: 'Sign Language Detection AI',
      tagline: 'Real-time sign language recognition to bridge communication gaps.',
      link: 'https://github.com/yabuti/sign_language',
      linkLabel: 'Source Code',
      stat: 'MediaPipe',
      statTxt: 'AI',
    },
  ]
  const socialWorks = [
    {
      title: 'Blue Ocean Creatives',
      tagline: 'TikTok management — content, posting, and page growth.',
      handle: '@blue_ocean_creatives',
      link: 'https://www.tiktok.com/@blue_ocean_creatives',
    },
    {
      title: 'Lavish Med Spa Dire Dawa',
      tagline: 'TikTok management — growing brand reach and engagement.',
      handle: '@lavish_medspa_diredawa',
      link: 'https://www.tiktok.com/@lavish_medspa_diredawa',
    },
    {
      title: 'Lavish Med Spa Adama',
      tagline: 'TikTok management — growing brand reach and engagement.',
      handle: '@lavish_medspa_adama',
      link: 'https://www.tiktok.com/@lavish_medspa_adama',
    },
    {
      title: 'Lavish Med Spa Addis Ababa',
      tagline: 'TikTok management — growing brand reach and engagement.',
      handle: '@lavish_medspa_addisababa',
      link: 'https://www.tiktok.com/@lavish_medspa_addisababa',
    },
    {
      title: 'Blue Ocean Creatives ET',
      tagline: 'TikTok management — community building done right.',
      handle: '@blue_ocean_creatives_et',
      link: 'https://www.tiktok.com/@blue_ocean_creatives_et',
    },
  ]
  return (
    <section id="works" className="py-20 px-5">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-14">
          <span className="text-xs font-bold text-sky-dark uppercase tracking-widest">Our Works</span>
          <h2 className="text-3xl sm:text-4xl font-black text-navy mt-3">Real Results, Real Brands</h2>
          <p className="text-slate-600 max-w-2xl mx-auto mt-3">
            A look at the websites, AI platforms, and social brands we've built and manage.
          </p>
        </div>

        {/* Web works label */}
        <div className="flex items-center gap-3 mb-5 min-w-0">
          <Code2 className="text-sky-dark shrink-0" size={20} />
          <h3 className="text-base sm:text-lg font-black text-navy uppercase tracking-wider truncate">Website & AI Work</h3>
          <div className="flex-1 h-px bg-sky-soft shrink" />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5">
          {webWorks.map((w) => (
            <div key={w.title} className="group bg-white border border-sky-soft rounded-3xl p-6 flex flex-col hover:shadow-xl hover:border-sky transition-all">
              <div className="flex items-center justify-between mb-5">
                <span className="inline-flex items-center gap-1.5 text-xs font-bold text-sky-dark bg-sky-bg rounded-full px-3 py-1">
                  <w.icon size={13} /> Website
                </span>
              </div>
              <h3 className="text-lg font-black text-navy mb-1">{w.title}</h3>
              <p className="text-sm text-slate-500 mb-5 flex-1">{w.tagline}</p>
              <div className="pt-4 border-t border-sky-soft">
                <div className="flex items-baseline gap-2">
                  <span className="text-xl font-black text-sky-dark">{w.stat}</span>
                  <span className="text-xs text-slate-500">{w.statTxt}</span>
                </div>
                {w.link && (
                  <a href={w.link} target="_blank" rel="noreferrer"
                    className="inline-flex items-center gap-1.5 mt-3 text-sm font-semibold text-sky-dark hover:gap-2.5 transition-all">
                    {w.linkLabel} <ArrowUpRight size={15} />
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Social works label */}
        <div className="flex items-center gap-3 my-8 min-w-0">
          <Megaphone className="text-sky-dark shrink-0" size={20} />
          <h3 className="text-base sm:text-lg font-black text-navy uppercase tracking-wider truncate">Social Media Work</h3>
          <div className="flex-1 h-px bg-sky-soft shrink" />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {socialWorks.map((w) => (
            <a key={w.title} href={w.link} target="_blank" rel="noreferrer"
              className="group bg-white border border-sky-soft rounded-3xl p-6 flex flex-col hover:shadow-xl hover:border-sky hover:-translate-y-1 transition-all">
              <div className="flex items-center justify-between mb-5">
                <span className="inline-flex items-center gap-1.5 text-xs font-bold text-sky-dark bg-sky-bg rounded-full px-3 py-1">
                  <Instagram size={13} /> Social Media
                </span>
                <ArrowUpRight className="text-slate-300 group-hover:text-sky-dark transition-colors" size={20} />
              </div>
              <h3 className="text-xl font-black text-navy mb-1">{w.title}</h3>
              <p className="text-sm text-slate-500 mb-6 flex-1">{w.tagline}</p>
              <div className="pt-4 border-t border-sky-soft flex items-center gap-2 text-sm font-semibold text-sky-dark">
                <Instagram size={14} /> {w.handle}
              </div>
            </a>
          ))}
        </div>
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
      <section id="contact" className="py-20 px-5">
        <div className="max-w-md mx-auto bg-white border border-sky-soft rounded-3xl p-10 text-center shadow-lg">
          <CheckCircle2 className="text-sky-dark mx-auto mb-4" size={44} />
          <h3 className="text-2xl font-black text-navy mb-2">Thank You!</h3>
          <p className="text-slate-500">We'll get back to you within 24 hours at both team emails.</p>
        </div>
      </section>
    )
  }

  if (error) {
    return (
      <section id="contact" className="py-20 px-5">
        <div className="max-w-md mx-auto bg-white border border-red-200 rounded-3xl p-10 text-center shadow-lg">
          <h3 className="text-2xl font-black text-navy mb-2">Something went wrong.</h3>
          <p className="text-slate-500 mb-5">Please try again, or email us directly.</p>
          <a href="mailto:yeabsragetachew6789@gmail.com" className="text-sky-dark font-semibold">yeabsragetachew6789@gmail.com</a>
        </div>
      </section>
    )
  }

  return (
    <section id="contact" className="py-20 px-5 bg-sky-bg">
      <div className="max-w-6xl mx-auto">
        <div className="bg-navy-deep rounded-[2rem] p-8 sm:p-12 grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <span className="text-xs font-bold text-sky uppercase tracking-widest">Get In Touch</span>
            <h2 className="text-3xl sm:text-4xl font-black text-white mt-3 mb-5">Let's Work Together</h2>
            <p className="text-slate-300 mb-8 max-w-sm">
              Tell us about your project and we'll get back to you with a free plan.
            </p>
<div className="space-y-3">
              <ContactRow icon={Instagram} text="Social media management" />
              <ContactRow icon={Globe} text="Website design & build" />
              <ContactRow icon={MousePointerClick} text="Both — full digital growth" />
            </div>

            <div className="mt-8 space-y-3 border-t border-white/10 pt-6">
              <p className="text-xs font-bold text-sky uppercase tracking-widest">Reach the team</p>
              <div className="rounded-2xl bg-white/5 border border-white/10 p-4">
                <div className="text-sm font-bold text-white">Yeabsera — Web & Apps</div>
                <div className="text-xs text-slate-300 mt-1">yeabsragetachew6789@gmail.com</div>
                <div className="text-xs text-slate-300 flex items-center gap-1.5 mt-0.5">
                  <Phone size={12} /> +251 905 841 982
                </div>
              </div>
              <div className="rounded-2xl bg-white/5 border border-white/10 p-4">
                <div className="text-sm font-bold text-white">Yeabsira — Social Media Manager &amp; Digital Marketer</div>
                <div className="text-xs text-slate-300 mt-1">yeabsiraterefe21@gmail.com</div>
                <div className="text-xs text-slate-300 flex items-center gap-1.5 mt-0.5">
                  <Phone size={12} /> 0967 033 544 / 0915 840 037
                </div>
                <div className="text-xs text-slate-300 flex items-center gap-1.5 mt-0.5">
                  <MessageSquare size={12} /> @yeabbt21 (Telegram)
                </div>
              </div>
            </div>
          </div>

          <form onSubmit={submit} className="bg-white rounded-3xl p-6 sm:p-8 space-y-4 shadow-xl">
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
              className="w-full flex items-center justify-center gap-2 bg-sky text-white font-bold px-6 py-4 rounded-xl hover:bg-sky-dark transition-colors shadow-lg shadow-sky/30">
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
    <div className="inline-flex items-center gap-3 bg-white/5 border border-white/10 rounded-2xl px-4 py-3">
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
      <div className="max-w-6xl mx-auto px-5 py-14 grid grid-cols-1 md:grid-cols-3 gap-10">
        <div>
          <Logo h={36} className="mb-4 rounded" />
          <p className="text-sm text-slate-400">Social media management &amp; website work for growing brands.</p>
        </div>
        <div>
          <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-4">Links</h4>
          <ul className="space-y-2">
            {navLinks.map((l) => (
              <li key={l.label}>
                <a href={l.href} className="text-sm hover:text-sky transition-colors">{l.label}</a>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-4">Follow Us</h4>
          <div className="flex gap-3">
            {socials.map((s) => (
              <a key={s.label} className="p-2 bg-white/5 border border-white/10 rounded-lg hover:text-sky transition-colors" aria-label={s.label}>
                <s.icon size={18} />
              </a>
            ))}
          </div>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="max-w-6xl mx-auto px-5 py-5 flex flex-col sm:flex-row items-center justify-between gap-2">
          <p className="text-xs text-slate-400">&copy; {new Date().getFullYear()} Lul Fert. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}

// ---------- APP ----------
export default function App() {
  return (
    <div className="bg-white">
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
