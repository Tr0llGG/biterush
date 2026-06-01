import { Col, Row } from 'react-bootstrap'
import { formatPrice } from '../../data/menu'
import IncrementDecrement from './IncrementDecrement'

export default function CartItem({ item, onIncrement, onDecrement }) {
  const lineTotal = item.unitPrice * item.quantity
  const extras = [
    item.sizeLabel,
    item.addonLabels ? item.addonLabels : null,
  ]
    .filter(Boolean)
    .join(' · ')

  return (
    <div className="border-bottom py-3">
      <Row className="align-items-center g-3">
        <Col xs={3} md={2}>
          <img
            src={item.image}
            alt={item.name}
            className="rounded-3 w-100"
            style={{ height: 72, objectFit: 'cover' }}
          />
        </Col>
        <Col xs={9} md={5}>
          <h6 className="mb-1 display-font">{item.name}</h6>
          {extras && <p className="small text-muted mb-1">{extras}</p>}
          <span className="small text-primary-custom fw-semibold">
            {formatPrice(item.unitPrice)} / шт.
          </span>
        </Col>
        <Col xs={6} md={3} className="d-flex justify-content-md-center">
          <IncrementDecrement
            quantity={item.quantity}
            onIncrement={() => onIncrement(item.lineKey)}
            onDecrement={() => onDecrement(item.lineKey)}
          />
        </Col>
        <Col xs={6} md={2} className="text-end">
          <strong>{formatPrice(lineTotal)}</strong>
        </Col>
      </Row>
    </div>
  )
}
