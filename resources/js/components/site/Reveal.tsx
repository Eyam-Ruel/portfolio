import { useCallback, type CSSProperties, type ElementType, type ReactNode, type Ref } from 'react'
import { useReveal } from '../../hooks/useReveal'

type RevealProps = {
  as?: ElementType
  ref?: Ref<HTMLElement>
  /** Délai de l'animation d'entrée, en millisecondes. */
  delay?: number
  className?: string
  style?: CSSProperties
  children?: ReactNode
} & Record<string, unknown>

// Enveloppe un élément pour l'animer à son entrée dans l'écran.
export default function Reveal({ as: Tag = 'div', ref, delay = 0, className = '', style, children, ...props }: RevealProps) {
  const revealRef = useReveal<HTMLElement>()

  // Combine la ref interne et une éventuelle ref passée par le parent.
  const setRef = useCallback(
    (node: HTMLElement | null) => {
      revealRef.current = node
      if (typeof ref === 'function') ref(node)
      else if (ref) ref.current = node
    },
    [ref, revealRef],
  )

  return (
    <Tag
      ref={setRef}
      className={`reveal ${className}`.trim()}
      style={delay ? ({ ...style, '--reveal-delay': `${delay}ms` } as CSSProperties) : style}
      {...props}
    >
      {children}
    </Tag>
  )
}
