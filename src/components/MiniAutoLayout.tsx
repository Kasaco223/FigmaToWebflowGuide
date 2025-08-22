import { useState } from 'react'

export function MiniAutoLayout() {
  const [dir, setDir] = useState<'row'|'column'>('row')
  const [gap, setGap] = useState<number>(12)
  const [align, setAlign] = useState<'start'|'center'|'end'|'stretch'>('start')
  const [pad, setPad] = useState<number>(8)
  return (
    <div className="mini">
      <div className="mini__head"><span className="chip">Interacción</span><span className="mini__title">Auto Layout → Flexbox</span></div>
      <div className="controlset">
        <div className="control"><span>Dirección</span>
          <div className="segmented">
            <button onClick={()=>setDir('row')} className={`segmented__btn ${dir==='row'?'is-active':''}`}>Fila</button>
            <button onClick={()=>setDir('column')} className={`segmented__btn ${dir==='column'?'is-active':''}`}>Columna</button>
          </div>
        </div>
        <label className="control"><span>Gap: {gap}px</span><input type="range" min={0} max={40} value={gap} onChange={(e)=>setGap(parseInt(e.target.value))} /></label>
        <label className="control"><span>Padding: {pad}px</span><input type="range" min={0} max={40} value={pad} onChange={(e)=>setPad(parseInt(e.target.value))} step={1} /></label>
        <div className="control"><span>Alineación</span>
          <div className="segmented">
            <button onClick={()=>setAlign('start')} className={`segmented__btn ${align==='start'?'is-active':''}`}>Start</button>
            <button onClick={()=>setAlign('center')} className={`segmented__btn ${align==='center'?'is-active':''}`}>Center</button>
            <button onClick={()=>setAlign('end')} className={`segmented__btn ${align==='end'?'is-active':''}`}>End</button>
            <button onClick={()=>setAlign('stretch')} className={`segmented__btn ${align==='stretch'?'is-active':''}`}>Stretch</button>
          </div>
        </div>
      </div>
      <div className="mini__canvas" style={{ display:'flex', flexDirection:dir, gap, padding:pad, alignItems: align==='stretch'? 'stretch' : align, justifyContent: align==='start' ? 'flex-start' : align==='end' ? 'flex-end' : align, background:'#000', minHeight:60, width:'100%' }}>
        <div style={{ 
          background:'#fff', 
          width: dir==='row' ? Math.max(20, Math.floor((100-pad*2-gap*2)/3)) : 40, 
          height:align==='stretch'? '100%':24, 
          borderRadius:8, 
          transition:'all 0.2s ease' 
        }} />
        <div style={{ 
          background:'#fff', 
          width: dir==='row' ? Math.max(30, Math.floor((100-pad*2-gap*2)/3)) : 60, 
          height:align==='stretch'? '100%':24, 
          borderRadius:8, 
          opacity:.85, 
          transition:'all 0.2s ease' 
        }} />
        <div style={{ 
          background:'#fff', 
          width: dir==='row' ? Math.max(40, Math.floor((100-pad*2-gap*2)/3)) : 80, 
          height:align==='stretch'? '100%':24, 
          borderRadius:8, 
          opacity:.7, 
          transition:'all 0.2s ease' 
        }} />
      </div>
      <div className="mini__legend">
        <div><span>Dirección</span> → flex-direction</div>
        <div><span>Gap</span> → gap</div>
        <div><span>Padding</span> → padding</div>
        <div><span>Alineación</span> → align-items / justify-content</div>
      </div>
    </div>
  )
}


