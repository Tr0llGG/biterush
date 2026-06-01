import { useState } from 'react'
import { Link } from 'react-router-dom'

// Pexels — стабильные фото/видео ресторанной еды (бесплатная лицензия)
const HERO_IMAGE =
  'https://images.pexels.com/photos/2338407/pexels-photo-2338407.jpeg?auto=compress&cs=tinysrgb&w=1920'

const HERO_VIDEO_MP4 =
  'https://videos.pexels.com/video-files/11008858/11008858-uhd_2560_1440_25fps.mp4'

export default function HeroSection() {
  const [showVideo, setShowVideo] = useState(true)

  return (
    <section className="hero-section">
      <img
        className="hero-bg-image"
        src={HERO_IMAGE}
        alt="Готовящаяся еда в ресторане"
        fetchPriority="high"
        referrerPolicy="no-referrer"
      />
      {showVideo && (
        <video
          className="hero-video"
          autoPlay
          muted
          loop
          playsInline
          poster={HERO_IMAGE}
          onError={() => setShowVideo(false)}
        >
          <source src={HERO_VIDEO_MP4} type="video/mp4" />
        </video>
      )}
      <div className="hero-overlay" />
      <div className="hero-content">
        <h1 className="hero-title display-font">
          Доставим за 30 минут или бесплатно
        </h1>
        <p className="lead mb-4">
          Свежие бургеры, пицца и суши прямо из нашей dark kitchen
        </p>
        <Link to="/menu" className="btn btn-primary btn-lg px-5 rounded-pill">
          Смотреть меню
        </Link>
      </div>
    </section>
  )
}
