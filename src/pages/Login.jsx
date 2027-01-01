import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'
import toast from 'react-hot-toast'
 
const css = `
.site{background:#12355b;background-image:linear-gradient(#ffffff12 1px,transparent 1px),linear-gradient(90deg,#ffffff12 1px,transparent 1px);background-size:32px 32px}
.floor{animation:drop .6s cubic-bezier(.3,1.4,.5,1) both}
.hook{transform-origin:top;animation:swing 3s ease-in-out infinite alternate}
.panel{animation:rise .6s .2s ease-out both}
.shake{animation:shake .4s}
@keyframes drop{from{opacity:0;transform:translateY(-70px)}}
@keyframes swing{from{transform:rotate(-9deg)}to{transform:rotate(9deg)}}
@keyframes rise{from{opacity:0;transform:translateY(24px)}}
@keyframes shake{25%{transform:translateX(-8px)}75%{transform:translateX(8px)}}
@media (prefers-reduced-motion:reduce){.floor,.hook,.panel,.shake{animation:none}}
`
 
export default function Login() {
  const { login } = useAuth()
  const navigate = useNavigate()
  const [form, setForm] = useState({ email: '', password: '' })
  const [loading, setLoading] = useState(false)
  const [show, setShow] = useState(false)
  const [shake, setShake] = useState(false)
  const set = key => e => setForm(p => ({ ...p, [key]: e.target.value }))
 
  const submit = async (e) => {
    e.preventDefault()
    setLoading(true)
    try {
      await login(form.email, form.password)
      toast.success('ចូលប្រព័ន្ធដោយជោគជ័យ!')
      navigate('/dashboard')
    } catch {
      setShake(true) // message is handled by the interceptor
    } finally {
      setLoading(false)
    }
  }
 
  const field = 'w-full rounded-lg border-2 border-gray-200 px-3 py-3 text-gray-900 focus:border-amber-500 focus:outline-none'
 
  return (
    <div className="site min-h-screen flex flex-col md:flex-row items-center justify-center gap-10 p-6">
      <style>{css}</style>
 
      <div className="text-center text-white">
        <div className="relative w-56 h-52 mx-auto" aria-hidden="true">
          <div className="absolute top-0 left-4 right-4 h-2 bg-amber-400" />
          <div className="hook absolute top-2 right-12 flex flex-col items-center">
            <span className="w-px h-10 bg-white" /><span className="w-8 h-4 bg-amber-400 rounded-sm" />
          </div>
          <div className="absolute bottom-0 inset-x-8 flex flex-col-reverse gap-1">
            {[0, 1, 2, 3].map(i => (
              <div key={i} className="floor h-7 grid grid-cols-4 gap-2 px-2 py-1.5 bg-white rounded-sm" style={{ animationDelay: `${i * 0.25}s` }}>
                {[0, 1, 2, 3].map(w => <span key={w} className="bg-sky-800" />)}
              </div>
            ))}
          </div>
        </div>
        <h1 className="mt-4 text-3xl font-bold">ក្រុមហ៊ុនសំណង់</h1>
        <p className="mt-2 text-sky-200">ប្រព័ន្ធគ្រប់គ្រងអាជីវកម្ម</p>
      </div>
 
      <div className="panel w-full max-w-sm">
        <form onSubmit={submit} onAnimationEnd={() => setShake(false)}
          className={`${shake ? 'shake' : ''} space-y-4 rounded-2xl bg-white p-6 border-t-8 border-amber-400 shadow-2xl`}>
          <h2 className="text-xl font-bold text-gray-900">ចូលប្រព័ន្ធ</h2>
          <label className="block text-sm font-medium text-gray-700">អ៊ីមែល
            <input type="email" required autoComplete="email" placeholder="admin@example.com" value={form.email} onChange={set('email')} className={`${field} mt-1`} />
          </label>
          <label className="block text-sm font-medium text-gray-700">ពាក្យសម្ងាត់
            <span className="relative block mt-1">
              <input type={show ? 'text' : 'password'} required autoComplete="current-password" value={form.password} onChange={set('password')} className={`${field} pr-16`} />
              <button type="button" onClick={() => setShow(!show)} className="absolute right-3 inset-y-0 text-xs font-semibold text-sky-800">{show ? 'លាក់' : 'បង្ហាញ'}</button>
            </span>
          </label>
          <button disabled={loading} className="w-full flex justify-center items-center gap-2 rounded-lg bg-amber-400 py-3 font-bold text-gray-900 hover:bg-amber-300 active:scale-95 transition disabled:opacity-60">
            {loading && <span className="w-4 h-4 border-2 border-gray-900 border-t-transparent rounded-full animate-spin" />}
            {loading ? 'កំពុងចូល...' : 'ចូលប្រព័ន្ធ'}
          </button>
        </form>
      </div>
    </div>
  )
}
 