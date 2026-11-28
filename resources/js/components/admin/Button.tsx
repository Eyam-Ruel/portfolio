import { Link } from '@inertiajs/react'
import type { ButtonHTMLAttributes, ReactNode } from 'react'
import styles from './Button.module.css'

type Variant = 'primary' | 'neu' | 'danger' | 'ghost'

interface CommonProps {
  variant?: Variant
  size?: 'md' | 'sm'
  children: ReactNode
}

type ButtonProps = CommonProps &
  (({ href: string } & { className?: string }) | ({ href?: undefined } & ButtonHTMLAttributes<HTMLButtonElement>))

/**
 * Bouton de l'administration, ou lien Inertia stylé en bouton quand `href` est fourni.
 * variant : primary (aplat vert), neu (relief), danger (suppression), ghost (discret).
 */
export default function Button({ variant = 'primary', size = 'md', children, ...props }: ButtonProps) {
  const className = [styles.button, styles[variant], styles[size], props.className].filter(Boolean).join(' ')

  if (props.href !== undefined) {
    return (
      <Link href={props.href} className={className}>
        {children}
      </Link>
    )
  }

  const { href: _href, className: _className, type = 'button', ...buttonProps } = props

  return (
    <button type={type} className={className} {...buttonProps}>
      {children}
    </button>
  )
}
