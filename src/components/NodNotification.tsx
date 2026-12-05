import { motion, AnimatePresence } from 'framer-motion'

interface NodNotificationProps {
  show: boolean
}

export function NodNotification({ show }: NodNotificationProps) {
  return (
    <AnimatePresence>
      {show && (
        <motion.div
          key="nod-notification"
          initial={{
            opacity: 0,
            y: -24,
            scale: 0.92,
            filter: 'blur(8px)',
          }}
          animate={{
            opacity: 1,
            y: 0,
            scale: 1,
            filter: 'blur(0px)',
          }}
          exit={{
            opacity: 0,
            y: -16,
            scale: 0.95,
            filter: 'blur(6px)',
          }}
          transition={{
            type: 'spring',
            stiffness: 340,
            damping: 26,
            mass: 0.8,
          }}
          style={{
            position: 'fixed',
            top: '32px',
            left: '50%',
            transform: 'translateX(-50%)',
            zIndex: 9999,
          }}
        >
          <div
            style={{
              background: 'rgba(255, 255, 255, 0.10)',
              backdropFilter: 'blur(28px) saturate(200%)',
              WebkitBackdropFilter: 'blur(28px) saturate(200%)',
              border: '1px solid rgba(255, 255, 255, 0.18)',
              borderRadius: '20px',
              padding: '20px 32px',
              boxShadow: `
                0 8px 32px rgba(0,0,0,0.40),
                0 1px 0 rgba(255,255,255,0.25) inset,
                0 -1px 0 rgba(0,0,0,0.15) inset
              `,
              textAlign: 'center',
              whiteSpace: 'nowrap',
            }}
          >
            <p
              style={{
                fontFamily: 'var(--font-sans)',
                fontSize: '15px',
                fontWeight: 300,
                color: 'rgba(255, 255, 255, 0.90)',
                letterSpacing: '0.01em',
                lineHeight: 1.5,
              }}
            >
              someone nodded
              <br />
              <span style={{ color: 'rgba(255,255,255,0.55)', fontSize: '13px', fontWeight: 300 }}>
                at you
              </span>
            </p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
