import { X } from 'lucide-react'
import { useEffect } from 'react'

interface ModalProps {
  title: string
  subtitle?: string
  onClose: () => void
  children: React.ReactNode
  maxWidth?: string
}

export default function Modal({ title, subtitle, onClose, children, maxWidth = 'max-w-lg' }: ModalProps) {
  useEffect(() => {
    const handler = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose() }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [onClose])

  return (
    <div
      className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-5"
      onClick={e => e.target === e.currentTarget && onClose()}
    >
      <div className={`bg-bg-2 border border-border-2 rounded-2xl p-7 w-full ${maxWidth} max-h-[90vh] overflow-y-auto animate-fade-in`}>
        <div className="flex justify-between items-start mb-6">
          <div>
            <h2 className="text-lg font-semibold text-txt">{title}</h2>
            {subtitle && <p className="text-sm text-txt-2 mt-1">{subtitle}</p>}
          </div>
          <button
            onClick={onClose}
            className="text-txt-3 hover:text-txt transition-colors p-1 rounded-lg hover:bg-bg-4"
          >
            <X size={18} />
          </button>
        </div>
        {children}
      </div>
    </div>
  )
}
