import { Alert, Col, Container, Row } from 'react-bootstrap'
import { Link } from 'react-router-dom'
import CartItem from '../components/CartItem/CartItem'
import CheckoutForm from '../components/ContactForm/CheckoutForm'
import { useCart } from '../context/CartContext'
import { MIN_ORDER_SUM, formatPrice } from '../data/menu'

export default function Cart() {
  const { items, totalSum, increment, decrement } = useCart()
  const remaining = MIN_ORDER_SUM - totalSum
  const meetsMinimum = totalSum >= MIN_ORDER_SUM

  if (items.length === 0) {
    return (
      <Container className="py-5 text-center">
        <h1 className="display-font mb-3">Корзина пуста</h1>
        <p className="text-muted mb-4">Добавьте блюда из меню, чтобы оформить заказ</p>
        <Link to="/menu" className="btn btn-primary btn-lg rounded-pill px-4">
          Перейти в меню
        </Link>
      </Container>
    )
  }

  return (
    <Container className="py-4 py-lg-5">
      <h1 className="display-font mb-4">Корзина и оформление</h1>
      <Row className="g-4">
        <Col lg={7}>
          <div className="bg-white rounded-4 shadow-sm p-3 p-md-4">
            {items.map((item) => (
              <CartItem
                key={item.lineKey}
                item={item}
                onIncrement={increment}
                onDecrement={decrement}
              />
            ))}
            <div className="d-flex justify-content-between align-items-center pt-3 border-top">
              <span className="h5 mb-0">Итого:</span>
              <span className="h4 text-primary-custom fw-bold mb-0">
                {formatPrice(totalSum)}
              </span>
            </div>
          </div>

          {!meetsMinimum && (
            <Alert variant="warning" className="mt-3 mb-0">
              Минимальная сумма заказа {formatPrice(MIN_ORDER_SUM)}. Добавьте еще на{' '}
              {formatPrice(remaining)}.
            </Alert>
          )}
        </Col>
        <Col lg={5}>
          <div className="bg-surface rounded-4 p-3 p-md-4">
            <h2 className="h5 display-font mb-3">Данные доставки</h2>
            <CheckoutForm disabled={!meetsMinimum} />
          </div>
        </Col>
      </Row>
    </Container>
  )
}
