import { useState, type FormEvent, useEffect } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { useAuth } from '../hooks/useAuth.tsx'
import { GlassCard } from '../components/GlassCard'
import { GlassInput } from '../components/GlassInput'
import { GlassButton } from '../components/GlassButton'

export function AuthPage() {
  const [searchParams]  = useSearchParams()
  const [tab, setTab]   = useState<'signin' | 'signup'>(
    searchParams.get('tab') === 'signup' ? 'signup' : 'signin'
  )
  const [email, setEmail]       = useState('')
  const [password, setPassword] = useState('')
  const [username, setUsername] = useState('')
  const [error, setError]       = useState<string | null>(null)
  const [loading, setLoading]   = useState(false)

  const { signIn, signUp, user } = useAuth()
  const navigate = useNavigate()

  useEffect(() => {
    if (user) navigate('/me')
  }, [user, navigate])

  async function handleSubmit(e: FormEvent) {
    e.preventDefault()
    setError(null)
    setLoading(true)

    if (tab === 'signin') {
      const { error: err } = await signIn(email, password)
      if (err) { setError(err); setLoading(false) }
      else navigate('/me')
    } else {
      if (!username.trim()) {
        setError('Username is required.')
        setLoading(false)
        return
      }
      if (!/^[a-z0-9_]+$/.test(username.toLowerCase())) {
        setError('Only letters, numbers, and underscores.')
        setLoading(false)
        return
      }
      const { error: err } = await signUp(email, password, username)
      if (err) { setError(err); setLoading(false) }
      else {
        setError(null)
        setLoading(false)
        // Show confirmation message or navigate
        navigate('/me')
      }
    }
  }

  return (
    <>
      <div className="nod-bg" aria-hidden>
        <div className="nod-bg-blob nod-bg-blob-1" />
        <div className="nod-bg-blob nod-bg-blob-2" />
        <div className="nod-bg-blob nod-bg-blob-3" />
      </div>

      <main className="center-stack">
        <motion.div
          initial={{ opacity: 0, y: 28, filter: 'blur(12px)' }}
          animate={{ opacity: 1, y: 0,  filter: 'blur(0px)' }}
          transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
          style={{ width: '100%', maxWidth: '360px', padding: '0 20px' }}
        >
          {/* Logo */}
          <p style={{
            fontFamily: 'var(--font-sans)',
            fontSize: '24px',
            fontWeight: 100,
            letterSpacing: '-0.03em',
            color: 'rgba(255,255,255,0.80)',
            textAlign: 'center',
            marginBottom: '40px',
          }}>
            Nod
          </p>

          <GlassCard variant="frosted" style={{ padding: '32px 28px' }}>
            {/* Tab switcher */}
            <div style={{
              display: 'flex',
              gap: '0',
              marginBottom: '28px',
              borderRadius: '12px',
              background: 'rgba(0,0,0,0.20)',
              padding: '3px',
            }}>
              {(['signin', 'signup'] as const).map(t => (
                <button
                  key={t}
                  onClick={() => { setTab(t); setError(null) }}
                  style={{
                    flex: 1,
                    padding: '8px 0',
                    borderRadius: '9px',
                    border: 'none',
                    fontFamily: 'var(--font-sans)',
                    fontSize: '13px',
                    fontWeight: 300,
                    letterSpacing: '0.02em',
                    cursor: 'pointer',
                    transition: 'all 0.2s',
                    background: tab === t
                      ? 'rgba(255,255,255,0.12)'
                      : 'transparent',
                    color: tab === t
                      ? 'rgba(255,255,255,0.85)'
                      : 'rgba(255,255,255,0.35)',
                    boxShadow: tab === t
                      ? '0 1px 0 rgba(255,255,255,0.15) inset'
                      : 'none',
                  }}
                >
                  {t === 'signin' ? 'sign in' : 'sign up'}
                </button>
              ))}
            </div>

            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <AnimatePresence mode="wait">
                {tab === 'signup' && (
                  <motion.div
                    key="username-field"
                    initial={{ opacity: 0, height: 0, marginBottom: 0 }}
                    animate={{ opacity: 1, height: 'auto', marginBottom: 0 }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.25 }}
                  >
                    <GlassInput
                      id="username-field"
                      type="text"
                      placeholder="username"
                      value={username}
                      onChange={e => setUsername(e.target.value.toLowerCase())}
                      autoComplete="username"
                      autoCorrect="off"
                      autoCapitalize="none"
                      style={{ width: '100%', padding: '14px 18px', fontSize: '14px', fontWeight: 300 }}
                    />
                  </motion.div>
                )}
              </AnimatePresence>

              <GlassInput
                id="email-field"
                type="email"
                placeholder="email"
                value={email}
                onChange={e => setEmail(e.target.value)}
                autoComplete="email"
                style={{ width: '100%', padding: '14px 18px', fontSize: '14px', fontWeight: 300 }}
              />

              <GlassInput
                id="password-field"
                type="password"
                placeholder="password"
                value={password}
                onChange={e => setPassword(e.target.value)}
                autoComplete={tab === 'signin' ? 'current-password' : 'new-password'}
                style={{ width: '100%', padding: '14px 18px', fontSize: '14px', fontWeight: 300 }}
              />

              <AnimatePresence>
                {error && (
                  <motion.p
                    key="error"
                    initial={{ opacity: 0, y: -4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    style={{
                      fontFamily: 'var(--font-sans)',
                      fontSize: '12px',
                      fontWeight: 300,
                      color: 'rgba(255,100,100,0.75)',
                      letterSpacing: '0.01em',
                      textAlign: 'center',
                    }}
                  >
                    {error}
                  </motion.p>
                )}
              </AnimatePresence>

              <GlassButton
                id="auth-submit"
                type="submit"
                disabled={loading}
                style={{
                  width: '100%',
                  padding: '15px 24px',
                  fontSize: '14px',
                  fontFamily: 'var(--font-sans)',
                  fontWeight: 300,
                  letterSpacing: '0.04em',
                  color: 'rgba(255,255,255,0.80)',
                  marginTop: '8px',
                }}
              >
                {loading ? '·' : tab === 'signin' ? 'continue' : 'create account'}
              </GlassButton>
            </form>
          </GlassCard>

          {/* Back */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            style={{ textAlign: 'center', marginTop: '24px' }}
          >
            <a
              href="/"
              style={{
                fontFamily: 'var(--font-sans)',
                fontSize: '12px',
                fontWeight: 300,
                color: 'rgba(255,255,255,0.20)',
                textDecoration: 'none',
                letterSpacing: '0.04em',
              }}
              onMouseEnter={e => (e.currentTarget.style.color = 'rgba(255,255,255,0.45)')}
              onMouseLeave={e => (e.currentTarget.style.color = 'rgba(255,255,255,0.20)')}
            >
              ← back
            </a>
          </motion.div>
        </motion.div>
      </main>
    </>
  )
}
