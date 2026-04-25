import { useState, useEffect } from 'react'
import type {
  Material, Supplier, SupplierOffer, DeliveryLocation, QuotationLine,
} from '../types'
import {
  INITIAL_MATERIALS, INITIAL_SUPPLIERS, INITIAL_OFFERS, INITIAL_LOCATIONS,
} from '../data/initial'

function usePersisted<T>(key: string, init: T) {
  const [state, setState] = useState<T>(() => {
    try {
      const raw = localStorage.getItem(key)
      return raw ? (JSON.parse(raw) as T) : init
    } catch {
      return init
    }
  })
  useEffect(() => {
    localStorage.setItem(key, JSON.stringify(state))
  }, [key, state])
  return [state, setState] as const
}

export function useStore() {
  const [materials, setMaterials] = usePersisted<Material[]>('sq_materials', INITIAL_MATERIALS)
  const [suppliers, setSuppliers] = usePersisted<Supplier[]>('sq_suppliers', INITIAL_SUPPLIERS)
  const [offers, setOffers] = usePersisted<SupplierOffer[]>('sq_offers', INITIAL_OFFERS)
  const [locations, setLocations] = usePersisted<DeliveryLocation[]>('sq_locations', INITIAL_LOCATIONS)
  const [quotationLines, setQuotationLines] = usePersisted<QuotationLine[]>('sq_lines', [])

  const addMaterial = (m: Omit<Material, 'id'>) =>
    setMaterials(prev => [...prev, { ...m, id: Date.now() }])
  const deleteMaterial = (id: number) =>
    setMaterials(prev => prev.filter(m => m.id !== id))

  const addSupplier = (s: Omit<Supplier, 'id'>) =>
    setSuppliers(prev => [...prev, { ...s, id: Date.now() }])
  const deleteSupplier = (id: number) =>
    setSuppliers(prev => prev.filter(s => s.id !== id))

  const addOffer = (o: Omit<SupplierOffer, 'id'>) =>
    setOffers(prev => [...prev, { ...o, id: Date.now() }])
  const deleteOffer = (id: number) =>
    setOffers(prev => prev.filter(o => o.id !== id))

  const upsertQuotationLine = (line: QuotationLine) => {
    setQuotationLines(prev => {
      const idx = prev.findIndex(l => l.materialId === line.materialId)
      if (idx >= 0) return prev.map((l, i) => (i === idx ? line : l))
      return [...prev, line]
    })
  }
  const deleteQuotationLine = (materialId: number) =>
    setQuotationLines(prev => prev.filter(l => l.materialId !== materialId))
  const clearQuotation = () => setQuotationLines([])

  return {
    materials, addMaterial, deleteMaterial,
    suppliers, addSupplier, deleteSupplier,
    offers, addOffer, deleteOffer,
    locations,
    quotationLines, upsertQuotationLine, deleteQuotationLine, clearQuotation,
  }
}
