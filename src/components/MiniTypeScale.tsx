import { useState } from 'react'

export function MiniTypeScale() {
  const [base, setBase] = useState(16)
  const [ratio, setRatio] = useState(1.25)
  const [upper, setUpper] = useState(true)
  const [track, setTrack] = useState(10)
  const size = (steps:number) => Math.round(base * Math.pow(ratio, steps))
  return (
    <div className="mini">
      <div className="mini__head"><span className="chip">Interacción</span><span className="mini__title">Escala tipográfica</span></div>
      <div className="controlset">
        <label className="control"><span>Base {base}px</span><input type="range" min={14} max={20} value={base} onChange={(e)=>setBase(parseInt(e.target.value))} /></label>
        <label className="control"><span>Ratio {ratio.toFixed(2)}</span><input type="range" min={1.15} max={1.35} step={0.01} value={ratio} onChange={(e)=>setRatio(parseFloat(e.target.value))} /></label>
        <label className="control control--row"><input type="checkbox" checked={upper} onChange={(e)=>setUpper(e.target.checked)} /><span>Mayúsculas</span></label>
        <label className="control"><span>Tracking {track}‰</span><input type="range" min={-20} max={60} value={track} onChange={(e)=>setTrack(parseInt(e.target.value))} /></label>
      </div>
      <div className="mini__canvas">
        <div style={{ fontSize:size(4), fontFamily:'var(--font-title)', textTransform: upper?'uppercase':'none', letterSpacing: `${track/1000}em` }}>H1 Título</div>
        <div style={{ fontSize:size(3), fontFamily:'var(--font-title)', textTransform: upper?'uppercase':'none', letterSpacing: `${track/1000}em` }}>H2 Título</div>
        <div style={{ fontSize:size(2), fontFamily:'var(--font-title)', textTransform: upper?'uppercase':'none', letterSpacing: `${track/1000}em` }}>H3 Subtítulo</div>
        <div style={{ fontSize:base, opacity:.9 }}>Párrafo base</div>
      </div>
      <div className="mini__legend">
        <div><span>Base</span> → font-size raíz</div>
        <div><span>Ratio</span> → escala modular</div>
        <div><span>Mayúsculas</span> → text-transform</div>
        <div><span>Tracking</span> → letter-spacing</div>
      </div>
    </div>
  )
}


