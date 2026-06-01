import { Toast, ToastContainer } from 'react-bootstrap'
import { useCart } from '../../context/CartContext'

export default function CartToast() {
  const { toast } = useCart()

  return (
    <ToastContainer position="top-end" className="p-3" style={{ zIndex: 2000 }}>
      <Toast show={toast.show} bg="success" autohide delay={3000}>
        <Toast.Header closeButton={false}>
          <strong className="me-auto text-success">Корзина</strong>
        </Toast.Header>
        <Toast.Body className="text-white">{toast.message}</Toast.Body>
      </Toast>
    </ToastContainer>
  )
}
