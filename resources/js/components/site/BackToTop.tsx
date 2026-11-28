import { useScrolled } from '../../hooks/useScrolled'
import styles from './BackToTop.module.css'

// Grenouille flottante qui ramène en haut de page.
export default function BackToTop() {
  const visible = useScrolled(600)

  return (
    <a
      href="#top"
      className={styles.button}
      data-visible={visible}
      aria-label="Revenir en haut de page"
      title="Haut de page"
      tabIndex={visible ? undefined : -1}
    >
      <svg className={styles.frog} viewBox="0 0 64 64" aria-hidden="true" focusable="false">
        <g className={styles.body}>
          <circle className={styles.skin} cx="20" cy="18" r="10" />
          <circle className={styles.skin} cx="44" cy="18" r="10" />
          <circle className={styles.skin} cx="32" cy="38" r="24" />
          <circle className={styles.eye} cx="20" cy="18" r="6.5" />
          <circle className={styles.eye} cx="44" cy="18" r="6.5" />
          <g className={styles.pupils}>
            <circle cx="20" cy="18.5" r="3.2" />
            <circle cx="44" cy="18.5" r="3.2" />
          </g>
          <circle className={styles.cheek} cx="15" cy="38" r="3.5" />
          <circle className={styles.cheek} cx="49" cy="38" r="3.5" />
          <path className={styles.arrow} d="M32 52 V36 M25 42 L32 35 L39 42" />
        </g>
      </svg>
    </a>
  )
}
