import { useEffect, useState } from 'react'

export function MiniResponsive() {
  const getMaxWidth = () => Math.min(1120, Math.floor(window.innerWidth * 0.92))
  const [maxW, setMaxW] = useState<number>(getMaxWidth())
  const [width, setWidth] = useState<number>(Math.min(1200, getMaxWidth()))
  const [cols, setCols] = useState<number>(3)

  useEffect(() => {
    const onResize = () => setMaxW(getMaxWidth())
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [])

  useEffect(() => {
    setWidth((w) => Math.min(w, maxW))
  }, [maxW])
  return (
    <div className="mini">
      <div className="mini__head"><span className="chip">Interacción</span><span className="mini__title">Preview responsive</span></div>
      <div className="controlset" style={{alignItems:'center'}}>
        <div className="control"><span>Presets</span>
          <div className="segmented">
            <button className="segmented__btn" onClick={()=>setWidth(375)}>375</button>
            <button className="segmented__btn" onClick={()=>setWidth(768)}>768</button>
            <button className="segmented__btn" onClick={()=>setWidth(1200)}>1200</button>
          </div>
        </div>
        <label className="control"><span>Ancho: {width}px</span><input style={{width:'100%'}} type="range" min={320} max={maxW} value={width} onChange={(e)=>setWidth(Math.min(parseInt(e.target.value), maxW))} /></label>
        <label className="control"><span>Columnas: {cols}</span><input type="range" min={1} max={4} value={cols} onChange={(e)=>setCols(parseInt(e.target.value))} /></label>
      </div>
      <div className="mini__canvas" style={{ width, maxWidth: maxW, margin:'0 auto', borderRadius:12, padding:12, display:'grid', gap:8, gridTemplateColumns:`repeat(${cols}, 1fr)` }}>
        <div style={{ height:80, background:'#111', border:'1px solid #222', borderRadius:10 }} />
        <div style={{ height:80, background:'#111', border:'1px solid #222', borderRadius:10 }} />
        <div style={{ height:80, background:'#111', border:'1px solid #222', borderRadius:10 }} />
        <div style={{ height:80, background:'#111', border:'1px solid #222', borderRadius:10 }} />
      </div>
      <div className="mini__legend">
        <div><span>Width</span> → container width por breakpoint</div>
        <div><span>Columnas</span> → grid-template-columns</div>
      </div>
    </div>
  )
}


