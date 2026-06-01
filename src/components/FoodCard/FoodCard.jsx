import { useState } from 'react'
import { Button, Card } from 'react-bootstrap'
import { CATEGORIES, formatPrice } from '../../data/menu'

export default function FoodCard({ item, onOpen }) {
  const [imgFailed, setImgFailed] = useState(false)
  const categoryIcon =
    CATEGORIES.find((c) => c.id === item.categoryId)?.icon ?? '🍽️'

  return (
    <Card className="food-card h-100" onClick={() => onOpen(item)}>
      {!imgFailed ? (
        <Card.Img
          variant="top"
          src={item.image}
          alt={item.name}
          loading="lazy"
          decoding="async"
          referrerPolicy="no-referrer"
          onError={() => setImgFailed(true)}
        />
      ) : (
        <div className="food-card-fallback" aria-hidden="true">
          <span>{categoryIcon}</span>
        </div>
      )}
      <Card.Body className="d-flex flex-column">
        <Card.Title className="h6 display-font mb-1">{item.name}</Card.Title>
        <Card.Text className="small text-muted flex-grow-1 text-truncate-2">
          {item.description}
        </Card.Text>
        <div className="d-flex align-items-center justify-content-between mt-2">
          <span className="price">{formatPrice(item.price)}</span>
          <Button
            variant="primary"
            size="sm"
            onClick={(e) => {
              e.stopPropagation()
              onOpen(item)
            }}
          >
            В корзину
          </Button>
        </div>
      </Card.Body>
    </Card>
  )
}
