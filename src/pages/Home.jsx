import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Col, Container, Row } from 'react-bootstrap'
import CategoryCard from '../components/CategoryCard/CategoryCard'
import FoodCard from '../components/FoodCard/FoodCard'
import HeroSection from '../components/Hero/HeroSection'
import PromoSlider from '../components/PromoSlider/PromoSlider'
import ProductCustomizer from '../components/ProductModal/ProductCustomizer'
import { bestSellers, popularCategories } from '../data/menu'

export default function Home() {
  const navigate = useNavigate()
  const [modalItem, setModalItem] = useState(null)

  return (
    <>
      <HeroSection />

      <section className="promo-section bg-surface">
        <Container>
          <h2 className="section-title display-font text-center">
            Акции и промокоды
          </h2>
          <PromoSlider>
            <div>
              <div className="promo-slide promo-slide-1">
                <h3 className="display-font mb-2">Скидка 20% на первую доставку</h3>
                <p className="mb-0">Используйте промокод при оформлении заказа</p>
                <span className="promo-code">BITE20</span>
              </div>
            </div>
            <div>
              <div className="promo-slide promo-slide-2">
                <h3 className="display-font mb-2">Бизнес-ланч 2+1 бесплатно</h3>
                <p className="mb-0">Закажите два блюда — третье в подарок до 15:00</p>
                <span className="promo-code">LUNCH21</span>
              </div>
            </div>
          </PromoSlider>
        </Container>
      </section>

      <section className="py-5">
        <Container>
          <h2 className="section-title display-font">Популярные категории</h2>
          <Row className="g-3 g-md-4">
            {popularCategories.map((cat) => (
              <Col xs={6} sm={6} md={4} lg={2} key={cat.id}>
                <CategoryCard
                  category={cat}
                  onSelect={(id) => navigate(`/menu#${id}`)}
                />
              </Col>
            ))}
          </Row>
        </Container>
      </section>

      <section className="py-5 bg-surface">
        <Container>
          <h2 className="section-title display-font">Хиты продаж</h2>
          <div className="hits-scroll">
            {bestSellers.map((item) => (
              <FoodCard
                key={item.id}
                item={item}
                onOpen={setModalItem}
              />
            ))}
          </div>
        </Container>
      </section>

      <ProductCustomizer
        item={modalItem}
        show={Boolean(modalItem)}
        onHide={() => setModalItem(null)}
      />
    </>
  )
}
