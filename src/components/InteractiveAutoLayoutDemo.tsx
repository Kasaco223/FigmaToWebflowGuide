import { useMemo, useState } from 'react'

type Direction = 'row' | 'column'

export function InteractiveAutoLayoutDemo() {
  const [direction, setDirection] = useState<Direction>('row')
  const [gapPx, setGapPx] = useState<number>(16)
  const [paddingPx, setPaddingPx] = useState<number>(16)

  const containerStyle = useMemo<React.CSSProperties>(() => {
    return {
      display: 'flex',
      flexDirection: direction === 'row' ? 'row' : 'column',
      gap: `${gapPx}px`,
      padding: `${paddingPx}px`,
      background: 'var(--surface)',
      border: '1px solid var(--border)',
      borderRadius: 12,
      minHeight: 140,
    }
  }, [direction, gapPx, paddingPx])

  return (
    <div className="al-demo">
      <div className="al-demo__controls">
        <label className="control">
          <span>Dirección</span>
          <div className="segmented">
            <button
              className={`segmented__btn ${direction === 'row' ? 'is-active' : ''}`}
              onClick={() => setDirection('row')}
            >
              Fila
            </button>
            <button
              className={`segmented__btn ${direction === 'column' ? 'is-active' : ''}`}
              onClick={() => setDirection('column')}
            >
              Columna
            </button>
          </div>
        </label>
        <label className="control">
          <span>Gap: {gapPx}px</span>
          <input
            type="range"
            min={0}
            max={48}
            value={gapPx}
            onChange={(e) => setGapPx(parseInt(e.target.value))}
          />
        </label>
        <label className="control">
          <span>Padding: {paddingPx}px</span>
          <input
            type="range"
            min={0}
            max={48}
            value={paddingPx}
            onChange={(e) => setPaddingPx(parseInt(e.target.value))}
          />
        </label>
      </div>

      <div className="al-demo__canvas" style={containerStyle}>
        <Box label="Chip" color="var(--accent)" />
        <Box label="Botón" color="var(--primary)" />
        <Box label="Card" color="var(--muted)" wide />
      </div>

      <p className="al-demo__hint">
        Esto mapea a Webflow como Flexbox. Dirección = flex-direction, Gap = gap y Padding = padding.
      </p>
    </div>
  )
}

function Box({ label, color, wide = false }: { label: string; color: string; wide?: boolean }) {
  return (
    <div
      className="al-demo__box"
      style={{
        background: color,
        flex: wide ? '1 1 160px' : '0 0 auto',
      }}
    >
      {label}
    </div>
  )
}


