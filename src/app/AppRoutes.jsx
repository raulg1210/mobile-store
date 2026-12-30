import { Navigate, Route, Routes } from 'react-router'
import ProductDetailPage from '../products/ProductDetailPage'
import ProductListPage from '../products/ProductListPage'
import Header from '../shared/Header'
import ScrollToTop from '../shared/ScrollToTop'
import AppBreadcrumbs from './AppBreadcrumbs'

export default function AppRoutes() {
  return (
    <>
      <ScrollToTop />
      {/* El contador se conectará con la cesta en su épica. */}
      <Header cartCount={0}>
        <AppBreadcrumbs />
      </Header>
      <main className="px-4 py-6 text-[13px] font-light sm:px-8">
        <Routes>
          <Route path="/" element={<ProductListPage />} />
          <Route path="/product/:id" element={<ProductDetailPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
    </>
  )
}
