import type { Material, Supplier, SupplierOffer, DeliveryLocation } from '../types'

export const INITIAL_MATERIALS: Material[] = [
  { id: 1, name: 'أسمنت بورتلاندي', category: 'أسمنت', unit: 'طن', code: 'CEM-001' },
  { id: 2, name: 'طوب أحمر مفرغ', category: 'طوب', unit: 'ألف وحدة', code: 'BRK-001' },
  { id: 3, name: 'حديد تسليح 12mm', category: 'حديد', unit: 'طن', code: 'STL-012' },
  { id: 4, name: 'رمل ناعم', category: 'رمل وبحص', unit: 'م³', code: 'SND-001' },
  { id: 5, name: 'بحص 3/4 بوصة', category: 'رمل وبحص', unit: 'م³', code: 'AGG-001' },
  { id: 6, name: 'خشب كونتر', category: 'خشب', unit: 'م²', code: 'WOD-001' },
]

export const INITIAL_SUPPLIERS: Supplier[] = [
  { id: 1, name: 'مصنع الجزيرة للمواد الإنشائية', contact: '0512345678', city: 'الرياض' },
  { id: 2, name: 'شركة النجوم للبناء', contact: '0523456789', city: 'جدة' },
  { id: 3, name: 'مؤسسة الخليج للإنشاءات', contact: '0534567890', city: 'الدمام' },
]

export const INITIAL_LOCATIONS: DeliveryLocation[] = [
  { id: 1, name: 'الرياض', deliveryCost: 150 },
  { id: 2, name: 'جدة', deliveryCost: 280 },
  { id: 3, name: 'مكة المكرمة', deliveryCost: 320 },
  { id: 4, name: 'الدمام', deliveryCost: 200 },
  { id: 5, name: 'المدينة المنورة', deliveryCost: 350 },
  { id: 6, name: 'أبها', deliveryCost: 420 },
]

export const INITIAL_OFFERS: SupplierOffer[] = [
  { id: 1, supplierId: 1, materialId: 1, unitPrice: 280, minQty: 10, validUntil: '2025-06-30', notes: '' },
  { id: 2, supplierId: 2, materialId: 1, unitPrice: 265, minQty: 20, validUntil: '2025-05-31', notes: 'سعر خاص للكميات الكبيرة' },
  { id: 3, supplierId: 3, materialId: 1, unitPrice: 275, minQty: 5, validUntil: '2025-07-15', notes: '' },
  { id: 4, supplierId: 1, materialId: 3, unitPrice: 3200, minQty: 5, validUntil: '2025-06-30', notes: '' },
  { id: 5, supplierId: 3, materialId: 3, unitPrice: 3100, minQty: 10, validUntil: '2025-06-15', notes: '' },
]

export const MATERIAL_CATEGORIES = [
  'أسمنت', 'طوب', 'حديد', 'رمل وبحص', 'خشب', 'عزل', 'دهانات', 'أخرى',
] as const

export const UNIT_TYPES = [
  'طن', 'م³', 'م²', 'ألف وحدة', 'كجم', 'متر طولي', 'قطعة',
] as const
