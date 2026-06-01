import { Col, Container, Row } from 'react-bootstrap'
import { Link } from 'react-router-dom'
import { FiClock, FiMail, FiPhone } from 'react-icons/fi'

export default function Footer() {
  return (
    <footer className="site-footer">
      <Container>
        <Row className="g-4">
          <Col md={4}>
            <h5 className="display-font text-white mb-3">BiteRush</h5>
            <p className="small mb-0">
              Доставка вкусной еды за 30 минут. Dark kitchen нового поколения в
              Алматы.
            </p>
          </Col>
          <Col md={4}>
            <h6 className="text-white mb-3">Навигация</h6>
            <nav className="d-flex flex-column gap-2 small">
              <Link to="/">Главная</Link>
              <Link to="/menu">Меню</Link>
              <Link to="/cart">Корзина</Link>
              <Link to="/contacts">Контакты</Link>
            </nav>
          </Col>
          <Col md={4}>
            <h6 className="text-white mb-3">Связь</h6>
            <p className="small mb-2 d-flex align-items-center gap-2">
              <FiPhone /> +7 (727) 123-45-67
            </p>
            <p className="small mb-2 d-flex align-items-center gap-2">
              <FiMail /> hello@biterush.kz
            </p>
            <p className="small mb-0 d-flex align-items-center gap-2">
              <FiClock /> Ежедневно 10:00 — 23:00
            </p>
          </Col>
        </Row>
        <hr className="border-secondary my-4" />
        <p className="small text-center mb-0 text-white-50">
          © {new Date().getFullYear()} BiteRush. Учебный проект.
        </p>
      </Container>
    </footer>
  )
}
