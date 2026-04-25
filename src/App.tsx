import { useState } from 'react'
import type { Page } from './types'
import { useStore } from './hooks/useStore'
import { useTheme } from './hooks/useTheme'
import Sidebar from './components/Sidebar'
import CatalogPage from './pages/CatalogPage'
import SuppliersPage from './pages/SuppliersPage'
import OffersPage from './pages/OffersPage'
import ComparePage from './pages/ComparePage'
import QuotationPage from './pages/QuotationPage'

export default function App() {
  const [page, setPage] = useState<Page>('catalog')
  const store = useStore()
  const { theme, toggle } = useTheme()

  const offerCountFor = (materialId: number) =>
    store.offers.filter(o => o.materialId === materialId).length

  return (
    <div className="flex h-screen overflow-hidden bg-bg transition-colors duration-200">
      <Sidebar
        current={page}
        onChange={setPage}
        offerCount={store.offers.length}
        lineCount={store.quotationLines.length}
        theme={theme}
        onToggleTheme={toggle}
      />

      <main className="flex-1 overflow-y-auto bg-bg transition-colors duration-200">
        {page === 'catalog' && (
          <CatalogPage
            materials={store.materials}
            addMaterial={store.addMaterial}
            deleteMaterial={store.deleteMaterial}
            offerCountFor={offerCountFor}
          />
        )}
        {page === 'suppliers' && (
          <SuppliersPage
            suppliers={store.suppliers}
            addSupplier={store.addSupplier}
            deleteSupplier={store.deleteSupplier}
          />
        )}
        {page === 'offers' && (
          <OffersPage
            offers={store.offers}
            addOffer={store.addOffer}
            deleteOffer={store.deleteOffer}
            materials={store.materials}
            suppliers={store.suppliers}
          />
        )}
        {page === 'compare' && (
          <ComparePage
            offers={store.offers}
            materials={store.materials}
            suppliers={store.suppliers}
            locations={store.locations}
            upsertQuotationLine={store.upsertQuotationLine}
            onNavigateToQuotation={() => setPage('quotation')}
          />
        )}
        {page === 'quotation' && (
          <QuotationPage
            quotationLines={store.quotationLines}
            deleteQuotationLine={store.deleteQuotationLine}
            clearQuotation={store.clearQuotation}
            materials={store.materials}
            suppliers={store.suppliers}
            locations={store.locations}
          />
        )}
      </main>
    </div>
  )
}
