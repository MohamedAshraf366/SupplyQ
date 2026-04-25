import { useState } from 'react'
import { Plus, Trash2, MapPin, Phone } from 'lucide-react'
import type { Supplier } from '../types'
import PageHeader from '../components/PageHeader'
import Modal from '../components/Modal'

interface Props {
  suppliers: Supplier[]
  addSupplier: (s: Omit<Supplier, 'id'>) => void
  deleteSupplier: (id: number) => void
}

const EMPTY = { name: '', contact: '', city: '' }

export default function SuppliersPage({ suppliers, addSupplier, deleteSupplier }: Props) {
  const [showModal, setShowModal] = useState(false)
  const [form, setForm] = useState(EMPTY)
  const [error, setError] = useState('')

  const handleAdd = () => {
    if (!form.name.trim()) { setError('اسم المورد مطلوب'); return }
    addSupplier(form)
    setForm(EMPTY)
    setError('')
    setShowModal(false)
  }

  return (
    <div className="animate-fade-in">
      <PageHeader
        title="الموردون"
        subtitle={`سجل موردي المواد الإنشائية · ${suppliers.length} مورد`}
        action={
          <button onClick={() => setShowModal(true)} className="btn-base bg-accent text-black hover:bg-accent-dark">
            <Plus size={15} /> إضافة مورد
          </button>
        }
      />

      <div className="p-8">
        <div className="grid grid-cols-3 gap-4">
          {suppliers.map(s => (
            <div key={s.id} className="card-base relative group">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-full bg-accent/15 flex items-center justify-center text-accent font-bold text-base flex-shrink-0">
                  {s.name.charAt(0)}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-semibold text-sm leading-snug line-clamp-2">{s.name}</p>
                </div>
              </div>

              <div className="space-y-2">
                {s.city && (
                  <div className="flex items-center gap-2 text-xs text-txt-2">
                    <MapPin size={12} className="text-txt-3 flex-shrink-0" />
                    <span>{s.city}</span>
                  </div>
                )}
                {s.contact && (
                  <div className="flex items-center gap-2 text-xs text-txt-2">
                    <Phone size={12} className="text-txt-3 flex-shrink-0" />
                    <span className="font-mono">{s.contact}</span>
                  </div>
                )}
              </div>

              <button
                onClick={() => deleteSupplier(s.id)}
                className="absolute top-4 left-4 text-txt-3 hover:text-brand-red opacity-0 group-hover:opacity-100 transition-all p-1 rounded"
              >
                <Trash2 size={14} />
              </button>
            </div>
          ))}

          {/* Add card */}
          <button
            onClick={() => setShowModal(true)}
            className="border border-dashed border-border-2 rounded-xl flex flex-col items-center justify-center min-h-[140px] opacity-50 hover:opacity-80 transition-opacity text-txt-2 gap-2"
          >
            <Plus size={22} />
            <span className="text-sm">إضافة مورد جديد</span>
          </button>
        </div>
      </div>

      {showModal && (
        <Modal title="إضافة مورد جديد" onClose={() => setShowModal(false)}>
          <div className="space-y-4">
            <div>
              <label className="block text-xs text-txt-2 mb-1.5 font-medium">اسم المورد / المصنع *</label>
              <input className="input-base" placeholder="مثال: مصنع الجزيرة للمواد الإنشائية" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs text-txt-2 mb-1.5 font-medium">رقم التواصل</label>
                <input className="input-base" placeholder="05xxxxxxxx" value={form.contact} onChange={e => setForm({ ...form, contact: e.target.value })} />
              </div>
              <div>
                <label className="block text-xs text-txt-2 mb-1.5 font-medium">المدينة</label>
                <input className="input-base" placeholder="الرياض" value={form.city} onChange={e => setForm({ ...form, city: e.target.value })} />
              </div>
            </div>
          </div>
          {error && <p className="text-brand-red text-xs mt-3">{error}</p>}
          <div className="flex gap-3 justify-end mt-5">
            <button onClick={() => setShowModal(false)} className="btn-base border border-border-2 text-txt-2 hover:bg-bg-4 hover:text-txt">إلغاء</button>
            <button onClick={handleAdd} className="btn-base bg-accent text-black hover:bg-accent-dark">حفظ المورد</button>
          </div>
        </Modal>
      )}
    </div>
  )
}
