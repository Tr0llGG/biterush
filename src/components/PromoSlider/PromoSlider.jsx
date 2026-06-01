import ReactSlick from 'react-slick'
import 'slick-carousel/slick/slick.css'
import 'slick-carousel/slick/slick-theme.css'

// react-slick (CJS) + Vite: default-импорт иногда приходит как объект, а не как компонент
const Slider =
  typeof ReactSlick === 'function' ? ReactSlick : ReactSlick.default

const defaultSettings = {
  dots: true,
  infinite: true,
  speed: 500,
  slidesToShow: 1,
  slidesToScroll: 1,
  autoplay: true,
  autoplaySpeed: 5000,
  arrows: true,
}

export default function PromoSlider({ children, settings = {} }) {
  return <Slider {...defaultSettings} {...settings}>{children}</Slider>
}
