type Step = {
  title: string
  body: string
  interaction?: string
  devnote: string
  interactive?: React.ReactNode
  details?: string[]
}

export function StepList({ steps, className }: { steps: Step[], className?: string }) {
  return (
    <ol className={`steps ${className || ''}`}>
      {steps.map((s, i) => (
        <li key={i} className="steps__item">
          <div className="steps__content">
            <h3 className="steps__title">{s.title}</h3>
            <p className="steps__body">{s.body}</p>
            {s.details && s.details.length > 0 && (
              <ul className="steps__details">
                {s.details.map((d, idx) => (
                  <li key={idx}>{d}</li>
                ))}
              </ul>
            )}
            {s.interaction && (
              <p className="steps__interaction"><strong>Interacción:</strong> {s.interaction}</p>
            )}
            <p className="steps__devnote"><strong>Justificación:</strong> {s.devnote}</p>
            {s.interactive && (
              <div className="step__mini">{s.interactive}</div>
            )}
          </div>
        </li>
      ))}
    </ol>
  )
}


