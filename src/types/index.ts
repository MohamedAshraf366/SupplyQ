export type Page = 'catalog' | 'suppliers' | 'offers' | 'compare' | 'quotation'

export interface Material {
  id: number
  name: string
  category: MaterialCategory
  unit: UnitType
  code: string
}

export type MaterialCategory =
  | 'أسمنت'
  | 'طوب'
  | 'حديد'
  | 'رمل وبحص'
  | 'خشب'
  | 'عزل'
  | 'دهانات'
  | 'أخرى'

export type UnitType = 'طن' | 'م³' | 'م²' | 'ألف وحدة' | 'كجم' | 'متر طولي' | 'قطعة'

export interface Supplier {
  id: number
  name: string
  contact: string
  city: string
}

export interface SupplierOffer {
  id: number
  supplierId: number
  materialId: number
  unitPrice: number
  minQty: number
  validUntil: string
  notes: string
}

export interface DeliveryLocation {
  id: number
  name: string
  deliveryCost: number
}

export interface QuotationLine {
  materialId: number
  offerId: number
  supplierId: number
  qty: number
  unitPrice: number
  deliveryCost: number
  totalWithDelivery: number
  locationId: number | null
}

export interface ClientInfo {
  name: string
  project: string
  margin: number
}

export interface EnrichedOffer extends SupplierOffer {
  supplier: Supplier | undefined
  material: Material | undefined
  deliveryCost: number
  materialTotal: number
  totalWithDelivery: number
  effectiveUnitCost: number
}
