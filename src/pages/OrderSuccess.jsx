import { Button, Container } from 'react-bootstrap'
import { Link, useParams } from 'react-router-dom'
import { FiCheckCircle } from 'react-icons/fi'

export default function OrderSuccess() {
  const { orderId } = useParams()

  return (
    <Container className="success-page py-5">
      <div>
        <FiCheckCircle size={72} color="#4CBAB0" className="mb-3" />
        <h1 className="display-font mb-3">Заказ оформлен!</h1>
        <p className="text-muted mb-4">
          Спасибо! Мы уже готовим ваш заказ. Номер для отслеживания:
        </p>
        <div className="order-id-badge mb-4">{orderId}</div>
        <p className="small text-muted mb-4">
          Курьер свяжется с вами за 5–10 минут до доставки.
        </p>
        <div className="d-flex gap-3 justify-content-center flex-wrap">
          <Button as={Link} to="/menu" variant="primary" className="rounded-pill px-4">
            Заказать ещё
          </Button>
          <Button as={Link} to="/" variant="outline-secondary" className="rounded-pill px-4">
            На главную
          </Button>
        </div>
      </div>
    </Container>
  )
}
