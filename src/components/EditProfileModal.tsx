import { useState, type FormEvent } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { GlassCard } from './GlassCard'
import { GlassInput } from './GlassInput'
import { GlassButton } from './GlassButton'
import { type Profile } from '../lib/supabase'

interface EditProfileModalProps {
  isOpen: boolean
  onClose: () => void
  profile: Profile | null
  onSave: (updates: Partial<Profile>) => Promise<{ error: string | null }>
}

export function EditProfileModal({
  isOpen,
  onClose,
  profile,
  onSave,
}: EditProfileModalProps) {
  const [bio, setBio]             = useState(profile?.bio || '')
  const [showCount, setShowCount] = useState(profile?.show_count ?? true)
  const [loading, setLoading]     = useState(false)
  const [error, setError]         = useState<string | null>(null)

  if (!isOpen) return null

  async function handleSubmit(e: FormEvent) {
    e.preventDefault()
    setError(null)
    setLoading(true)

    const { error: err } = await onSave({
      bio: bio.trim() || null,
      show_count: showCount,
    })

    setLoading(false)
    if (err) setError(err)
    else onClose()
  }

  return (
    <AnimatePresence>
      <div
        style={{
          position: 'fixed',
          inset: 0,
          zIndex: 999,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '20px',
          background: 'rgba(0,0,0,0.60)',
          backdropFilter: 'blur(12px)',
          WebkitBackdropFilter: 'blur(12px)',
        }}
        onClick={onClose}
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.94, y: 16 }}
          animate={{ opacity: 1, scale: 1,    y: 0 }}
          exit={{ opacity: 0, scale: 0.96,  y: 12 }}
          transition={{ type: 'spring', stiffness: 350, damping: 25 }}
          onClick={e => e.stopPropagation()}
          style={{ width: '100%', maxWidth: '340px' }}
        >
          <GlassCard variant="frosted" style={{ padding: '28px 24px' }}>
            <h2 style={{
              fontFamily: 'var(--font-sans)',
              fontSize: '18px',
              fontWeight: 200,
              letterSpacing: '-0.02em',
              color: 'rgba(255,255,255,0.85)',
              textAlign: 'center',
              marginBottom: '24px',
            }}>
              edit profile
            </h2>

            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
              <div>
                <label style={{
                  display: 'block',
                  fontFamily: 'var(--font-sans)',
                  fontSize: '12px',
                  fontWeight: 300,
                  color: 'rgba(255,255,255,0.40)',
                  marginBottom: '8px',
                  letterSpacing: '0.02em',
                }}>
                  quiet status / bio (optional)
                </label>
                <GlassInput
                  type="text"
                  maxLength={60}
                  placeholder="e.g. listening to rain"
                  value={bio}
                  onChange={e => setBio(e.target.value)}
                  style={{ width: '100%', padding: '12px 16px', fontSize: '13px', fontWeight: 300 }}
                />
              </div>

              {/* Show count toggle */}
              <div style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '4px 0',
              }}>
                <span style={{
                  fontFamily: 'var(--font-sans)',
                  fontSize: '13px',
                  fontWeight: 300,
                  color: 'rgba(255,255,255,0.60)',
                }}>
                  Show Nod count on profile
                </span>
                <button
                  type="button"
                  onClick={() => setShowCount(!showCount)}
                  style={{
                    width: '40px',
                    height: '22px',
                    borderRadius: '11px',
                    border: 'none',
                    background: showCount ? 'rgba(255,255,255,0.25)' : 'rgba(255,255,255,0.08)',
                    cursor: 'pointer',
                    position: 'relative',
                    transition: 'background 0.2s',
                    padding: '2px',
                  }}
                >
                  <motion.div
                    animate={{ x: showCount ? 18 : 0 }}
                    transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                    style={{
                      width: '18px',
                      height: '18px',
                      borderRadius: '50%',
                      background: 'rgba(255,255,255,0.90)',
                      boxShadow: '0 1px 4px rgba(0,0,0,0.3)',
                    }}
                  />
                </button>
              </div>

              {error && (
                <p style={{
                  fontFamily: 'var(--font-sans)',
                  fontSize: '12px',
                  color: 'rgba(255,100,100,0.70)',
                  textAlign: 'center',
                }}>
                  {error}
                </p>
              )}

              <div style={{ display: 'flex', gap: '10px', marginTop: '8px' }}>
                <button
                  type="button"
                  onClick={onClose}
                  style={{
                    flex: 1,
                    padding: '12px',
                    borderRadius: '16px',
                    border: 'none',
                    background: 'transparent',
                    color: 'rgba(255,255,255,0.30)',
                    fontFamily: 'var(--font-sans)',
                    fontSize: '13px',
                    cursor: 'pointer',
                  }}
                >
                  cancel
                </button>
                <GlassButton
                  type="submit"
                  disabled={loading}
                  style={{
                    flex: 1,
                    padding: '12px',
                    fontSize: '13px',
                    fontWeight: 300,
                  }}
                >
                  {loading ? '·' : 'save'}
                </GlassButton>
              </div>
            </form>
          </GlassCard>
        </motion.div>
      </div>
    </AnimatePresence>
  )
}
