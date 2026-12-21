import { useEffect, useState } from 'react'
import { asset } from '../asset'

type Theme = 'day' | 'night'

function SunIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="12" cy="12" r="3.2" fill="none" stroke="currentColor" strokeWidth="1.5" />
      <path
        d="M12 3.4v2M12 18.6v2M3.4 12h2M18.6 12h2M6.1 6.1l1.4 1.4M16.5 16.5l1.4 1.4M17.9 6.1l-1.4 1.4M7.5 16.5l-1.4 1.4"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  )
}

function MoonIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path
        d="M15.6 3.7A8.15 8.15 0 1 0 20.4 14 6.35 6.35 0 0 1 15.6 3.7Z"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export function Logo({ className = 'logo' }: { className?: string }) {
  return (
    <span className={className}>
      <img className="logo-day" src={asset('images/logo-day.png')} alt="" />
      <img className="logo-night" src={asset('images/logo-night.png')} alt="" />
    </span>
  )
}

export function ThemeToggle() {
  const [theme, setTheme] = useState<Theme>(() =>
    document.documentElement.dataset.theme === 'day' ? 'day' : 'night',
  )

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    try {
      localStorage.setItem('swastik-theme', theme)
    } catch {
      /* Storage can be blocked in private browsing. The theme still applies. */
    }
    document
      .querySelector('meta[name="theme-color"]')
      ?.setAttribute('content', theme === 'day' ? '#EFECE6' : '#111110')
  }, [theme])

  const day = theme === 'day'

  return (
    <button
      className="theme-toggle"
      type="button"
      aria-pressed={day}
      aria-label={day ? 'Switch to night theme' : 'Switch to day theme'}
      onClick={() => {
        const next: Theme = day ? 'night' : 'day'
        document.documentElement.dataset.theme = next
        setTheme(next)
      }}
    >
      <span className="theme-icon theme-icon-sun">
        <SunIcon />
      </span>
      <span className="theme-icon theme-icon-moon">
        <MoonIcon />
      </span>
    </button>
  )
}
