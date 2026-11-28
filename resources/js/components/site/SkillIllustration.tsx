import type { ComponentType } from 'react'
import type { SkillIllustrationName } from '../../types/site'
import styles from './SkillIllustration.module.css'

/*
 * Illustrations des groupes de compétences : la mascotte grenouille
 * en situation. SVG inline, couleurs pilotées par les tokens du thème.
 */

// Petite grenouille centrée sur (x, y). `look` décale les pupilles.
function MiniFrog({ x, y, look = [2, 0] }: { x: number; y: number; look?: [number, number] }) {
  const [lx, ly] = look
  return (
    <g transform={`translate(${x} ${y})`}>
      <ellipse className={styles.skin} cx="0" cy="10" rx="24" ry="18" />
      <ellipse className={styles.belly} cx="0" cy="18" rx="13" ry="7" />
      {[-12, 12].map((ex) => (
        <g key={ex}>
          <circle className={styles.skin} cx={ex} cy="-8" r="9.5" />
          <circle className={styles.eyeWhite} cx={ex} cy="-8" r="6.5" />
          <circle className={styles.pupil} cx={ex + lx} cy={-8 + ly} r="3.2" />
        </g>
      ))}
      <circle className={styles.cheek} cx="-15" cy="10" r="3.5" />
      <circle className={styles.cheek} cx="15" cy="10" r="3.5" />
      <path className={styles.mouth} d="M-8 11 Q0 18 8 11" />
    </g>
  )
}

function Ground({ x }: { x: number | string }) {
  return <ellipse className={styles.ground} cx={x} cy="110" rx="27" ry="4" />
}

// Front-end : grenouille peintre devant une fenêtre de navigateur.
function Front() {
  return (
    <>
      <g className={styles.prop}>
        <rect className={styles.paper} x="78" y="14" width="72" height="60" rx="7" />
        <path className={styles.rule} d="M78 25h72" />
        <circle className={styles.accentFill} cx="85" cy="19.5" r="2" />
        <circle className={styles.softFill} cx="91" cy="19.5" r="2" />
        <circle className={styles.softFill} cx="97" cy="19.5" r="2" />
        <rect className={styles.accentFill} x="86" y="33" width="28" height="7" rx="3.5" />
        <rect className={styles.softFill} x="120" y="31" width="22" height="13" rx="3" />
        <rect className={styles.lineFill} x="86" y="47" width="54" height="4" rx="2" />
        <rect className={styles.lineFill} x="86" y="55" width="38" height="4" rx="2" />
        <path className={styles.paint} d="M98 66 q10 -6 20 0 t20 0" />
      </g>
      <Ground x="46" />
      <g className={styles.frog}>
        <MiniFrog x={46} y={86} look={[2.5, -1]} />
        {/* Béret */}
        <ellipse className={styles.inkFill} cx="45" cy="70" rx="14" ry="4.5" transform="rotate(-10 45 70)" />
        <circle className={styles.inkFill} cx="44" cy="65" r="2.2" />
        {/* Bras + pinceau */}
        <path className={styles.arm} d="M66 92 L76 82" />
        <g className={styles.tool}>
          <path className={styles.handle} d="M74 85 L94 60" />
          <ellipse className={styles.accentFill} cx="96" cy="57" rx="3.2" ry="5.5" transform="rotate(40 96 57)" />
        </g>
      </g>
    </>
  )
}

// Back-end : grenouille casquée qui branche un serveur.
function Back() {
  return (
    <>
      <g className={styles.prop}>
        <rect className={styles.paper} x="94" y="12" width="54" height="84" rx="7" />
        {[20, 45, 70].map((y, index) => (
          <g key={y}>
            <rect className={styles.deepFill} x="100" y={y} width="42" height="19" rx="4" />
            <circle className={`${styles.accentFill} ${styles.led}`} cx="107" cy={y + 9.5} r="2.4" style={{ animationDelay: `${index * 300}ms` }} />
            <rect className={styles.lineFill} x="114" y={y + 6} width="22" height="3" rx="1.5" />
            <rect className={styles.lineFill} x="114" y={y + 11} width="14" height="3" rx="1.5" />
          </g>
        ))}
      </g>
      <Ground x="46" />
      <g className={styles.frog}>
        <MiniFrog x={46} y={86} look={[2.5, 0.5]} />
        {/* Casque de chantier */}
        <path className={styles.inkFill} d="M29 74 Q46 52 63 74 Z" />
        <path className={styles.brim} d="M25 74 H67" />
        {/* Bras + câble */}
        <path className={styles.arm} d="M66 94 L78 88" />
        <path className={styles.cable} d="M78 88 C88 100 90 78 100 82" />
        <rect className={styles.inkFill} x="74" y="84" width="8" height="7" rx="2" />
      </g>
    </>
  )
}

