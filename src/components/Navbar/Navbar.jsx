import { Container, Nav, Navbar as BSNavbar } from 'react-bootstrap'
import { Link, NavLink } from 'react-router-dom'
import CartIndicator from './CartIndicator'

const links = [
  { to: '/', label: 'Главная', end: true },
  { to: '/menu', label: 'Меню' },
  { to: '/cart', label: 'Корзина' },
  { to: '/contacts', label: 'Контакты' },
]

export default function Navbar() {
  return (
    <BSNavbar expand="lg" sticky="top" className="navbar-biterush py-2">
      <Container>
        <BSNavbar.Brand as={Link} to="/" className="navbar-brand-text">
          BiteRush
        </BSNavbar.Brand>
        <BSNavbar.Toggle aria-controls="main-nav" />
        <BSNavbar.Collapse id="main-nav">
          <Nav className="mx-auto gap-lg-2">
            {links.map(({ to, label, end }) => (
              <Nav.Link
                key={to}
                as={NavLink}
                to={to}
                end={end}
                className="fw-medium"
              >
                {label}
              </Nav.Link>
            ))}
          </Nav>
          <CartIndicator />
        </BSNavbar.Collapse>
      </Container>
    </BSNavbar>
  )
}
