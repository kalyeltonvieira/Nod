import { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { useProfile } from '../hooks/useProfile'
import { useNods } from '../hooks/useNods'
import { GlassButton } from '../components/GlassButton'

import { playGlassSound } from '../lib/haptics'

type NodState = 'idle' | 'sending' | 'sent' | 'cooldown' | 'error'

export function ProfilePage() {
  const { username = '' } = useParams<{ username: string }>()
  const { profile, loading, notFound } = useProfile(username)
  const { sendNod }                   = useNods()

  const [nodState, setNodState] = useState<NodState>('idle')

  // Check if recently nodded at this username
  useEffect(() => {
    setNodState('idle')
    if (username) {
      document.title = `nod / ${username}`
      const lastNod = localStorage.getItem(`nod_sent_${username.toLowerCase()}`)
      if (lastNod) {
        const timePassed = Date.now() - parseInt(lastNod, 10)
        // 60 seconds cooldown
        if (timePassed < 60000) {
          setNodState('cooldown')
        }
      }
    }
    return () => {
      document.title = 'Nod — a quiet way to say "I was here."'
    }
  }, [username])

  async function handleNod() {
    if (!profile) return

    if (nodState === 'cooldown' || nodState === 'sent') {
      playGlassSound()
      setNodState('cooldown')
      return
    }

    if (nodState !== 'idle') return

    playGlassSound()
    setNodState('sending')

    const { error } = await sendNod(profile.id)

    if (error) {
      setNodState('error')
      setTimeout(() => setNodState('idle'), 2500)
    } else {
      localStorage.setItem(`nod_sent_${username.toLowerCase()}`, Date.now().toString())
      setNodState('sent')
    }
  }

  return (
    <>
      {/* Background */}
      <div className="nod-bg" aria-hidden>
        <div className="nod-bg-blob nod-bg-blob-1" />
        <div className="nod-bg-blob nod-bg-blob-2" />
        <div className="nod-bg-blob nod-bg-blob-3" />
      </div>

      <main className="center-stack">

        {/* Loading */}
        <AnimatePresence mode="wait">
          {loading && (
            <motion.div
              key="loading"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              style={{ color: 'rgba(255,255,255,0.20)', fontWeight: 300, fontSize: '14px', fontFamily: 'var(--font-sans)' }}
            >
              —
            </motion.div>
          )}

          {/* Not found */}
          {!loading && notFound && (
            <motion.div
              key="notfound"
              initial={{ opacity: 0, y: 20, filter: 'blur(8px)' }}
              animate={{ opacity: 1, y: 0,  filter: 'blur(0px)' }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              style={{ textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '20px' }}
            >
              <p style={{
                fontFamily: 'var(--font-sans)',
                fontSize: 'clamp(28px, 6vw, 48px)',
                fontWeight: 100,
                color: 'rgba(255,255,255,0.25)',
                letterSpacing: '-0.02em',
              }}>
                {username}
              </p>
              <p style={{
                fontFamily: 'var(--font-sans)',
                fontSize: '13px',
                fontWeight: 300,
                color: 'rgba(255,255,255,0.25)',
                letterSpacing: '0.02em',
              }}>
                this username doesn't exist
              </p>
              <Link
                to="/"
                style={{
                  fontFamily: 'var(--font-sans)',
                  fontSize: '12px',
                  fontWeight: 300,
                  color: 'rgba(255,255,255,0.35)',
                  letterSpacing: '0.04em',
                  textDecoration: 'none',
                  marginTop: '8px',
                }}
              >
                ← back
              </Link>
            </motion.div>
          )}

          {/* Profile found */}
          {!loading && !notFound && profile && (
            <motion.div
              key="profile"
              initial={{ opacity: 0, y: 24, filter: 'blur(10px)' }}
              animate={{ opacity: 1, y: 0,  filter: 'blur(0px)' }}
              exit={{ opacity: 0, filter: 'blur(8px)' }}
              transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
              style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: '40px',
              }}
            >
              {/* Username */}
              <motion.h1
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.08, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                style={{
                  fontFamily: 'var(--font-sans)',
                  fontSize: 'clamp(36px, 8vw, 72px)',
                  fontWeight: 100,
                  letterSpacing: '-0.03em',
                  color: 'rgba(255,255,255,0.88)',
                  lineHeight: 1,
                  userSelect: 'none',
                }}
              >
                {profile.username}
              </motion.h1>

              {/* Nod button area */}
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  gap: '16px',
                  position: 'relative',
                }}
              >
                <AnimatePresence mode="wait">
                  {nodState === 'idle' || nodState === 'sending' ? (
                    <motion.div
                      key="btn"
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.9, filter: 'blur(4px)' }}
                      transition={{ type: 'spring', stiffness: 400, damping: 24 }}
                    >
                      <GlassButton
                        id="nod-button"
                        onClick={handleNod}
                        disabled={nodState === 'sending'}
                        style={{
                          padding: '18px 48px',
                          fontSize: '15px',
                          fontFamily: 'var(--font-sans)',
                          fontWeight: 300,
                          letterSpacing: '0.06em',
                          color: 'rgba(255,255,255,0.80)',
                          minWidth: '160px',
                        }}
                      >
                        {nodState === 'sending' ? (
                          <motion.span
                            animate={{ opacity: [0.4, 0.9, 0.4] }}
                            transition={{ duration: 1.2, repeat: Infinity }}
                          >
                            ·
                          </motion.span>
                        ) : (
                          'Nod'
                        )}
                      </GlassButton>
                    </motion.div>
                  ) : nodState === 'sent' ? (
                    <motion.div
                      key="sent"
                      initial={{ opacity: 0, y: 8, filter: 'blur(6px)' }}
                      animate={{ opacity: 1, y: 0,  filter: 'blur(0px)' }}
                      transition={{ type: 'spring', stiffness: 340, damping: 26 }}
                      style={{
                        fontFamily: 'var(--font-sans)',
                        fontSize: '15px',
                        fontWeight: 300,
                        color: 'rgba(255,255,255,0.45)',
                        letterSpacing: '0.02em',
                        textAlign: 'center',
                        padding: '18px 48px',
                      }}
                    >
                      Nod sent.
                    </motion.div>
                  ) : nodState === 'cooldown' ? (
                    <motion.div
                      key="cooldown"
                      initial={{ opacity: 0, y: 8, filter: 'blur(6px)' }}
                      animate={{ opacity: 1, y: 0,  filter: 'blur(0px)' }}
                      transition={{ type: 'spring', stiffness: 340, damping: 26 }}
                      style={{
                        fontFamily: 'var(--font-sans)',
                        fontSize: '14px',
                        fontWeight: 300,
                        color: 'rgba(255,255,255,0.35)',
                        letterSpacing: '0.02em',
                        textAlign: 'center',
                        padding: '18px 48px',
                      }}
                    >
                      you already nodded here.
                    </motion.div>
                  ) : (
                    <motion.div
                      key="error"
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      style={{
                        fontFamily: 'var(--font-sans)',
                        fontSize: '13px',
                        fontWeight: 300,
                        color: 'rgba(255,100,100,0.60)',
                        letterSpacing: '0.02em',
                        padding: '18px 48px',
                      }}
                    >
                      something went wrong.
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Back link */}
        {!loading && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6, duration: 0.6 }}
            style={{ position: 'fixed', bottom: '32px', left: 0, right: 0, display: 'flex', justifyContent: 'center' }}
          >
            <Link
              to="/"
              style={{
                fontFamily: 'var(--font-sans)',
                fontSize: '12px',
                fontWeight: 300,
                color: 'rgba(255,255,255,0.20)',
                textDecoration: 'none',
                letterSpacing: '0.04em',
                transition: 'color 0.2s',
              }}
              onMouseEnter={e => (e.currentTarget.style.color = 'rgba(255,255,255,0.50)')}
              onMouseLeave={e => (e.currentTarget.style.color = 'rgba(255,255,255,0.20)')}
            >
              nod
            </Link>
          </motion.div>
        )}
      </main>
    </>
  )
}
