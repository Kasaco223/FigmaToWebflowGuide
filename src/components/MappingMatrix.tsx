type MapItem = { figma: string; webflow: string; notes?: string }

const BASIC_MAP: MapItem[] = [
  { figma: 'Frame (Auto Layout: Row)', webflow: 'Div Block (display:flex; flex-direction:row)', notes: 'gap → gap; padding → padding' },
  { figma: 'Frame (Auto Layout: Column)', webflow: 'Div Block (display:flex; flex-direction:column)', notes: 'alineación → align-items/justify-content' },
  { figma: 'Grillas (Layout Grid)', webflow: 'CSS Grid (opcional)', notes: 'Requerirá ajustes manuales' },
  { figma: 'Componentes', webflow: 'Components/Symbols', notes: 'Reutilizables; mapear clases y variantes' },
  { figma: 'Text Styles', webflow: 'Clases de texto', notes: 'Define escalas antes de exportar' },
  { figma: 'Color Styles', webflow: 'Variables/Clases', notes: 'Usa tokens semánticos' },
]

export function MappingMatrix() {
  return (
    <div className="mapping">
      <div className="mapping__table">
        <div className="mapping__row mapping__row--head">
          <div>Figma</div>
          <div>Webflow</div>
          <div>Notas</div>
        </div>
        {BASIC_MAP.map((i, idx) => (
          <div className="mapping__row" key={idx}>
            <div className="mapping__cell">{i.figma}</div>
            <div className="mapping__cell">{i.webflow}</div>
            <div className="mapping__cell mapping__cell--muted">{i.notes}</div>
          </div>
        ))}
      </div>
      <p className="al-demo__hint">El plugin mapea estructuras base. Ajusta nombres de clases, responsive y grid en el Designer.</p>
    </div>
  )
}


