import { Navigate, Route, Routes } from 'react-router-dom'
import { Layout } from './components/Layout'
import { LAUNCH_UTM_PATH } from './lib/utils'
import About from './pages/About'
import Cart from './pages/Cart'
import Checkout from './pages/Checkout'
import Contact from './pages/Contact'
import Custom from './pages/Custom'
import Faq from './pages/Faq'
import Home from './pages/Home'
import NotFound from './pages/NotFound'
import OrderConfirmation from './pages/OrderConfirmation'
import Policy from './pages/Policy'
import ProductPage from './pages/Product'
import Shop from './pages/Shop'
import Track from './pages/Track'

export default function App() {
  return (
    <Routes>
      {/* Vanity URL used in Facebook posts: poddo.shop/fb */}
      <Route path="/fb" element={<Navigate to={LAUNCH_UTM_PATH} replace />} />
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="shop" element={<Shop />} />
        <Route path="product/:slug" element={<ProductPage />} />
        <Route path="cart" element={<Cart />} />
        <Route path="custom" element={<Custom />} />
        <Route path="checkout" element={<Checkout />} />
        <Route path="order/:id" element={<OrderConfirmation />} />
        <Route path="track" element={<Track />} />
        <Route path="about" element={<About />} />
        <Route path="contact" element={<Contact />} />
        <Route path="faq" element={<Faq />} />
        <Route path="policies/:kind" element={<Policy />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}
