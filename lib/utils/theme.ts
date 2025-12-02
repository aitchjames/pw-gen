import { THEME_STORAGE_KEY } from '@/lib/constants'
import type { ThemeMode } from '@/lib/constants'

/**
 * Applies theme classes to document root
 */
function applyTheme(theme: ThemeMode): void {
  if (typeof document === 'undefined') return

  if (theme === 'light') {
    document.documentElement.classList.remove('dark-mode')
    document.documentElement.classList.add('light-mode')
  } else {
    document.documentElement.classList.remove('light-mode')
    document.documentElement.classList.add('dark-mode')
  }
}

/**
 * Gets the initial theme from localStorage or system preference
 */
export function getInitialTheme(): ThemeMode {
  if (typeof window === 'undefined') return 'dark'

  const savedTheme = localStorage.getItem(THEME_STORAGE_KEY) as ThemeMode | null

  if (savedTheme === 'light' || savedTheme === 'dark') {
    return savedTheme
  }

  const prefersLight = window.matchMedia('(prefers-color-scheme: light)').matches
  return prefersLight ? 'light' : 'dark'
}

/**
 * Saves theme preference to localStorage
 */
export function saveTheme(theme: ThemeMode): void {
  if (typeof window === 'undefined') return
  localStorage.setItem(THEME_STORAGE_KEY, theme)
}

/**
 * Applies and saves theme
 */
export function setTheme(theme: ThemeMode): void {
  applyTheme(theme)
  saveTheme(theme)
}

