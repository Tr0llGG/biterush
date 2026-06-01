import { Link } from 'react-router-dom'
import { Badge } from 'react-bootstrap'
import { FiShoppingBag } from 'react-icons/fi'
import { useCart } from '../../context/CartContext'
import { formatPrice } from '../../data/menu'

export default function CartIndicator() {
  const { itemCount, totalSum, pulseCart } = useCart()

  return (
    <Link
      to="/cart"
      className={`cart-link text-decoration-none ${pulseCart ? 'pulse' : ''}`}
      aria-label="Корзина"
    >
      <FiShoppingBag size={22} color="#FF5100" />
      {itemCount > 0 && (
        <>
          <Badge bg="danger" pill>
            {itemCount}
          </Badge>
          <span className="cart-sum-text d-none d-md-inline">
            {formatPrice(totalSum)}
          </span>
        </>
      )}
    </Link>
  )
}
