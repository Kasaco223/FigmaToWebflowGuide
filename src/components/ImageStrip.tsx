export function ImageStrip() {
  const images = [
    'https://images.unsplash.com/photo-1557682250-33bd709cbe85?w=1200&auto=format&fit=crop&q=60',
    'https://images.unsplash.com/photo-1545239351-1141bd82e8a6?w=1200&auto=format&fit=crop&q=60',
    'https://images.unsplash.com/photo-1526470608268-f674ce90ebd4?w=1200&auto=format&fit=crop&q=60',
    'https://images.unsplash.com/photo-1517816743773-6e0fd518b4a6?w=1200&auto=format&fit=crop&q=60',
  ]
  return (
    <div className="istrip">
      {images.map((src, i) => (
        <img key={i} src={src} alt="referente" loading="lazy" />
      ))}
    </div>
  )
}


