import { useState } from 'react'
import { ArrowLeft, Plus, Trash2, Globe, TrendingUp, Bot, Instagram, Lock, Shield } from 'lucide-react'
import { loadWorks, addWork, removeWork } from './worksStore'

const PASS_KEY = 'lul_admin_pass'
const AUTH_KEY = 'lul_admin_auth'

const webIcons = [
  { value: 'globe', icon: Globe, label: 'Website' },
  { value: 'trending', icon: TrendingUp, label: 'Business' },
  { value: 'bot', icon: Bot, label: 'AI' },
]

const emptyWeb = { title: '', tagline: '', stat: '', statTxt: '', link: '', linkLabel: '', icon: 'globe' }
const emptySocial = { title: '', tagline: '', handle: '', link: '', icon: 'instagram' }

function Field({ label, children }) {
  return (
    <div>
      <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1.5">{label}</label>
      {children}
    </div>
  )
}

function AdminGate({ onUnlock }) {
  const [step, setStep] = useState(localStorage.getItem(PASS_KEY) ? 'lock' : 'setup')
  const [pw, setPw] = useState('')
  const [pw2, setPw2] = useState('')
  const [err, setErr] = useState('')

  const setup = (e) => {
    e.preventDefault()
    if (pw.length < 4) return setErr('Password must be at least 4 characters.')
    if (pw !== pw2) return setErr('Passwords do not match.')
    localStorage.setItem(PASS_KEY, pw)
    onUnlock()
  }
  const lock = (e) => {
    e.preventDefault()
    if (pw !== localStorage.getItem(PASS_KEY)) return setErr('Wrong password.')
    setErr('')
    onUnlock()
  }

  return (
    <div className="min-h-screen bg-sky-bg flex items-center justify-center px-4 sm:px-5 py-8">
      <div className="w-full max-w-sm bg-white rounded-3xl border border-sky-soft p-6 sm:p-8 shadow-lg">
        <div className="w-14 h-14 rounded-2xl bg-sky text-white flex items-center justify-center mb-5 mx-auto">
          {step === 'setup' ? <Shield size={26} /> : <Lock size={26} />}
        </div>
        <h1 className="text-xl font-black text-navy text-center mb-1">
          {step === 'setup' ? 'Set Up Admin Password' : 'Admin Access'}
        </h1>
        <p className="text-sm text-slate-500 text-center mb-6">
          {step === 'setup' ? 'Create a password to protect your admin page.' : 'Enter your password to manage works.'}
        </p>
        <form onSubmit={step === 'setup' ? setup : lock} className="space-y-4">
          <Field label="Password">
            <input type="password" value={pw} onChange={(e) => setPw(e.target.value)} className="inp" placeholder="••••••••" />
          </Field>
          {step === 'setup' && (
            <Field label="Confirm Password">
              <input type="password" value={pw2} onChange={(e) => setPw2(e.target.value)} className="inp" placeholder="••••••••" />
            </Field>
          )}
          {err && <p className="text-xs text-red-500 font-medium">{err}</p>}
          <button className="w-full bg-sky text-white font-bold px-6 py-3 rounded-xl hover:bg-sky-dark transition-colors">
            {step === 'setup' ? 'Create Password' : 'Unlock'}
          </button>
        </form>
        <a href="#" className="block text-center text-sm text-sky-dark font-semibold mt-5">
          Back to site
        </a>
      </div>
    </div>
  )
}

