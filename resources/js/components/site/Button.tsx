import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react'
import Icon, { type IconName } from './Icon'
import styles from './Button.module.css'

interface CommonProps {
  variant?: 'primary' | 'neu'
  size?: 'md' | 'sm'
  icon?: IconName
  className?: string
  children: ReactNode
}

type ButtonProps = CommonProps &
  (({ href: string } & AnchorHTMLAttributes<HTMLAnchorElement>) | ({ href?: undefined } & ButtonHTMLAttributes<HTMLButtonElement>))

/*
 * Bouton ou lien stylé.
 * variant : "primary" (aplat vert) | "neu" (relief neumorphique)
 */
export default function Button({ variant = 'primary', size = 'md', icon, children, className = '', ...props }: ButtonProps) {
  const classes = [styles.button, styles[variant], styles[size], className].filter(Boolean).join(' ')
  const content = (
    <>
      <span>{children}</span>
      {icon && <Icon name={icon} size={18} className={styles.icon} />}
    </>
  )

  if (props.href !== undefined) {
    return (
      <a className={classes} {...(props as AnchorHTMLAttributes<HTMLAnchorElement>)}>
        {content}
      </a>
    )
  }
  return (
    <button type="button" className={classes} {...(props as ButtonHTMLAttributes<HTMLButtonElement>)}>
      {content}
    </button>
  )
}
