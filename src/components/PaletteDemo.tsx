import { useState } from 'react'

type Swatch = { name: string; value: string }

const DEFAULTS: Swatch[] = [
  { name: 'Primary', value: '#ffffff' },
  { name: 'Accent', value: '#8cf0ff' },
  { name: 'Muted', value: '#9aa3b5' },
  { name: 'Surface', value: '#111217' },
]

export function PaletteDemo() {
  const [swatches, setSwatches] = useState<Swatch[]>(DEFAULTS)
  const update = (idx: number, value: string) => {
    setSwatches(s => s.map((w, i) => (i === idx ? { ...w, value } : w)))
  }
  return (
    <div className="palette" style={{ marginTop: 16 }}>
      <div className="palette__grid" style={{ gap: 24 }}>
        {swatches.map((s, i) => (
          <div className="palette__item" key={s.name} style={{ borderColor: 'var(--border)' }}>
            <div className="palette__swatch" style={{ background: s.value }} />
            <div className="palette__meta">
              <strong>{s.name}</strong>
              <div className="palette__inputs">
                <input className="palette__input" value={s.value} onChange={(e) => update(i, e.target.value)} />
                <input className="palette__picker" type="color" value={s.value} onChange={(e) => update(i, e.target.value)} />
              </div>
            </div>
          </div>
        ))}
      </div>
      <p className="al-demo__hint">Convierte estos colores en estilos/variables. En Webflow, usa Variables y clases utilitarias.</p>
    </div>
  )
}