function WorkForm({ kind, onSave }) {
  const [form, setForm] = useState(kind === 'webWorks' ? emptyWeb : emptySocial)
  const update = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }))

  const submit = (e) => {
    e.preventDefault()
    if (!form.title.trim()) return
    const item = { ...form, title: form.title.trim(), tagline: form.tagline.trim() }
    if (kind === 'webWorks') {
      item.stat = item.stat.trim() || 'Custom'
      item.statTxt = item.statTxt.trim() || 'Project'
      item.link = item.link.trim()
      item.linkLabel = item.linkLabel.trim() || 'View Project'
    } else {
      item.handle = item.handle.trim()
      item.link = item.link.trim()
    }
    onSave(addWork(kind, item))
    setForm(kind === 'webWorks' ? emptyWeb : emptySocial)
  }

  return (
    <div className="bg-white border border-sky-soft rounded-2xl sm:rounded-3xl p-5 sm:p-6 shadow-sm">
      <h3 className="font-black text-navy mb-5 flex items-center gap-2">
        <Plus size={18} className="text-sky-dark" /> Add {kind === 'webWorks' ? 'Website / AI' : 'Social Media'} Work
      </h3>
      <form onSubmit={submit} className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {kind === 'webWorks' ? (
          <>
            <div className="sm:col-span-2">
              <Field label="Title *">
                <input name="title" value={form.title} onChange={update} className="inp" placeholder="e.g. Coffee Shop Website" />
              </Field>
            </div>
            <div className="sm:col-span-2">
              <Field label="Tagline">
                <input name="tagline" value={form.tagline} onChange={update} className="inp" placeholder="Short description of the project" />
              </Field>
            </div>
            <Field label="Stat">
              <input name="stat" value={form.stat} onChange={update} className="inp" placeholder="e.g. React + Node" />
            </Field>
            <Field label="Stat Label">
              <input name="statTxt" value={form.statTxt} onChange={update} className="inp" placeholder="e.g. Full-Stack" />
            </Field>
            <Field label="Link (optional)">
              <input name="link" value={form.link} onChange={update} className="inp" placeholder="https://..." />
            </Field>
            <Field label="Link Label">
              <input name="linkLabel" value={form.linkLabel} onChange={update} className="inp" placeholder="e.g. Live Demo" />
            </Field>
            <div className="sm:col-span-2">
              <Field label="Icon">
                <div className="grid grid-cols-3 gap-2">
                  {webIcons.map((opt) => (
                    <button
                      key={opt.value}
                      type="button"
                      onClick={() => setForm((f) => ({ ...f, icon: opt.value }))}
                      className={`flex flex-col sm:flex-row items-center justify-center gap-1 sm:gap-2 px-2 sm:px-3 py-2.5 rounded-xl border text-xs sm:text-sm font-semibold transition-colors ${
                        form.icon === opt.value ? 'border-sky bg-sky-bg text-sky-dark' : 'border-slate-200 text-slate-500'
                      }`}
                    >
                      <opt.icon size={16} /> <span>{opt.label}</span>
                    </button>
                  ))}
                </div>
              </Field>
            </div>
          </>
        ) : (
          <>
            <div className="sm:col-span-2">
              <Field label="Title *">
                <input name="title" value={form.title} onChange={update} className="inp" placeholder="e.g. Coffee Shop Addis" />
              </Field>
            </div>
            <div className="sm:col-span-2">
              <Field label="Tagline">
                <input name="tagline" value={form.tagline} onChange={update} className="inp" placeholder="Short description of the account" />
              </Field>
            </div>
            <Field label="Handle">
              <input name="handle" value={form.handle} onChange={update} className="inp" placeholder="@handle" />
            </Field>
            <Field label="Link">
              <input name="link" value={form.link} onChange={update} className="inp" placeholder="https://tiktok.com/@..." />
            </Field>
          </>
        )}
        <div className="sm:col-span-2">
          <button className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-sky text-white font-bold px-6 py-3 rounded-xl hover:bg-sky-dark transition-colors">
            <Plus size={16} /> Add Work
          </button>
        </div>
      </form>
    </div>
  )
}

function WorkList({ kind, works, onRemove }) {
  const isWeb = kind === 'webWorks'
  return (
    <div className="bg-white border border-sky-soft rounded-2xl sm:rounded-3xl p-5 sm:p-6 shadow-sm">
      <h3 className="font-black text-navy mb-4">
        Existing {isWeb ? 'Website / AI' : 'Social Media'} Work ({works.length})
      </h3>
      <div className="space-y-2">
        {works.length === 0 ? (
          <p className="text-sm text-slate-400">Nothing here yet.</p>
        ) : (
          works.map((w) => (
            <div key={w.id} className="flex items-center justify-between gap-3 border border-sky-soft rounded-xl px-3 sm:px-4 py-3">
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  {w.icon === 'instagram' ? <Instagram className="text-sky-dark shrink-0" size={14} /> : <Globe className="text-sky-dark shrink-0" size={14} />}
                  <span className="text-sm font-bold text-navy truncate">{w.title}</span>
                </div>
                <p className="text-xs text-slate-500 truncate">{w.tagline}</p>
              </div>
              <button
                onClick={() => onRemove(removeWork(kind, w.id))}
                className="shrink-0 min-w-[40px] min-h-[40px] flex items-center justify-center rounded-lg text-red-400 hover:bg-red-50 hover:text-red-600 transition-colors"
                aria-label={`Delete ${w.title}`}
              >
                <Trash2 size={16} />
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  )
}

export default function Admin() {
  const [authed, setAuthed] = useState(sessionStorage.getItem(AUTH_KEY) === '1')
  const [works, setWorks] = useState(loadWorks())

  if (!authed) {
    return (
      <AdminGate
        onUnlock={() => {
          sessionStorage.setItem(AUTH_KEY, '1')
          setAuthed(true)
        }}
      />
    )
  }

  return (
    <div className="min-h-screen bg-sky-bg px-4 sm:px-6 lg:px-8 py-6 sm:py-10">
      <div className="max-w-4xl mx-auto">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6 sm:mb-8">
          <div>
            <h1 className="text-2xl font-black text-navy">Admin Panel</h1>
            <p className="text-sm text-slate-500">Manage the works shown on the site (saved in this browser for now).</p>
          </div>
          <div className="flex items-center gap-4 shrink-0">
            <a href="#" className="inline-flex items-center gap-1.5 text-sm font-semibold text-sky-dark hover:underline">
              <ArrowLeft size={15} /> View site
            </a>
            <button
              onClick={() => {
                sessionStorage.removeItem(AUTH_KEY)
                setAuthed(false)
              }}
              className="text-sm font-semibold text-slate-500 hover:text-red-500"
            >
              Log out
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 sm:gap-6">
          <div>
            <WorkForm kind="webWorks" onSave={setWorks} />
          </div>
          <div>
            <WorkList kind="webWorks" works={works.webWorks} onRemove={setWorks} />
          </div>
          <div>
            <WorkForm kind="socialWorks" onSave={setWorks} />
          </div>
          <div>
            <WorkList kind="socialWorks" works={works.socialWorks} onRemove={setWorks} />
          </div>
        </div>
      </div>
    </div>
  )
}