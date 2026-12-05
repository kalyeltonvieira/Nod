import { useState, type FormEvent } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { GlassInput } from '../components/GlassInput'

export function Home() {
  const [username, setUsername] = useState('')
  const navigate = useNavigate()

  function handleSubmit(e: FormEvent) {
    e.preventDefault()
    const trimmed = username.trim().toLowerCase().replace(/^@/, '')
    if (!trimmed) return
    navigate(`/${trimmed}`)
  }

  return (
    <>
      {/* Ambient background */}
      <div className="nod-bg" aria-hidden>
        <div className="nod-bg-blob nod-bg-blob-1" />
        <div className="nod-bg-blob nod-bg-blob-2" />
        <div className="nod-bg-blob nod-bg-blob-3" />
      </div>

      <main className="center-stack" style={{ gap: 0 }}>
        {/* Wordmark */}
        <motion.div
          initial={{ opacity: 0, y: 20, filter: 'blur(10px)' }}
          animate={{ opacity: 1, y: 0,  filter: 'blur(0px)' }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          style={{ textAlign: 'center', marginBottom: '16px' }}
        >
          <h1
            style={{
              fontFamily: 'var(--font-sans)',
              fontSize: 'clamp(52px, 10vw, 88px)',
              fontWeight: 100,
              letterSpacing: '-0.04em',
              color: 'rgba(255,255,255,0.92)',
              lineHeight: 1,
              userSelect: 'none',
            }}
          >
            Nod
          </h1>
        </motion.div>

        {/* Tagline */}
        <motion.p
          initial={{ opacity: 0, y: 16, filter: 'blur(8px)' }}
          animate={{ opacity: 1, y: 0,  filter: 'blur(0px)' }}
          transition={{ duration: 0.9, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
          style={{
            fontFamily: 'var(--font-sans)',
            fontSize: 'clamp(13px, 2vw, 15px)',
            fontWeight: 300,
            color: 'rgba(255,255,255,0.40)',
            letterSpacing: '0.02em',
            textAlign: 'center',
            marginBottom: '56px',
          }}
        >
          a quiet way to say&nbsp;"I was here."
        </motion.p>

        {/* Search form */}
        <motion.form
          onSubmit={handleSubmit}
          initial={{ opacity: 0, y: 20, filter: 'blur(8px)' }}
          animate={{ opacity: 1, y: 0,  filter: 'blur(0px)' }}
          transition={{ duration: 0.9, delay: 0.28, ease: [0.16, 1, 0.3, 1] }}
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '16px',
            width: '100%',
            maxWidth: '320px',
          }}
        >
          <GlassInput
            id="username-input"
            type="text"
            autoComplete="off"
            autoCorrect="off"
            autoCapitalize="none"
            spellCheck={false}
            placeholder="enter a username"
            value={username}
            onChange={e => setUsername(e.target.value)}
            style={{
              width: '100%',
              padding: '16px 24px',
              fontSize: '15px',
              fontWeight: 300,
              letterSpacing: '0.01em',
              textAlign: 'center',
            }}
          />

          {/* Hint */}
          {username.trim().length > 0 && (
            <motion.button
              type="submit"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ type: 'spring', stiffness: 400, damping: 22 }}
              style={{
                background: 'none',
                border: 'none',
                color: 'rgba(255,255,255,0.30)',
                fontFamily: 'var(--font-sans)',
                fontSize: '12px',
                fontWeight: 300,
                letterSpacing: '0.05em',
                cursor: 'pointer',
                textTransform: 'uppercase',
                padding: '4px 8px',
              }}
            >
              press enter ↩
            </motion.button>
          )}
        </motion.form>

        {/* Footer */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.8 }}
          style={{
            position: 'fixed',
            bottom: '32px',
            left: 0,
            right: 0,
            display: 'flex',
            justifyContent: 'center',
            gap: '24px',
          }}
        >
          <a
            href="/auth"
            style={{
              fontFamily: 'var(--font-sans)',
              fontSize: '12px',
              fontWeight: 300,
              color: 'rgba(255,255,255,0.25)',
              letterSpacing: '0.04em',
              textDecoration: 'none',
              transition: 'color 0.2s',
            }}
            onMouseEnter={e => (e.currentTarget.style.color = 'rgba(255,255,255,0.55)')}
            onMouseLeave={e => (e.currentTarget.style.color = 'rgba(255,255,255,0.25)')}
          >
            sign in
          </a>
          <span style={{ color: 'rgba(255,255,255,0.10)', fontSize: '12px' }}>·</span>
          <a
            href="/auth?tab=signup"
            style={{
              fontFamily: 'var(--font-sans)',
              fontSize: '12px',
              fontWeight: 300,
              color: 'rgba(255,255,255,0.25)',
              letterSpacing: '0.04em',
              textDecoration: 'none',
              transition: 'color 0.2s',
            }}
            onMouseEnter={e => (e.currentTarget.style.color = 'rgba(255,255,255,0.55)')}
            onMouseLeave={e => (e.currentTarget.style.color = 'rgba(255,255,255,0.25)')}
          >
            claim your username
          </a>
        </motion.div>
      </main>
    </>
  )
}
