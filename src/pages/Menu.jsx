import { useCallback, useEffect, useRef, useState } from 'react'
import { Button, Col, Container, Nav, Row } from 'react-bootstrap'
import { Link } from 'react-router-dom'
import { FiShoppingBag } from 'react-icons/fi'
import FoodCard from '../components/FoodCard/FoodCard'
import ProductCustomizer from '../components/ProductModal/ProductCustomizer'
import { useCart } from '../context/CartContext'
import { CATEGORIES, formatPrice, menuItems } from '../data/menu'

export default function Menu() {
  const [activeCategory, setActiveCategory] = useState(CATEGORIES[0].id)
  const [modalItem, setModalItem] = useState(null)
  const sectionRefs = useRef({})
  const { itemCount, totalSum } = useCart()

  const scrollToCategory = useCallback((categoryId) => {
    const el = sectionRefs.current[categoryId]
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }, [])

  useEffect(() => {
    const hash = window.location.hash.replace('#', '')
    if (hash && CATEGORIES.some((c) => c.id === hash)) {
      setTimeout(() => scrollToCategory(hash), 300)
    }
  }, [scrollToCategory])

  useEffect(() => {
    const observers = []
    const options = {
      root: null,
      rootMargin: '-40% 0px -50% 0px',
      threshold: 0,
    }

    CATEGORIES.forEach(({ id }) => {
      const el = sectionRefs.current[id]
      if (!el) return

      const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveCategory(id)
          }
        })
      }, options)

      observer.observe(el)
      observers.push(observer)
    })

    return () => observers.forEach((o) => o.disconnect())
  }, [])

  const itemsByCategory = (categoryId) =>
    menuItems.filter((item) => item.categoryId === categoryId)

  return (
    <>
      <div className="menu-nav-sticky">
        <Container>
          <Nav className="menu-nav-scroll nav-pills flex-nowrap">
            {CATEGORIES.map((cat) => (
              <Nav.Link
                key={cat.id}
                active={activeCategory === cat.id}
                onClick={() => scrollToCategory(cat.id)}
                href={`#${cat.id}`}
              >
                {cat.title}
              </Nav.Link>
            ))}
          </Nav>
        </Container>
      </div>

      <Container className="py-4">
        {CATEGORIES.map((cat) => (
          <section
            key={cat.id}
            id={cat.id}
            ref={(node) => {
              sectionRefs.current[cat.id] = node
            }}
            className="menu-section"
          >
            <h2 className="display-font mb-4">
              {cat.icon} {cat.title}
            </h2>
            <Row className="g-4">
              {itemsByCategory(cat.id).map((item) => (
                <Col key={item.id} xs={12} md={6} lg={4}>
                  <FoodCard item={item} onOpen={setModalItem} />
                </Col>
              ))}
            </Row>
          </section>
        ))}
      </Container>

      <div className="sticky-cart-mobile d-sm-none">
        <Button
          as={Link}
          to="/cart"
          variant="primary"
          className="w-100 d-flex align-items-center justify-content-center gap-2 rounded-pill"
        >
          <FiShoppingBag size={20} />
          Корзина
          {itemCount > 0 && (
            <span>
              ({itemCount}) · {formatPrice(totalSum)}
            </span>
          )}
        </Button>
      </div>

      <ProductCustomizer
        item={modalItem}
        show={Boolean(modalItem)}
        onHide={() => setModalItem(null)}
      />
    </>
  )
}
