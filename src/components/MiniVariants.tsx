import { useState } from 'react'

export function MiniVariants() {
  const [variant, setVariant] = useState<'solid'|'ghost'>('solid')
  const [size, setSize] = useState<'sm'|'md'|'lg'>('md')
  const [disabled, setDisabled] = useState(false)
  return (
    <div className="mini">
      <div className="mini__head"><span className="chip">Interacción</span><span className="mini__title">Variantes de botón</span></div>
      <div className="controlset">
        <div className="control"><span>Estilo</span>
          <div className="segmented">
            <button onClick={()=>setVariant('solid')} className={`segmented__btn ${variant==='solid'?'is-active':''}`}>Solid</button>
            <button onClick={()=>setVariant('ghost')} className={`segmented__btn ${variant==='ghost'?'is-active':''}`}>Ghost</button>
          </div>
        </div>
        <div className="control"><span>Tamaño</span>
          <div className="segmented">
            <button onClick={()=>setSize('sm')} className={`segmented__btn ${size==='sm'?'is-active':''}`}>sm</button>
            <button onClick={()=>setSize('md')} className={`segmented__btn ${size==='md'?'is-active':''}`}>md</button>
            <button onClick={()=>setSize('lg')} className={`segmented__btn ${size==='lg'?'is-active':''}`}>lg</button>
          </div>
        </div>
        <label className="control control--row"><input type="checkbox" checked={disabled} onChange={(e)=>setDisabled(e.target.checked)} /><span>Disabled</span></label>
      </div>
      <button
        style={{
          borderRadius:999,
          padding: size==='sm'? '6px 10px' : size==='lg'? '14px 20px' : '10px 16px',
          background: variant==='solid'? '#ffffff' : 'transparent',
          color: variant==='solid'? '#000000' : '#ffffff',
          border: variant==='ghost'? '1px solid #fff' : 'none',
          opacity: disabled? .5: 1
        }}
        disabled={disabled}
      >
        Botón
      </button>
      <div className="mini__legend">
        <div><span>Variante</span> → clases .btn--solid / .btn--ghost</div>
        <div><span>Tamaño</span> → clases .btn--sm/md/lg</div>
        <div><span>Disabled</span> → estado aria-disabled/opacity</div>
      </div>
    </div>
  )
}


