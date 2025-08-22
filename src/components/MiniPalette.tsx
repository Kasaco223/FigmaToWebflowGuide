import { useState } from 'react'

export function MiniPalette() {
  const [primary, setPrimary] = useState('#ffffff')
  const [accent, setAccent] = useState('#ffffff')
  const [surface, setSurface] = useState('#000000')
  return (
    <div className="mini">
      <div className="mini__head"><span className="chip">Interacción</span><span className="mini__title">Variables de color</span></div>
      <div className="controlset">
        <label className="control"><span>--primary</span><input type="color" value={primary} onChange={(e)=>setPrimary(e.target.value)} /></label>
        <label className="control"><span>--accent</span><input type="color" value={accent} onChange={(e)=>setAccent(e.target.value)} /></label>
        <label className="control"><span>--surface</span><input type="color" value={surface} onChange={(e)=>setSurface(e.target.value)} /></label>
      </div>
      <div className="mini__canvas" style={{ display:'grid', gap:8, gridTemplateColumns:'repeat(3, minmax(0, 1fr))' }}>
        <div style={{ height:40, background:primary, borderRadius:10 }} />
        <div style={{ height:40, background:accent, borderRadius:10, opacity:.8 }} />
        <div style={{ height:40, background:surface, borderRadius:10, border:'1px solid #222' }} />
      </div>
      <div className="mini__legend">
        <div><span>Variables Figma</span> → aplica a Fill/Stroke/Text</div>
        <div><span>Webflow</span> → Variables o clases utilitarias</div>
        <div><span>Semántica</span> → evita hex locales en capas</div>
      </div>
    </div>
  )
}


