import type { Ref } from 'react'
import styles from './Fly.module.css'

export default function Fly({ ref }: { ref?: Ref<HTMLDivElement> }) {
  return (
    <div ref={ref} className={styles.fly} aria-hidden="true">
      <svg viewBox="0 0 24 24" className={styles.buzz}>
        <ellipse className={styles.wing} cx="7" cy="8" rx="6" ry="4" />
        <ellipse className={styles.wing} cx="17" cy="8" rx="6" ry="4" />
        <ellipse className={styles.body} cx="12" cy="14" rx="5" ry="6" />
      </svg>
    </div>
  )
}
