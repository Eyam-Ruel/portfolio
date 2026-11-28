import styles from './Logo.module.css'

// Logo : tête de grenouille (reprend la mascotte) + nom en Bricolage.
export default function Logo() {
  return (
    <span className={styles.logo}>
      <svg className={styles.mark} viewBox="0 0 40 40" aria-hidden="true" focusable="false">
        <rect className={styles.tile} width="40" height="40" rx="12" />
        <circle className={styles.eye} cx="13" cy="16" r="6" />
        <circle className={styles.eye} cx="27" cy="16" r="6" />
        <circle className={styles.pupil} cx="14" cy="16.5" r="3" />
        <circle className={styles.pupil} cx="28" cy="16.5" r="3" />
        <path className={styles.smile} d="M12 26 Q20 32 28 26" />
      </svg>
      <span className={styles.word}>
        Eyam<span className={styles.dot}>.</span>
      </span>
    </span>
  )
}
