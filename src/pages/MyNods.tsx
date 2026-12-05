import { useEffect, useState, useCallback } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { useAuth } from '../hooks/useAuth.tsx'
import { useMyNods, useNods } from '../hooks/useNods'
import { NodNotification } from '../components/NodNotification'
import { GlassCard } from '../components/GlassCard'

export function MyNods() {
  const { user, profile, loading: authLoading, signOut } = useAuth()
  const { count, setCount, loading: nodsLoading }        = useMyNods(profile?.id)
  const { subscribeToNods }                              = useNods()
  const navigate = useNavigate()

  const [showNotif, setShowNotif] = useState(false)

  const [copied, setCopied]       = useState(false)

  // Redirect if not logged in
  useEffect(() => {
    if (!authLoading && !user) navigate('/auth')
    if (profile?.username) document.title = `nod / ${profile.username}`
  }, [authLoading, user, profile, navigate])

  // Realtime subscription
  const handleNewNod = useCallback(() => {
    setCount(c => c + 1)
    setShowNotif(true)
    setTimeout(() => setShowNotif(false), 4000)
  }, [setCount])

  useEffect(() => {
    if (!profile?.id) return
    const unsubscribe = subscribeToNods(profile.id, handleNewNod)
    return unsubscribe
  }, [profile?.id, subscribeToNods, handleNewNod])

  async function handleSignOut() {
    await signOut()
    navigate('/')
  }

  const isLoading = authLoading || nodsLoading

  return (
    <>
      <div className="nod-bg" aria-hidden>
        <div className="nod-bg-blob nod-bg-blob-1" />
        <div className="nod-bg-blob nod-bg-blob-2" />
        <div className="nod-bg-blob nod-bg-blob-3" />
      </div>

      {/* Realtime notification */}
      <NodNotification show={showNotif} />

      <main className="center-stack">
        <AnimatePresence mode="wait">
          {isLoading ? (
            <motion.div
              key="loading"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              style={{ color: 'rgba(255,255,255,0.20)', fontWeight: 300, fontSize: '14px', fontFamily: 'var(--font-sans)' }}
            >
              —
            </motion.div>
          ) : (
            <motion.div
              key="content"
              initial={{ opacity: 0, y: 28, filter: 'blur(12px)' }}
              animate={{ opacity: 1, y: 0,  filter: 'blur(0px)' }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
              style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: '40px',
                width: '100%',
                maxWidth: '360px',
                padding: '0 20px',
              }}
            >
              {/* Username */}
              <div style={{ textAlign: 'center' }}>
                <h1 style={{
                  fontFamily: 'var(--font-sans)',
                  fontSize: 'clamp(32px, 7vw, 60px)',
                  fontWeight: 100,
                  letterSpacing: '-0.03em',
                  color: 'rgba(255,255,255,0.88)',
                  lineHeight: 1,
                }}>
                  {profile?.username}
                </h1>
              </div>

              {/* Nod count card */}
              <GlassCard
                variant="frosted"
                style={{
                  padding: '36px 48px',
                  textAlign: 'center',
                  width: '100%',
                }}
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.15, type: 'spring', stiffness: 300, damping: 28 }}
              >
                <motion.p
                  key={count}
                  initial={{ opacity: 0, y: -10, scale: 0.9, filter: 'blur(4px)' }}
                  animate={{ opacity: 1, y: 0,   scale: 1,   filter: 'blur(0px)' }}
                  transition={{ type: 'spring', stiffness: 400, damping: 22 }}
                  style={{
                    fontFamily: 'var(--font-sans)',
                    fontSize: 'clamp(48px, 10vw, 72px)',
                    fontWeight: 100,
                    letterSpacing: '-0.04em',
                    color: 'rgba(255,255,255,0.85)',
                    lineHeight: 1,
                    marginBottom: '8px',
                  }}
                >
                  {count}
                </motion.p>
                <p style={{
                  fontFamily: 'var(--font-sans)',
                  fontSize: '12px',
                  fontWeight: 300,
                  letterSpacing: '0.06em',
                  color: 'rgba(255,255,255,0.30)',
                  textTransform: 'uppercase',
                }}>
                  {count === 1 ? 'nod' : 'nods'}
                </p>
              </GlassCard>

              {/* Share link */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.35 }}
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  gap: '8px',
                }}
              >
                <p style={{
                  fontFamily: 'var(--font-sans)',
                  fontSize: '12px',
                  fontWeight: 300,
                  color: 'rgba(255,255,255,0.20)',
                  letterSpacing: '0.04em',
                }}>
                  {copied ? 'copied to clipboard' : 'your link'}
                </p>
                <button
                  id="copy-link-btn"
                  onClick={async () => {
                    const link = `${window.location.origin}/${profile?.username}`
                    if (navigator.share) {
                      try {
                        await navigator.share({
                          title: `nod / ${profile?.username}`,
                          text: `a quiet way to say "I was here."`,
                          url: link,
                        })
                        return
                      } catch {
                        // User cancelled share or failed, fallback to clipboard
                      }
                    }
                    navigator.clipboard.writeText(link)
                    setCopied(true)
                    setTimeout(() => setCopied(false), 2000)
                  }}
                  style={{
                    fontFamily: 'var(--font-sans)',
                    fontSize: '13px',
                    fontWeight: 300,
                    color: copied ? 'rgba(255,255,255,0.90)' : 'rgba(255,255,255,0.40)',
                    letterSpacing: '0.02em',
                    background: 'none',
                    border: 'none',
                    cursor: 'pointer',
                    padding: '4px 8px',
                    borderRadius: '8px',
                    transition: 'color 0.2s',
                  }}
                  onMouseEnter={e => (e.currentTarget.style.color = 'rgba(255,255,255,0.70)')}
                  onMouseLeave={e => (e.currentTarget.style.color = copied ? 'rgba(255,255,255,0.90)' : 'rgba(255,255,255,0.40)')}
                >
                  nod.app/{profile?.username}
                </button>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Sign out */}
        {!isLoading && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7 }}
            style={{ position: 'fixed', bottom: '32px', left: 0, right: 0, display: 'flex', justifyContent: 'center' }}
          >
            <button
              id="sign-out-btn"
              onClick={handleSignOut}
              style={{
                fontFamily: 'var(--font-sans)',
                fontSize: '12px',
                fontWeight: 300,
                color: 'rgba(255,255,255,0.18)',
                background: 'none',
                border: 'none',
                cursor: 'pointer',
                letterSpacing: '0.04em',
                transition: 'color 0.2s',
              }}
              onMouseEnter={e => (e.currentTarget.style.color = 'rgba(255,255,255,0.45)')}
              onMouseLeave={e => (e.currentTarget.style.color = 'rgba(255,255,255,0.18)')}
            >
              sign out
            </button>
          </motion.div>
        )}
      </main>
    </>
  )
}
