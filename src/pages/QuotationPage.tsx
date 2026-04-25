import { useState, useRef } from 'react'
import { Printer, Trash2, AlertCircle } from 'lucide-react'
import type { QuotationLine, Material, Supplier, DeliveryLocation } from '../types'
import PageHeader from '../components/PageHeader'
import EmptyState from '../components/EmptyState'
import { formatSAR, formatNum, formatDate, generateQuoteRef } from '../lib/utils'

interface Props {
  quotationLines: QuotationLine[]
  deleteQuotationLine: (materialId: number) => void
  clearQuotation: () => void
  materials: Material[]
  suppliers: Supplier[]
  locations: DeliveryLocation[]
}

const VAT_RATE = 0.15

export default function QuotationPage({
  quotationLines, deleteQuotationLine, clearQuotation,
  materials, suppliers, locations,
}: Props) {
  const [clientName, setClientName] = useState('')
  const [projectName, setProjectName] = useState('')
  const [margin, setMargin] = useState(15)
  const [quoteRef] = useState(generateQuoteRef)

  const getMat = (id: number) => materials.find(m => m.id === id)
  const getSup = (id: number) => suppliers.find(s => s.id === id)
  const getLoc = (id: number | null) => id ? locations.find(l => l.id === id) : null

  const subtotal = quotationLines.reduce((s, l) => s + l.totalWithDelivery, 0)
  const marginAmt = subtotal * (margin / 100)
  const vatBase = subtotal + marginAmt
  const vatAmt = vatBase * VAT_RATE
  const grandTotal = vatBase + vatAmt

  return (
    <div className="animate-fade-in">
      <PageHeader
        title="عرض السعر"
        subtitle={`بناء عرض السعر النهائي للعميل · ${quotationLines.length} بنود`}
        action={
          <div className="flex gap-2">
            {quotationLines.length > 0 && (
              <button onClick={clearQuotation} className="btn-base border border-border-2 text-brand-red hover:bg-brand-red/10 no-print">
                <Trash2 size={14} /> مسح الكل
              </button>
            )}
            <button onClick={() => window.print()} className="btn-base bg-accent text-black hover:bg-accent-dark no-print">
              <Printer size={15} /> طباعة / PDF
            </button>
          </div>
        }
      />

      <div className="p-8">
        {/* Client info - no print on empty */}
        <div className="card-base mb-6 no-print">
          <p className="text-xs text-txt-2 font-medium mb-4">بيانات العميل والمشروع</p>
          <div className="grid grid-cols-3 gap-4">
            <div>
              <label className="block text-xs text-txt-3 mb-1.5">اسم العميل</label>
              <input className="input-base" placeholder="شركة / مؤسسة" value={clientName} onChange={e => setClientName(e.target.value)} />
            </div>
            <div>
              <label className="block text-xs text-txt-3 mb-1.5">اسم المشروع</label>
              <input className="input-base" placeholder="مشروع برج السكن" value={projectName} onChange={e => setProjectName(e.target.value)} />
            </div>
            <div>
              <label className="block text-xs text-txt-3 mb-1.5">هامش الربح (%)</label>
              <input className="input-base" type="number" min={0} max={100} value={margin} onChange={e => setMargin(+e.target.value)} />
            </div>
          </div>
        </div>

        {/* === PRINTABLE DOCUMENT === */}
        <div id="quotation-document">

          {/* Doc header */}
          <div className="bg-gradient-to-l from-bg-3 to-bg-4 border border-border-2 rounded-2xl p-6 mb-5">
            <div className="flex justify-between items-start">
              <div>
                <div className="font-display text-4xl tracking-widest text-accent leading-none">SupplyQ</div>
                <p className="text-xs text-txt-2 mt-1.5">نظام عروض الأسعار الإنشائية</p>
              </div>
              <div className="text-left">
                <p className="font-mono text-sm text-accent font-medium">{quoteRef}</p>
                <p className="text-xs text-txt-2 mt-1">التاريخ: {formatDate()}</p>
                <p className="text-xs text-txt-2">صالح لمدة: 30 يوم</p>
              </div>
            </div>

            <hr className="border-border-2 my-4" />

            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-[11px] text-txt-3 mb-1">مقدم إلى</p>
                <p className="font-semibold text-base">{clientName || 'العميل'}</p>
                <p className="text-sm text-txt-2">{projectName || '—'}</p>
              </div>
              <div>
                <p className="text-[11px] text-txt-3 mb-1">ضريبة القيمة المضافة</p>
                <p className="text-sm font-medium">15% — مضافة</p>
              </div>
            </div>
          </div>

          {/* Empty */}
          {quotationLines.length === 0 ? (
            <EmptyState
              icon="📄"
              title="لا توجد بنود في عرض السعر"
              subtitle='اذهب لصفحة "المقارنة والاختيار" لإضافة مواد'
            />
          ) : (
            <>
              {/* Lines table */}
              <div className="overflow-hidden rounded-xl border border-border mb-5">
                <table className="w-full">
                  <thead>
                    <tr>
                      <th className="table-th">#</th>
                      <th className="table-th">المادة</th>
                      <th className="table-th">المورد المختار</th>
                      <th className="table-th">موقع التسليم</th>
                      <th className="table-th">الكمية</th>
                      <th className="table-th">سعر الوحدة</th>
                      <th className="table-th">توصيل</th>
                      <th className="table-th">الإجمالي</th>
                      <th className="table-th no-print w-12"></th>
                    </tr>
                  </thead>
                  <tbody>
                    {quotationLines.map((l, idx) => {
                      const mat = getMat(l.materialId)
                      const sup = getSup(l.supplierId)
                      const loc = getLoc(l.locationId)
                      return (
                        <tr key={l.materialId} className="hover:bg-bg-4 transition-colors">
                          <td className="table-td font-mono text-xs text-txt-3">{idx + 1}</td>
                          <td className="table-td">
                            <p className="font-medium">{mat?.name}</p>
                            <p className="font-mono text-[11px] text-txt-3">{mat?.code}</p>
                          </td>
                          <td className="table-td text-xs text-txt-2">{sup?.name ?? '—'}</td>
                          <td className="table-td">
                            {loc
                              ? <span className="bg-brand-blue/10 text-brand-blue text-xs px-2 py-0.5 rounded-full">{loc.name}</span>
                              : <span className="text-txt-3 text-xs">—</span>
                            }
                          </td>
                          <td className="table-td font-mono text-xs">{formatNum(l.qty)} {mat?.unit}</td>
                          <td className="table-td font-mono text-xs text-txt-2">{formatSAR(l.unitPrice)}</td>
                          <td className="table-td font-mono text-xs text-brand-blue">
                            {l.deliveryCost > 0 ? formatSAR(l.deliveryCost) : '—'}
                          </td>
                          <td className="table-td font-mono text-accent font-semibold">{formatSAR(l.totalWithDelivery)}</td>
                          <td className="table-td no-print">
                            <button onClick={() => deleteQuotationLine(l.materialId)} className="text-txt-3 hover:text-brand-red transition-colors p-1 rounded">
                              <Trash2 size={13} />
                            </button>
                          </td>
                        </tr>
                      )
                    })}
                  </tbody>
                </table>
              </div>

              {/* Totals */}
              <div className="flex justify-end mb-5">
                <div className="card-base w-80">
                  <div className="space-y-2.5">
                    <div className="flex justify-between text-sm">
                      <span className="text-txt-2">المجموع الفرعي (تكلفة)</span>
                      <span className="font-mono font-medium">{formatSAR(subtotal)}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-txt-2">هامش الربح ({margin}%)</span>
                      <span className="font-mono text-brand-green font-medium">+ {formatSAR(marginAmt)}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-txt-2">ضريبة القيمة المضافة (15%)</span>
                      <span className="font-mono text-brand-blue font-medium">+ {formatSAR(vatAmt)}</span>
                    </div>
                  </div>
                  <hr className="border-border-2 my-3" />
                  <div className="flex justify-between items-center">
                    <span className="font-semibold">الإجمالي الكلي</span>
                    <span className="font-mono text-accent font-semibold text-lg">{formatSAR(grandTotal)}</span>
                  </div>
                </div>
              </div>

              {/* Footer note */}
              <div className="flex items-start gap-3 bg-brand-green/5 border border-brand-green/20 rounded-xl px-4 py-3 text-xs text-txt-2">
                <AlertCircle size={14} className="text-brand-green mt-0.5 flex-shrink-0" />
                <span>
                  تم تحديد أفضل الأسعار من الموردين مع احتساب تكاليف التوصيل لكل موقع ·
                  هذا العرض صالح لمدة 30 يوماً من تاريخ الإصدار ·
                  الأسعار لا تشمل أعمال التركيب والتشغيل ما لم يُذكر خلاف ذلك
                </span>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  )
}
