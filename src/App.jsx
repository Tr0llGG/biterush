import { BrowserRouter, Route, Routes } from 'react-router-dom'
import 'bootstrap/dist/css/bootstrap.min.css'
import CartToast from './components/CartToast/CartToast'
import Footer from './components/Footer/Footer'
import Navbar from './components/Navbar/Navbar'
import { CartProvider } from './context/CartContext'
import Cart from './pages/Cart'
import Contacts from './pages/Contacts'
import Home from './pages/Home'
import Menu from './pages/Menu'
import NotFound from './pages/NotFound'
import OrderSuccess from './pages/OrderSuccess'

export default function App() {
  return (
    <CartProvider>
      <BrowserRouter
        basename={import.meta.env.BASE_URL.replace(/\/$/, '') || undefined}
      >
        <div className="app-shell">
          <Navbar />
          <main className="app-main">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/menu" element={<Menu />} />
              <Route path="/cart" element={<Cart />} />
              <Route path="/contacts" element={<Contacts />} />
              <Route path="/order-success/:orderId" element={<OrderSuccess />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </main>
          <Footer />
          <CartToast />
        </div>
      </BrowserRouter>
    </CartProvider>
  )
}
