import { Button, Container } from 'react-bootstrap'
import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <Container className="not-found-page">
      <div>
        <h1 className="display-font text-primary-custom" style={{ fontSize: '6rem' }}>
          404
        </h1>
        <h2 className="display-font mb-3">Страница не найдена</h2>
        <p className="text-muted mb-4">
          Похоже, это блюдо ещё не готовится. Вернитесь на главную или в меню.
        </p>
        <div className="d-flex gap-3 justify-content-center flex-wrap">
          <Button as={Link} to="/" variant="primary" className="rounded-pill px-4">
            На главную
          </Button>
          <Button as={Link} to="/menu" variant="outline-dark" className="rounded-pill px-4">
            В меню
          </Button>
        </div>
      </div>
    </Container>
  )
}
