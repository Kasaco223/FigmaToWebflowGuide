import { useState } from 'react'

type Variant = 'primary' | 'secondary' | 'ghost'
type Size = 'sm' | 'md' | 'lg'

export function ComponentVariantDemo() {
  const [variant, setVariant] = useState<Variant>('primary')
  const [size, setSize] = useState<Size>('md')
  const [disabled, setDisabled] = useState<boolean>(false)

  const cls = ['cvd__btn', `is-${variant}`, `is-${size}`, disabled ? 'is-disabled' : ''].join(' ')

  return (
    <div className="cvd">
      <div className="al-demo__controls">
        <label className="control">
          <span>Variante</span>
          <div className="segmented">
            {(['primary','secondary','ghost'] as Variant[]).map(v => (
              <button key={v} className={`segmented__btn ${variant===v?'is-active':''}`} onClick={() => setVariant(v)}>{v}</button>
            ))}
          </div>
        </label>
        <label className="control">
          <span>Tamaño</span>
          <div className="segmented">
            {(['sm','md','lg'] as Size[]).map(s => (
              <button key={s} className={`segmented__btn ${size===s?'is-active':''}`} onClick={() => setSize(s)}>{s}</button>
            ))}
          </div>
        </label>
        <label className="control" style={{alignItems:'center'}}>
          <input type="checkbox" checked={disabled} onChange={(e)=>setDisabled(e.target.checked)} />
          <span>Disabled</span>
        </label>
      </div>

      <div className="cvd__preview">
        <button className={cls} disabled={disabled}>Botón</button>
      </div>
      <p className="al-demo__hint">Modela variantes y tamaños como propiedades en Figma y mapea a clases en Webflow.</p>
    </div>
  )
}


