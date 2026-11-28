import { useTheme } from '../../hooks/useTheme'
import Icon from './Icon'
import styles from './ThemeToggle.module.css'

export default function ThemeToggle() {
  const { theme, toggleTheme } = useTheme()
  const dark = theme === 'dark'

  return (
    <button
      type="button"
      className={styles.toggle}
      onClick={toggleTheme}
      aria-pressed={dark}
      aria-label="Thème sombre"
      data-dark={dark}
    >
      <span className={styles.track} aria-hidden="true">
        <span className={styles.thumb}>
          <Icon name={dark ? 'moon' : 'sun'} size={14} />
        </span>
      </span>
    </button>
  )
}
