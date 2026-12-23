import { useCallback, useEffect, useState } from 'react'
import type { ThemeMode } from '../data/archives'

const MODE_KEY = 'rl_mode'

function readInitialMode(): ThemeMode {
  const fromDom = document.documentElement.dataset.rhineMode
  if (fromDom === 'light' || fromDom === 'dark') return fromDom
  try {
    const saved = localStorage.getItem(MODE_KEY)
    if (saved === 'light' || saved === 'dark') return saved
  } catch {
    /* ignore storage errors */
  }
  return 'light'
}

function applyModeToDom(next: ThemeMode) {
  document.documentElement.dataset.rhineMode = next
  document.documentElement.dataset.rhineTheme = 'corporate'
  try {
    localStorage.setItem(MODE_KEY, next)
  } catch {
    /* ignore */
  }
}

export function useRhineTheme() {
  const [mode, setMode] = useState<ThemeMode>(readInitialMode)

  useEffect(() => {
    applyModeToDom(mode)
  }, [mode])

  const toggleMode = useCallback(() => {
    const next: ThemeMode = document.documentElement.dataset.rhineMode === 'dark' ? 'light' : 'dark'
    applyModeToDom(next)
    setMode(next)
  }, [])

  return { mode, toggleMode }
}