// Outils & DevOps : grenouille à la clé, engrenage et branche Git.
function DevOps() {
  return (
    <>
      <g className={styles.prop}>
        <g transform="translate(116 42)">
          <g className={styles.gear}>
            {[0, 45, 90, 135, 180, 225, 270, 315].map((angle) => (
              <rect key={angle} className={styles.deepFill} x="-5" y="-30" width="10" height="11" rx="2.5" transform={`rotate(${angle})`} />
            ))}
            <circle className={styles.deepFill} r="22" />
            <circle className={styles.paper} r="9" />
          </g>
        </g>
        <path className={styles.branch} d="M96 100 H150 M110 100 Q118 84 130 84 H150" />
        {[
          [96, 100],
          [124, 100],
          [150, 100],
          [150, 84],
        ].map(([cx, cy]) => (
          <circle key={`${cx}-${cy}`} className={styles.node} cx={cx} cy={cy} r="4" />
        ))}
      </g>
      <Ground x="46" />
      <g className={styles.frog}>
        <MiniFrog x={46} y={86} look={[2.5, -1.5]} />
        {/* Bandeau */}
        <path className={styles.band} d="M27 72 Q46 66 65 72" />
        {/* Bras + clé */}
        <path className={styles.arm} d="M66 92 L78 82" />
        <g className={styles.tool}>
          <path className={styles.wrench} d="M76 85 L94 62" />
          <circle className={styles.inkFill} cx="96" cy="59" r="6.5" />
          <circle className={styles.paper} cx="98" cy="57" r="3" />
        </g>
      </g>
    </>
  )
}

// Conception : grenouille à lunettes qui dessine un wireframe.
function Design() {
  return (
    <>
      <g className={styles.prop}>
        <rect className={styles.paper} x="80" y="10" width="68" height="74" rx="7" />
        <rect className={styles.wire} x="88" y="18" width="52" height="12" rx="2.5" />
        <rect className={styles.wire} x="88" y="36" width="22" height="22" rx="2.5" />
        <path className={styles.wireLine} d="M88 36 L110 58 M110 36 L88 58" />
        <rect className={styles.lineFill} x="116" y="38" width="24" height="4" rx="2" />
        <rect className={styles.lineFill} x="116" y="46" width="18" height="4" rx="2" />
        <rect className={styles.accentFill} x="116" y="54" width="14" height="5" rx="2.5" />
        <rect className={styles.note} x="126" y="66" width="20" height="18" rx="2" transform="rotate(8 136 75)" />
      </g>
      <Ground x="46" />
      <g className={styles.frog}>
        <MiniFrog x={46} y={86} look={[2.5, -1]} />
        {/* Lunettes */}
        <circle className={styles.glasses} cx="34" cy="78" r="8" />
        <circle className={styles.glasses} cx="58" cy="78" r="8" />
        <path className={styles.glasses} d="M42 78 H50" />
        {/* Bras + crayon */}
        <path className={styles.arm} d="M66 92 L78 82" />
        <g className={styles.tool}>
          <path className={styles.pencil} d="M76 85 L94 62" />
          <path className={styles.inkFill} d="M93 58 L99 55 L97.5 62 Z" />
        </g>
      </g>
    </>
  )
}

const SCENES: Record<SkillIllustrationName, ComponentType> = { front: Front, back: Back, devops: DevOps, design: Design }

export default function SkillIllustration({ name, className = '' }: { name: SkillIllustrationName; className?: string }) {
  const Scene = SCENES[name]
  if (!Scene) return null
  return (
    <svg className={`${styles.art} ${className}`} viewBox="0 0 160 120" aria-hidden="true" focusable="false">
      <Scene />
    </svg>
  )
}
