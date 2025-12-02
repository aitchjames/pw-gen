import { useEffect, useState, useCallback } from 'react'
import type { ThemeMode } from '@/lib/constants'
import { getInitialTheme, setTheme } from '@/lib/utils/theme'

/**
 * Custom hook for theme management
 * Handles theme state, localStorage persistence, and system preference detection
 * 
 * @returns Theme state and toggle function
 */
export function useTheme() {
  const [theme, setThemeState] = useState<ThemeMode>(() => {
    // Initialize with system preference or saved preference
    if (typeof window !== 'undefined') {
      return getInitialTheme()
    }
    return 'dark'
  })

  const [isMounted, setIsMounted] = useState(false)

  // Apply initial theme on mount
  useEffect(() => {
    setIsMounted(true)
    const initialTheme = getInitialTheme()
    setThemeState(initialTheme)
    setTheme(initialTheme)
  }, [])

  // Listen for system theme changes (only if no manual preference is set)
  useEffect(() => {
    if (!isMounted) return

    const mediaQuery = window.matchMedia('(prefers-color-scheme: light)')
    const hasManualPreference = localStorage.getItem('theme') !== null

    const handleChange = (e: MediaQueryListEvent) => {
      if (!hasManualPreference) {
        const newTheme: ThemeMode = e.matches ? 'light' : 'dark'
        setThemeState(newTheme)
        setTheme(newTheme)
      }
    }

    mediaQuery.addEventListener('change', handleChange)
    return () => mediaQuery.removeEventListener('change', handleChange)
  }, [isMounted])

  const toggleTheme = useCallback(() => {
    setThemeState((prev) => {
      const newTheme: ThemeMode = prev === 'light' ? 'dark' : 'light'
      setTheme(newTheme)
      return newTheme
    })
  }, [])

  return {
    theme,
    isDarkMode: theme === 'dark',
    toggleTheme,
    isMounted,
  }
}

