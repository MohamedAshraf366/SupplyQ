import { useState } from 'react'
import { Plus, Trash2 } from 'lucide-react'
import type { SupplierOffer, Material, Supplier } from '../types'
import PageHeader from '../components/PageHeader'
import Modal from '../components/Modal'
import EmptyState from '../components/EmptyState'
import { formatSAR } from '../lib/utils'

interface Props {
  offers: SupplierOffer[]
  addOffer: (o: Omit<SupplierOffer, 'id'>) => void
  deleteOffer: (id: number) => void
  materials: Material[]
  suppliers: Supplier[]
}

const EMPTY = { supplierId: '', materialId: '', unitPrice: '', minQty: '1', validUntil: '', notes: '' }

export default function OffersPage({ offers, addOffer, deleteOffer, materials, suppliers }: Props) {
  const [showModal, setShowModal] = useState(false)
  const [form, setForm] = useState(EMPTY)
  const [error, setError] = useState('')

  const getMat = (id: number) => materials.find(m => m.id === id)
  const getSup = (id: number) => suppliers.find(s => s.id === id)

  const handleAdd = () => {
    if (!form.supplierId || !form.materialId || !form.unitPrice) {
      setError('المورد والمادة والسعر مطلوبون')
      return
    }
    addOffer({
      supplierId: +form.supplierId,
      materialId: +form.materialId,
      unitPrice: +form.unitPrice,
      minQty: +form.minQty || 1,
      validUntil: form.validUntil,
      notes: form.notes,
    })
    setForm(EMPTY)
    setError('')
    setShowModal(false)
  }

  return (
    <div className="animate-fade-in">
      <PageHeader
        title="عروض الموردين"
        subtitle={`عروض أسعار المواد من الموردين · ${offers.length} عرض`}
        action={
          <button onClick={() => setShowModal(true)} className="btn-base bg-accent text-black hover:bg-accent-dark">
            <Plus size={15} /> إدخال عرض جديد
          </button>
        }
      />

      <div className="p-8">
        {offers.length === 0 ? (
          <EmptyState icon="📋" title="لا توجد عروض بعد" subtitle="ابدأ بإدخال عروض الموردين للمواد" />
        ) : (
          <div className="overflow-hidden rounded-xl border border-border">
            <table className="w-full">
              <thead>
                <tr>
                  <th className="table-th">المورد</th>
                  <th className="table-th">المادة</th>
                  <th className="table-th">سعر الوحدة</th>
                  <th className="table-th">أدنى كمية</th>
                  <th className="table-th">صالح حتى</th>
                  <th className="table-th">ملاحظات</th>
                  <th className="table-th w-16"></th>
                </tr>
              </thead>
              <tbody>
                {offers.map(o => {
                  const mat = getMat(o.materialId)
                  const sup = getSup(o.supplierId)
                  return (
                    <tr key={o.id} className="hover:bg-bg-4 transition-colors">
                      <td className="table-td">
                        <p className="font-medium text-sm">{sup?.name ?? '—'}</p>
                        <p className="text-xs text-txt-3">{sup?.city}</p>
                      </td>
                      <td className="table-td">
                        <p>{mat?.name ?? '—'}</p>
                        <p className="font-mono text-[11px] text-txt-3">{mat?.code}</p>
                      </td>
                      <td className="table-td font-mono text-accent font-medium">
                        {formatSAR(o.unitPrice)}/{mat?.unit}
                      </td>
                      <td className="table-td font-mono text-txt-2 text-xs">
                        {o.minQty} {mat?.unit}
                      </td>
                      <td className="table-td text-xs text-txt-2">
                        {o.validUntil || <span className="text-txt-3">—</span>}
                      </td>
                      <td className="table-td text-xs text-txt-2 max-w-[160px] truncate">
                        {o.notes || <span className="text-txt-3">—</span>}
                      </td>
                      <td className="table-td">
                        <button onClick={() => deleteOffer(o.id)} className="text-txt-3 hover:text-brand-red transition-colors p-1 rounded">
                          <Trash2 size={14} />
                        </button>
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {showModal && (
        <Modal title="إدخال عرض مورد" subtitle="سجّل سعر مورد لمادة محددة" onClose={() => setShowModal(false)}>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs text-txt-2 mb-1.5 font-medium">المورد *</label>
              <select className="select-base" value={form.supplierId} onChange={e => setForm({ ...form, supplierId: e.target.value })}>
                <option value="">اختر مورداً</option>
                {suppliers.map(s => <option key={s.id} value={s.id}>{s.name}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-xs text-txt-2 mb-1.5 font-medium">المادة *</label>
              <select className="select-base" value={form.materialId} onChange={e => setForm({ ...form, materialId: e.target.value })}>
                <option value="">اختر مادة</option>
                {materials.map(m => <option key={m.id} value={m.id}>{m.name}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-xs text-txt-2 mb-1.5 font-medium">سعر الوحدة (ر.س) *</label>
              <input className="input-base" type="number" placeholder="0" value={form.unitPrice} onChange={e => setForm({ ...form, unitPrice: e.target.value })} />
            </div>
            <div>
              <label className="block text-xs text-txt-2 mb-1.5 font-medium">أدنى كمية</label>
              <input className="input-base" type="number" placeholder="1" value={form.minQty} onChange={e => setForm({ ...form, minQty: e.target.value })} />
            </div>
            <div>
              <label className="block text-xs text-txt-2 mb-1.5 font-medium">صالح حتى</label>
              <input className="input-base" type="date" value={form.validUntil} onChange={e => setForm({ ...form, validUntil: e.target.value })} />
            </div>
            <div>
              <label className="block text-xs text-txt-2 mb-1.5 font-medium">ملاحظات</label>
              <input className="input-base" placeholder="اختياري" value={form.notes} onChange={e => setForm({ ...form, notes: e.target.value })} />
            </div>
          </div>
          {error && <p className="text-brand-red text-xs mt-3">{error}</p>}
          <div className="flex gap-3 justify-end mt-5">
            <button onClick={() => setShowModal(false)} className="btn-base border border-border-2 text-txt-2 hover:bg-bg-4 hover:text-txt">إلغاء</button>
            <button onClick={handleAdd} className="btn-base bg-accent text-black hover:bg-accent-dark">حفظ العرض</button>
          </div>
        </Modal>
      )}
    </div>
  )
}
