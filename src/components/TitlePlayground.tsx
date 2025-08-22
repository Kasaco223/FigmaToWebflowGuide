import { useState } from 'react'

export function TitlePlayground() {
  const [text, setText] = useState<string>('CREATIVE POWERHOUSE')
  const [size, setSize] = useState<number>(80)
  const [tracking, setTracking] = useState<number>(20) // in thousandths of em
  const [uppercase, setUppercase] = useState<boolean>(true)

  return (
    <div className="titleplay">
      <div className="al-demo__controls">
        <label className="control">
          <span>Título</span>
          <input type="text" value={text} onChange={(e) => setText(e.target.value)} />
        </label>
        <label className="control"><span>Tamaño: {size}px</span><input type="range" min={40} max={160} value={size} onChange={(e) => setSize(parseInt(e.target.value))} /></label>
        <label className="control"><span>Tracking: {tracking} ‰</span><input type="range" min={-40} max={80} value={tracking} onChange={(e) => setTracking(parseInt(e.target.value))} /></label>
        <label className="control" style={{alignItems:'center'}}>
          <input type="checkbox" checked={uppercase} onChange={(e) => setUppercase(e.target.checked)} />
          <span>Mayúsculas</span>
        </label>
      </div>
      <div className="titleplay__canvas">
        <h2
          className="titleplay__title"
          style={{
            fontFamily: 'var(--font-title)',
            fontSize: size,
            letterSpacing: `${tracking/1000}em`,
            textTransform: uppercase ? 'uppercase' as const : 'none',
          }}
        >
          {text}
        </h2>
        <p className="al-demo__hint">Define reglas de títulos para mapear a clases en Webflow (H1–H3).</p>
      </div>
    </div>
  )
}


