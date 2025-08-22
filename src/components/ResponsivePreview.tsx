import { useState } from 'react'

export function ResponsivePreview({ children }: { children?: React.ReactNode }) {
  const [width, setWidth] = useState<number>(1200)
  return (
    <div className="resp">
      <div className="resp__controls">
        <label className="control">
          <span>Ancho: {Math.round(width)}px</span>
          <input type="range" min={320} max={1440} value={width} onChange={(e) => setWidth(parseInt(e.target.value))} />
        </label>
        <div className="resp__presets">
          <button className="button" onClick={() => setWidth(375)}>Móvil (375)</button>
          <button className="button" onClick={() => setWidth(768)}>Tablet (768)</button>
          <button className="button" onClick={() => setWidth(1200)}>Desktop (1200)</button>
        </div>
      </div>
      <div className="resp__frame" style={{ width }}>
        {children ?? (
          <div className="resp__sample">
            <div className="resp__header">Header</div>
            <div className="resp__grid">
              <div className="resp__card" />
              <div className="resp__card" />
              <div className="resp__card" />
            </div>
          </div>
        )}
      </div>
      <p className="al-demo__hint">Usa esto para validar el comportamiento responsive tras la importación en Webflow.</p>
    </div>
  )
}


