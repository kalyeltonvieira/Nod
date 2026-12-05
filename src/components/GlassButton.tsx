import { motion, type HTMLMotionProps } from 'framer-motion'
import type { ReactNode } from 'react'

interface GlassButtonProps extends Omit<HTMLMotionProps<'button'>, 'children'> {
  children: ReactNode
  disabled?: boolean
  className?: string
}

export function GlassButton({
  children,
  disabled = false,
  className = '',
  onClick,
  ...motionProps
}: GlassButtonProps) {
  return (
    <motion.button
      className={`glass-btn ${className}`}
      disabled={disabled}
      onClick={onClick}
      whileHover={disabled ? {} : {
        scale: 1.02,
        transition: { type: 'spring', stiffness: 400, damping: 20 },
      }}
      whileTap={disabled ? {} : {
        scale: 0.94,
        transition: { type: 'spring', stiffness: 500, damping: 25 },
      }}
      style={{
        opacity: disabled ? 0.4 : 1,
        cursor:  disabled ? 'not-allowed' : 'pointer',
      }}
      {...motionProps}
    >
      {children}
    </motion.button>
  )
}
