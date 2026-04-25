import { useState } from 'react'
import { Plus, Trash2 } from 'lucide-react'
import type { Material, MaterialCategory, UnitType } from '../types'
import { MATERIAL_CATEGORIES, UNIT_TYPES } from '../data/initial'
import PageHeader from '../components/PageHeader'
import Modal from '../components/Modal'
import EmptyState from '../components/EmptyState'

interface Props {
  materials: Material[]
  addMaterial: (m: Omit<Material, 'id'>) => void
  deleteMaterial: (id: number) => void
  offerCountFor: (materialId: number) => number
}

const EMPTY_FORM = { name: '', category: 'أسمنت' as MaterialCategory, unit: 'طن' as UnitType, code: '' }

export default function CatalogPage({ materials, addMaterial, deleteMaterial, offerCountFor }: Props) {
  const [showModal, setShowModal] = useState(false)
  const [form, setForm] = useState(EMPTY_FORM)
  const [error, setError] = useState('')

  const handleAdd = () => {
    if (!form.name.trim() || !form.code.trim()) {
      setError('الاسم والكود مطلوبان')
      return
    }
    addMaterial(form)
    setForm(EMPTY_FORM)
    setError('')
    setShowModal(false)
  }

  const statCats: MaterialCategory[] = ['أسمنت', 'طوب', 'حديد', 'رمل وبحص']

  return (
    <div className="animate-fade-in">
      <PageHeader
        title="كتالوج المواد"
        subtitle={`إدارة مواد البناء والإنشاءات · ${materials.length} مادة`}
        action={
          <button onClick={() => setShowModal(true)} className="btn-base bg-accent text-black hover:bg-accent-dark">
            <Plus size={15} /> إضافة مادة
          </button>
        }
      />

      <div className="p-8">
        {/* Stats */}
        <div className="grid grid-cols-4 gap-3 mb-7">
          {statCats.map(cat => (
            <div key={cat} className="bg-bg-3 border border-border rounded-xl px-5 py-4">
              <div className="font-mono text-[11px] text-txt-3 tracking-wide mb-1.5">{cat}</div>
              <div className="font-mono text-2xl font-semibold text-txt">
                {materials.filter(m => m.category === cat).length}
              </div>
            </div>
          ))}
        </div>

        {/* Table */}
        {materials.length === 0 ? (
          <EmptyState icon="🧱" title="لا توجد مواد في الكتالوج" subtitle="أضف مواد البناء والإنشاءات" />
        ) : (
          <div className="overflow-hidden rounded-xl border border-border">
            <table className="w-full">
              <thead>
                <tr>
                  <th className="table-th">الكود</th>
                  <th className="table-th">اسم المادة</th>
                  <th className="table-th">التصنيف</th>
                  <th className="table-th">وحدة القياس</th>
                  <th className="table-th">عروض موردين</th>
                  <th className="table-th w-16"></th>
                </tr>
              </thead>
              <tbody>
                {materials.map(mat => (
                  <tr key={mat.id} className="hover:bg-bg-4 transition-colors">
                    <td className="table-td">
                      <span className="font-mono text-xs text-txt-3">{mat.code}</span>
                    </td>
                    <td className="table-td font-medium">{mat.name}</td>
                    <td className="table-td">
                      <span className="bg-accent/10 text-accent text-xs px-2.5 py-1 rounded-full">
                        {mat.category}
                      </span>
                    </td>
                    <td className="table-td">
                      <span className="font-mono text-txt-2 text-xs">{mat.unit}</span>
                    </td>
                    <td className="table-td">
                      <span className={`text-xs px-2.5 py-1 rounded-full ${
                        offerCountFor(mat.id) > 0
                          ? 'bg-brand-green/10 text-brand-green'
                          : 'bg-bg-5 text-txt-3'
                      }`}>
                        {offerCountFor(mat.id)} عروض
                      </span>
                    </td>
                    <td className="table-td">
                      <button
                        onClick={() => deleteMaterial(mat.id)}
                        className="text-txt-3 hover:text-brand-red transition-colors p-1 rounded"
                      >
                        <Trash2 size={14} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {showModal && (
        <Modal title="إضافة مادة جديدة" subtitle="أضف مادة إنشائية للكتالوج" onClose={() => setShowModal(false)}>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs text-txt-2 mb-1.5 font-medium">اسم المادة *</label>
              <input className="input-base" placeholder="مثال: أسمنت بورتلاندي" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} />
            </div>
            <div>
              <label className="block text-xs text-txt-2 mb-1.5 font-medium">كود المادة *</label>
              <input className="input-base" placeholder="مثال: CEM-002" value={form.code} onChange={e => setForm({ ...form, code: e.target.value })} />
            </div>
            <div>
              <label className="block text-xs text-txt-2 mb-1.5 font-medium">التصنيف</label>
              <select className="select-base" value={form.category} onChange={e => setForm({ ...form, category: e.target.value as MaterialCategory })}>
                {MATERIAL_CATEGORIES.map(c => <option key={c}>{c}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-xs text-txt-2 mb-1.5 font-medium">وحدة القياس</label>
              <select className="select-base" value={form.unit} onChange={e => setForm({ ...form, unit: e.target.value as UnitType })}>
                {UNIT_TYPES.map(u => <option key={u}>{u}</option>)}
              </select>
            </div>
          </div>
          {error && <p className="text-brand-red text-xs mt-3">{error}</p>}
          <div className="flex gap-3 justify-end mt-5">
            <button onClick={() => setShowModal(false)} className="btn-base border border-border-2 text-txt-2 hover:bg-bg-4 hover:text-txt">إلغاء</button>
            <button onClick={handleAdd} className="btn-base bg-accent text-black hover:bg-accent-dark">حفظ المادة</button>
          </div>
        </Modal>
      )}
    </div>
  )
}
