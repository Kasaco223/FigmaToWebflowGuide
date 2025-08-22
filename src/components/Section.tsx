import type { PropsWithChildren } from 'react'

type SectionProps = {
  id?: string
  title: string
  description?: string
}

export function Section({ id, title, description, children }: PropsWithChildren<SectionProps>) {
  return (
    <section id={id} className="section">
      <div className="container">
        <header className="section__header">
          <h2 className="section__title">{title}</h2>
          {description && <p className="section__description">{description}</p>}
        </header>
        <div className="section__content">{children}</div>
      </div>
    </section>
  )
}


