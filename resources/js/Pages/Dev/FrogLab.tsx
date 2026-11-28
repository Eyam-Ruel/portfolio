import { Head } from '@inertiajs/react'
import { useState, type CSSProperties } from 'react'
import FrogSprite, { FROG_POSES, type FrogPose } from '../../components/site/frog/FrogSprite'

// Banc d'essai des poses de la mascotte (route disponible uniquement en local).
export default function FrogLab() {
  const [pose, setPose] = useState<FrogPose>('sit')
  const [angle, setAngle] = useState(-30)
  const [length, setLength] = useState(90)

  return (
    <main style={{ padding: '2rem', display: 'grid', gap: '2rem' }}>
      <Head title="Frog lab" />
      <section style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(9rem, 1fr))', gap: '1rem' }}>
        {FROG_POSES.map((name) => (
          <figure key={name} style={{ display: 'grid', justifyItems: 'center', gap: '0.5rem' }}>
            <div style={{ width: '8rem', borderBottom: '2px solid var(--border)' }}>
              <FrogSprite pose={name} />
            </div>
            <figcaption>{name}</figcaption>
          </figure>
        ))}
      </section>

      <section style={{ display: 'grid', gap: '1rem', justifyItems: 'start' }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
          {FROG_POSES.map((name) => (
            <button key={name} type="button" aria-pressed={pose === name} onClick={() => setPose(name)}>
              {name}
            </button>
          ))}
        </div>
        <label>
          Angle langue {angle}°
          <input type="range" min="-180" max="0" value={angle} onChange={(e) => setAngle(+e.target.value)} />
        </label>
        <label>
          Longueur langue {length}
          <input type="range" min="20" max="300" value={length} onChange={(e) => setLength(+e.target.value)} />
        </label>
        <div style={{ width: '16rem', borderBottom: '2px solid var(--border)' }}>
          <FrogSprite pose={pose} style={{ '--tongue-angle': `${angle}deg`, '--tongue-length': length } as CSSProperties} />
        </div>
      </section>
    </main>
  )
}
