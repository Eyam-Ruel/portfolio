import { useTheme } from '../../hooks/useTheme'
import styles from './ThemeToggle.module.css'

export default function ThemeToggle() {
  const { theme, toggleTheme } = useTheme()
  const isDark = theme === 'dark'

  return (
    <button type="button" className={styles.toggle} onClick={toggleTheme} aria-pressed={isDark}>
      <span aria-hidden="true">{isDark ? '☾' : '☀'}</span>
      <span className="visually-hidden">Thème sombre</span>
    </button>
  )
}
