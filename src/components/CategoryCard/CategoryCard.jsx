import { useState } from 'react'

export default function CategoryCard({ category, onSelect }) {
  const [imgFailed, setImgFailed] = useState(false)

  return (
    <div
      className="category-card card shadow-sm"
      role="button"
      tabIndex={0}
      onClick={() => onSelect(category.id)}
      onKeyDown={(e) => e.key === 'Enter' && onSelect(category.id)}
    >
      <div className="category-card-media">
        {!imgFailed ? (
          <img
            src={category.image}
            alt={category.title}
            loading="lazy"
            decoding="async"
            referrerPolicy="no-referrer"
            onError={() => setImgFailed(true)}
          />
        ) : (
          <div className="category-card-fallback" aria-hidden="true">
            <span className="category-card-emoji">{category.icon}</span>
          </div>
        )}
      </div>
      <div className="card-body text-center py-3">
        <span className="display-font fw-bold">{category.title}</span>
      </div>
    </div>
  )
}
