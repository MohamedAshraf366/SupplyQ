import { useState, useMemo } from 'react'
import { MapPin, TrendingDown, TrendingUp, CheckCircle2, PlusCircle } from 'lucide-react'
import type { SupplierOffer, Material, Supplier, DeliveryLocation, QuotationLine, EnrichedOffer } from '../types'
import PageHeader from '../components/PageHeader'
import EmptyState from '../components/EmptyState'
import { formatSAR, formatNum, clsx } from '../lib/utils'

interface Props {
  offers: SupplierOffer[]
  materials: Material[]
  suppliers: Supplier[]
  locations: DeliveryLocation[]
  upsertQuotationLine: (line: QuotationLine) => void
  onNavigateToQuotation: () => void
}

export default function ComparePage({
  offers, materials, suppliers, locations, upsertQuotationLine, onNavigateToQuotation,
}: Props) {
  const [materialId, setMaterialId] = useState<string>('')
  const [locationId, setLocationId] = useState<string>('')
  const [qty, setQty] = useState<number>(10)
  const [selectedOfferId, setSelectedOfferId] = useState<number | null>(null)
  const [added, setAdded] = useState(false)

  const materialsWithOffers = materials.filter(m => offers.some(o => o.materialId === m.id))
  const mat = materials.find(m => m.id === +materialId)
  const loc = locations.find(l => l.id === +locationId)

  const enrichedOffers: EnrichedOffer[] = useMemo(() => {
    if (!materialId) return []
    return offers
      .filter(o => o.materialId === +materialId)
      .map(o => {
        const supplier = suppliers.find(s => s.id === o.supplierId)
        const material = materials.find(m => m.id === o.materialId)
        const deliveryCost = loc?.deliveryCost ?? 0
        const materialTotal = o.unitPrice * qty
        const totalWithDelivery = materialTotal + deliveryCost
        const effectiveUnitCost = totalWithDelivery / qty
        return { ...o, supplier, material, deliveryCost, materialTotal, totalWithDelivery, effectiveUnitCost }
      })
      .sort((a, b) => a.effectiveUnitCost - b.effectiveUnitCost)
  }, [materialId, locationId, qty, offers, suppliers, materials, loc])

  const cheapest = enrichedOffers[0] ?? null

  const resolvedOffer: EnrichedOffer | null = useMemo(() => {
    if (!enrichedOffers.length) return null
    if (selectedOfferId !== null) {
      return enrichedOffers.find(o => o.id === selectedOfferId) ?? cheapest
    }
    return cheapest
  }, [selectedOfferId, enrichedOffers, cheapest])

  const handleMaterialChange = (val: string) => {
    setMaterialId(val)
    setSelectedOfferId(null)
    setAdded(false)
  }

  const handleAddToQuotation = () => {
    if (!resolvedOffer || !mat) return
    upsertQuotationLine({
      materialId: resolvedOffer.materialId,
      offerId: resolvedOffer.id,
      supplierId: resolvedOffer.supplierId,
      qty,
      unitPrice: resolvedOffer.unitPrice,
      deliveryCost: resolvedOffer.deliveryCost,
      totalWithDelivery: resolvedOffer.totalWithDelivery,
      locationId: loc?.id ?? null,
    })
    setAdded(true)
  }

  return (
    <div className="animate-fade-in">
      <PageHeader
        title="المقارنة واختيار المورد"
        subtitle="قارن عروض موردين للمادة نفسها مع احتساب التوصيل"
      />

      <div className="p-8">
        {/* Filters */}
        <div className="card-base mb-6">
          <p className="text-xs text-txt-2 font-medium mb-4">إعدادات المقارنة</p>
          <div className="grid grid-cols-3 gap-4">
            <div>
              <label className="block text-xs text-txt-3 mb-1.5">المادة</label>
              <select className="select-base" value={materialId} onChange={e => handleMaterialChange(e.target.value)}>
                <option value="">اختر مادة</option>
                {materialsWithOffers.map(m => (
                  <option key={m.id} value={m.id}>{m.name}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs text-txt-3 mb-1.5 flex items-center gap-1">
                <MapPin size={11} /> موقع التسليم
              </label>
              <select className="select-base" value={locationId} onChange={e => { setLocationId(e.target.value); setAdded(false) }}>
                <option value="">بدون توصيل</option>
                {locations.map(l => (
                  <option key={l.id} value={l.id}>{l.name} (+ {formatSAR(l.deliveryCost)})</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs text-txt-3 mb-1.5">
                الكمية {mat ? `(${mat.unit})` : ''}
              </label>
              <input
                className="input-base"
                type="number"
                min={1}
                value={qty}
                onChange={e => { setQty(+e.target.value || 1); setAdded(false) }}
              />
            </div>
          </div>
        </div>

        {/* Delivery notice */}
        {loc && (
          <div className="flex items-center gap-2.5 bg-brand-blue/5 border border-brand-blue/20 rounded-xl px-4 py-3 mb-5 text-sm">
            <MapPin size={14} className="text-brand-blue flex-shrink-0" />
            <span>
              تكلفة التوصيل إلى <strong>{loc.name}</strong>:{' '}
              <span className="font-mono text-brand-blue font-medium">{formatSAR(loc.deliveryCost)}</span> لكل شحنة
            </span>
          </div>
        )}

        {/* Empty states */}
        {!materialId && (
          <EmptyState icon="⚖️" title="اختر مادة لرؤية مقارنة الموردين" subtitle="ستظهر هنا عروض جميع الموردين مرتبة بالأفضل" />
        )}

        {materialId && enrichedOffers.length === 0 && (
          <EmptyState icon="📭" title="لا توجد عروض لهذه المادة" subtitle='أضف عروض موردين من صفحة "عروض الموردين"' />
        )}

        {/* Offer cards */}
        {enrichedOffers.length > 0 && (
          <>
            <div className="grid grid-cols-3 gap-4 mb-6">
              {enrichedOffers.map((o, idx) => {
                const isBest = idx === 0
                const isSelected = resolvedOffer?.id === o.id
                const diffPct = idx > 0
                  ? ((o.effectiveUnitCost - cheapest!.effectiveUnitCost) / cheapest!.effectiveUnitCost * 100).toFixed(1)
                  : '0'

                return (
                  <div
                    key={o.id}
                    onClick={() => { setSelectedOfferId(o.id); setAdded(false) }}
                    className={clsx(
                      'border rounded-xl p-4 cursor-pointer transition-all duration-150',
                      isSelected && isBest && 'border-brand-green bg-brand-green/5',
                      isSelected && !isBest && 'border-accent bg-accent/5',
                      !isSelected && isBest && 'border-brand-green/30 hover:border-brand-green/60',
                      !isSelected && !isBest && 'border-border hover:border-border-2 bg-bg-3',
                    )}
                  >
                    {/* Header */}
                    <div className="flex justify-between items-start mb-3">
                      <div className="flex-1 min-w-0">
                        <p className="font-semibold text-sm leading-snug">{o.supplier?.name}</p>
                        <p className="text-xs text-txt-3 mt-0.5">{o.supplier?.city}</p>
                      </div>
                      <div className="flex flex-col items-end gap-1.5 mr-2">
                        {isBest && (
                          <span className="bg-accent text-black text-[10px] font-bold font-mono px-2 py-0.5 rounded">
                            الأفضل
                          </span>
                        )}
                        {isSelected && (
                          <CheckCircle2 size={16} className={isBest ? 'text-brand-green' : 'text-accent'} />
                        )}
                      </div>
                    </div>

                    <hr className="border-border my-3" />

                    {/* Price breakdown */}
                    <div className="space-y-2">
                      <div className="flex justify-between text-xs">
                        <span className="text-txt-3">سعر الوحدة</span>
                        <span className="font-mono font-medium">{formatSAR(o.unitPrice)}</span>
                      </div>
                      {loc && (
                        <div className="flex justify-between text-xs">
                          <span className="text-txt-3">توصيل</span>
                          <span className="font-mono text-brand-blue">{formatSAR(o.deliveryCost)}</span>
                        </div>
                      )}
                      <div className="flex justify-between text-xs">
                        <span className="text-txt-3">المجموع ({formatNum(qty)} {mat?.unit})</span>
                        <span className="font-mono font-semibold">{formatSAR(o.totalWithDelivery)}</span>
                      </div>
                      <div className="flex justify-between text-xs">
                        <span className="text-txt-3">أدنى كمية</span>
                        <span className="font-mono text-txt-2">{formatNum(o.minQty)} {mat?.unit}</span>
                      </div>
                    </div>

                    {/* Rating bar */}
                    <div className="mt-3">
                      <div className="flex items-center justify-between mb-1">
                        <span className={clsx('text-xs font-medium flex items-center gap-1', isBest ? 'text-brand-green' : 'text-brand-red')}>
                          {isBest
                            ? <><TrendingDown size={12} /> الأرخص فعلياً</>
                            : <><TrendingUp size={12} /> +{diffPct}% من الأفضل</>
                          }
                        </span>
                        <span className="font-mono text-[11px] text-txt-3">
                          {formatSAR(Math.round(o.effectiveUnitCost))}/{mat?.unit}
                        </span>
                      </div>
                      <div className="h-1 bg-bg-5 rounded-full overflow-hidden">
                        <div
                          className={clsx('h-full rounded-full transition-all', isBest ? 'bg-brand-green' : 'bg-accent')}
                          style={{ width: `${(cheapest!.effectiveUnitCost / o.effectiveUnitCost) * 100}%` }}
                        />
                      </div>
                    </div>

                    {o.notes && (
                      <p className="text-[11px] text-txt-3 mt-3 italic border-t border-border pt-2">{o.notes}</p>
                    )}
                  </div>
                )
              })}
            </div>

            {/* Summary & Add */}
            {resolvedOffer && (
              <div className="flex items-center justify-between bg-bg-3 border border-border rounded-xl px-5 py-4">
                <div>
                  <p className="text-xs text-txt-3 mb-1">المورد المختار</p>
                  <p className="font-semibold">{resolvedOffer.supplier?.name}</p>
                  <p className="text-xs text-txt-2 mt-0.5">
                    {formatNum(qty)} {mat?.unit} · {loc ? loc.name : 'بدون توصيل'}
                  </p>
                </div>
                <div className="text-left">
                  <p className="text-xs text-txt-3 mb-1">الإجمالي</p>
                  <p className="font-mono text-accent font-semibold text-lg">{formatSAR(resolvedOffer.totalWithDelivery)}</p>
                </div>
                {added ? (
                  <button
                    onClick={onNavigateToQuotation}
                    className="btn-base bg-brand-green-dark text-white hover:bg-brand-green hover:text-black"
                  >
                    <CheckCircle2 size={15} /> عرض السعر
                  </button>
                ) : (
                  <button
                    onClick={handleAddToQuotation}
                    className="btn-base bg-accent text-black hover:bg-accent-dark"
                  >
                    <PlusCircle size={15} /> إضافة للعرض
                  </button>
                )}
              </div>
            )}
          </>
        )}
      </div>
    </div>
  )
}
