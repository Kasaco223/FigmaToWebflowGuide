import { useMemo, useState } from 'react'

export function TypeScaleDemo() {
  const [base, setBase] = useState<number>(16)
  const [ratio, setRatio] = useState<number>(1.25)

  const sizes = useMemo(() => {
    // H1..H6, P based on modular scale
    const compute = (steps: number) => Math.round(base * Math.pow(ratio, steps))
    return {
      h1: compute(5),
      h2: compute(4),
      h3: compute(3),
      h4: compute(2),
      h5: compute(1),
      h6: compute(0),
      p: base,
    }
  }, [base, ratio])

  return (
    <div className="type">
      <div className="al-demo__controls">
        <label className="control"><span>Base: {base}px</span><input type="range" min={14} max={20} value={base} onChange={(e) => setBase(parseInt(e.target.value))} /></label>
        <label className="control"><span>Ratio: {ratio.toFixed(2)}</span><input type="range" min={1.15} max={1.35} step={0.01} value={ratio} onChange={(e) => setRatio(parseFloat(e.target.value))} /></label>
      </div>
      <div className="type__spec">
        <div style={{ fontFamily: 'var(--font-title)', textTransform: 'uppercase', fontSize: sizes.h1 }}>Titular H1</div>
        <div style={{ fontFamily: 'var(--font-title)', textTransform: 'uppercase', fontSize: sizes.h2 }}>Titular H2</div>
        <div style={{ fontFamily: 'var(--font-title)', textTransform: 'uppercase', fontSize: sizes.h3 }}>Titular H3</div>
        <div style={{ fontWeight: 600, fontSize: sizes.h4 }}>Subtítulo H4</div>
        <div style={{ fontWeight: 600, fontSize: sizes.h5 }}>Subtítulo H5</div>
        <div style={{ fontWeight: 600, fontSize: sizes.h6 }}>Subtítulo H6</div>
        <p style={{ fontSize: sizes.p, marginTop: 8, color: '#b6bdc9' }}>Texto de párrafo Sora-Regular. Ajusta base y ratio para fijar la escala.</p>
      </div>
    </div>
  )
}


