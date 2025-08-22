export function VideoShowcase() {
  return (
    <div className="video">
      <video className="video__el" controls playsInline poster="https://images.unsplash.com/photo-1495567720989-cebdbdd97913?w=1200&q=60&auto=format&fit=crop">
        <source src="https://cdn.coverr.co/videos/coverr-typing-on-a-laptop-6831/1080p.mp4" type="video/mp4" />
        Tu navegador no soporta video HTML5.
      </video>
      <p className="al-demo__hint">Incluye micro-demos o reels del flujo Figma→Webflow.</p>
    </div>
  )
}


