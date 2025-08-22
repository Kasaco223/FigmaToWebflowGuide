type VisualItem = {
  title: string
  href: string
  img: string
}

export function VisualGrid({ items }: { items: VisualItem[] }) {
  return (
    <div className="vgrid">
      {items.map((it, idx) => (
        <a className="vcard" key={idx} href={it.href} target="_blank" rel="noreferrer">
          <figure className="vcard__media">
            <img src={it.img} alt={it.title} loading="lazy" />
          </figure>
          <div className="vcard__meta">
            <span className="vcard__title">{it.title}</span>
            <span className="vcard__link">Ver recurso ↗</span>
          </div>
        </a>
      ))}
    </div>
  )
}


