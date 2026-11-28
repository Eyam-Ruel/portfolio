import type { ReactNode } from 'react'
import Reveal from './Reveal'
import styles from './SectionHeading.module.css'

type SectionHeadingProps = {
  id: string
  eyebrow: string
  title: string
  children?: ReactNode
} & Record<`data-${string}`, string>

export default function SectionHeading({ id, eyebrow, title, children, ...props }: SectionHeadingProps) {
  return (
    <Reveal as="header" className={styles.heading} {...props}>
      <p className={styles.eyebrow}>{eyebrow}</p>
      <h2 id={id} className={styles.title}>
        {title}
      </h2>
      {children && <p className={styles.lead}>{children}</p>}
    </Reveal>
  )
}
