import { useState } from 'react'

export function SpacingScaleDemo() {
  const [base, setBase] = useState<number>(8)
  const steps = [0.5, 1, 1.5, 2, 3, 4]

  return (
    <div className="space">
      <div className="al-demo__controls">
        <label className="control"><span>Unidad base: {base}px</span><input type="range" min={4} max={12} value={base} onChange={(e) => setBase(parseInt(e.target.value))} /></label>
      </div>
      <div className="space__row">
        {steps.map((s) => (
          <div key={s} className="space__item">
            <div className="space__box" style={{ height: base * s }} />
            <span className="space__label">{s}× = {Math.round(base * s)}px</span>
          </div>
        ))}
      </div>
      <p className="al-demo__hint">Usa un sistema 8px (o el que definas) para gaps/paddings coherentes que el plugin traducirá a CSS.</p>
    </div>
  )
}


