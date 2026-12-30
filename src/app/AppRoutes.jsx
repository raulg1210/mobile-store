import { useState } from 'react'
import { Navigate, Route, Routes } from 'react-router'
import CartPanel from '../cart/CartPanel'
import { OpenCartContext } from '../cart/openCartContext'
import { useCartCount } from '../cart/useCart'
import ProductDetailPage from '../products/ProductDetailPage'
import ProductListPage from '../products/ProductListPage'
import Header from '../shared/Header'
import ScrollToTop from '../shared/ScrollToTop'
import AppBreadcrumbs from './AppBreadcrumbs'

export default function AppRoutes() {
  const cartCount = useCartCount()
  // null: panel cerrado.
  const [cartPanel, setCartPanel] = useState(null)

  return (
    <OpenCartContext.Provider value={setCartPanel}>
      <ScrollToTop />
      <Header cartCount={cartCount} onCartClick={() => setCartPanel({ justAdded: false })}>
        <AppBreadcrumbs />
      </Header>
      <main className="px-4 py-6 text-[13px] font-light sm:px-8">
        <Routes>
          <Route path="/" element={<ProductListPage />} />
          <Route path="/product/:id" element={<ProductDetailPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
      {cartPanel && <CartPanel {...cartPanel} onClose={() => setCartPanel(null)} />}
    </OpenCartContext.Provider>
  )
}
