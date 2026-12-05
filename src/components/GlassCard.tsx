import { useState, type MouseEvent } from 'react'
import { motion, type HTMLMotionProps } from 'framer-motion'
import type { ReactNode } from 'react'

interface GlassCardProps extends Omit<HTMLMotionProps<'div'>, 'children'> {
  children: ReactNode
  variant?: 'default' | 'frosted' | 'clear'
  className?: string
  enableSpecular?: boolean
}

export function GlassCard({
  children,
  variant = 'default',
  className = '',
  enableSpecular = true,
  onMouseMove,
  onMouseLeave,
  style,
  ...motionProps
}: GlassCardProps) {
  const [mousePos, setMousePos] = useState<{ x: number; y: number; opacity: number }>({
    x: 50,
    y: 50,
    opacity: 0,
  })

  const variantClass = {
    default: 'glass',
    frosted: 'glass-frosted',
    clear:   'glass-clear',
  }[variant]

  function handleMouseMove(e: MouseEvent<HTMLDivElement>) {
    if (enableSpecular) {
      const rect = e.currentTarget.getBoundingClientRect()
      const x = ((e.clientX - rect.left) / rect.width) * 100
      const y = ((e.clientY - rect.top) / rect.height) * 100
      setMousePos({ x, y, opacity: 1 })
    }
    if (onMouseMove) onMouseMove(e)
  }

  function handleMouseLeave(e: MouseEvent<HTMLDivElement>) {
    if (enableSpecular) {
      setMousePos(prev => ({ ...prev, opacity: 0 }))
    }
    if (onMouseLeave) onMouseLeave(e)
  }

  return (
    <motion.div
      className={`${variantClass} ${className}`}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        position: 'relative',
        overflow: 'hidden',
        ...style,
      }}
      {...motionProps}
    >
      {/* Specular Light Reflection Overlay */}
      {enableSpecular && (
        <div
          aria-hidden
          style={{
            position: 'absolute',
            inset: 0,
            pointerEvents: 'none',
            borderRadius: 'inherit',
            background: `radial-gradient(400px circle at ${mousePos.x}% ${mousePos.y}%, rgba(255, 255, 255, 0.12), transparent 80%)`,
            opacity: mousePos.opacity,
            transition: 'opacity 0.4s ease',
            zIndex: 1,
          }}
        />
      )}
      <div style={{ position: 'relative', zIndex: 2 }}>
        {children}
      </div>
    </motion.div>
  )
}
