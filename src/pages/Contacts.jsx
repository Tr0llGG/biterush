import { Col, Container, Row } from 'react-bootstrap'
import { FiClock, FiMail, FiMapPin, FiPhone } from 'react-icons/fi'
import DeliveryZonesMap from '../components/Map/DeliveryZonesMap'
import SiteQRCode from '../components/QRCode/SiteQRCode'

export default function Contacts() {
  return (
    <Container className="py-4 py-lg-5">
      <h1 className="display-font mb-4">Контакты и доставка</h1>
      <Row className="g-4 mb-5">
        <Col md={6} lg={4}>
          <div className="d-flex gap-3 p-3 bg-surface rounded-4 h-100">
            <FiMapPin size={28} className="text-primary-custom flex-shrink-0" />
            <div>
              <h6 className="display-font">Адрес кухни</h6>
              <p className="small mb-0 text-muted">
                г. Алматы, ул. Достык, 120
                <br />
                BiteRush Dark Kitchen
              </p>
            </div>
          </div>
        </Col>
        <Col md={6} lg={4}>
          <div className="d-flex gap-3 p-3 bg-surface rounded-4 h-100">
            <FiPhone size={28} className="text-primary-custom flex-shrink-0" />
            <div>
              <h6 className="display-font">Телефон</h6>
              <p className="small mb-0 text-muted">+7 (727) 123-45-67</p>
            </div>
          </div>
        </Col>
        <Col md={6} lg={4}>
          <div className="d-flex gap-3 p-3 bg-surface rounded-4 h-100">
            <FiClock size={28} className="text-primary-custom flex-shrink-0" />
            <div>
              <h6 className="display-font">Режим работы</h6>
              <p className="small mb-0 text-muted">Ежедневно 10:00 — 23:00</p>
            </div>
          </div>
        </Col>
        <Col md={6} lg={4}>
          <div className="d-flex gap-3 p-3 bg-surface rounded-4 h-100">
            <FiMail size={28} className="text-primary-custom flex-shrink-0" />
            <div>
              <h6 className="display-font">Email</h6>
              <p className="small mb-0 text-muted">hello@biterush.kz</p>
            </div>
          </div>
        </Col>
      </Row>

      <Row className="g-4 align-items-start">
        <Col lg={8}>
          <h2 className="h4 display-font mb-3">Зоны доставки</h2>
          <p className="text-muted small mb-3">
            <span className="d-inline-block me-3">
              <span
                className="d-inline-block rounded-circle me-1"
                style={{ width: 12, height: 12, background: '#28a745' }}
              />
              Бесплатная доставка
            </span>
            <span>
              <span
                className="d-inline-block rounded-circle me-1"
                style={{ width: 12, height: 12, background: '#FFC107' }}
              />
              Доставка 500 ₸
            </span>
          </p>
          <DeliveryZonesMap />
        </Col>
        <Col lg={4} className="text-center text-lg-start">
          <h2 className="h4 display-font mb-3">QR-код сайта</h2>
          <SiteQRCode />
        </Col>
      </Row>
    </Container>
  )
}
