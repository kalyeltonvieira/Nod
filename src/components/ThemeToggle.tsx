import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'

export type Theme = 'frost' | 'dusk' | 'dawn' | 'obsidian'

const THEMES: { id: Theme; name: string; color: string }[] = [
  { id: 'frost',    name: 'Frost',    color: 'rgba(200, 190, 180, 0.7)' },
  { id: 'dusk',     name: 'Dusk',     color: 'rgba(120, 100, 200, 0.7)' },
  { id: 'dawn',     name: 'Dawn',     color: 'rgba(210, 140, 120, 0.7)' },
  { id: 'obsidian', name: 'Obsidian', color: 'rgba(80, 80, 90, 0.7)' },
]

export function ThemeToggle() {
  const [currentTheme, setCurrentTheme] = useState<Theme>(() => {
    return (localStorage.getItem('nod_theme') as Theme) || 'frost'
  })

  useEffect(() => {
    document.body.classList.remove('theme-frost', 'theme-dusk', 'theme-dawn', 'theme-obsidian')
    document.body.classList.add(`theme-${currentTheme}`)
    localStorage.setItem('nod_theme', currentTheme)
  }, [currentTheme])

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 1, duration: 1 }}
      style={{
        position: 'fixed',
        bottom: '28px',
        right: '28px',
        zIndex: 99,
        display: 'flex',
        alignItems: 'center',
        gap: '8px',
        background: 'rgba(255, 255, 255, 0.05)',
        backdropFilter: 'blur(16px)',
        WebkitBackdropFilter: 'blur(16px)',
        border: '1px solid rgba(255, 255, 255, 0.10)',
        borderRadius: '20px',
        padding: '6px 12px',
        boxShadow: '0 4px 16px rgba(0,0,0,0.25)',
      }}
    >
      {THEMES.map(t => {
        const isActive = currentTheme === t.id
        return (
          <button
            key={t.id}
            title={`Theme: ${t.name}`}
            onClick={() => setCurrentTheme(t.id)}
            style={{
              width: isActive ? '12px' : '8px',
              height: isActive ? '12px' : '8px',
              borderRadius: '50%',
              background: t.color,
              border: 'none',
              cursor: 'pointer',
              opacity: isActive ? 1 : 0.4,
              transition: 'all 0.3s cubic-bezier(0.34, 1.56, 0.64, 1)',
              boxShadow: isActive ? `0 0 10px ${t.color}` : 'none',
            }}
          />
        )
      })}
    </motion.div>
  )
}
