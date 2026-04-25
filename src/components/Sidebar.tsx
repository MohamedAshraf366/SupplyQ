import {
  LayoutGrid, Users, FileText, BarChart3, ClipboardList,
  Sun, Moon,
} from 'lucide-react'
import type { Page } from '../types'
import type { Theme } from '../hooks/useTheme'
import { clsx } from '../lib/utils'

interface NavItem {
  id: Page
  label: string
  icon: React.ReactNode
  badge?: number
}

interface SidebarProps {
  current: Page
  onChange: (p: Page) => void
  offerCount: number
  lineCount: number
  theme: Theme
  onToggleTheme: () => void
}

export default function Sidebar({
  current, onChange, offerCount, lineCount, theme, onToggleTheme,
}: SidebarProps) {
  const navItems: NavItem[] = [
    { id: 'catalog',   label: 'كتالوج المواد',      icon: <LayoutGrid size={16} /> },
    { id: 'suppliers', label: 'الموردون',            icon: <Users size={16} /> },
    { id: 'offers',    label: 'عروض الموردين',       icon: <FileText size={16} />, badge: offerCount },
    { id: 'compare',   label: 'المقارنة والاختيار',  icon: <BarChart3 size={16} /> },
    { id: 'quotation', label: 'إنشاء عرض سعر',      icon: <ClipboardList size={16} />, badge: lineCount || undefined },
  ]

  const isLight = theme === 'light'

  return (
    <aside className="w-56 bg-bg-2 border-l border-border flex flex-col flex-shrink-0 no-print transition-colors duration-200">
      {/* Logo */}
      <div className="px-5 py-6 border-b border-border">
        <div className="font-display text-3xl tracking-widest text-accent leading-none">
          SupplyQ
        </div>
        <div className="font-mono text-[10px] text-txt-3 tracking-widest mt-1">
          SUPPLY TO QUOTATION
        </div>
      </div>

      {/* Nav */}
      <nav className="flex-1 py-3">
        {navItems.map(item => (
          <button
            key={item.id}
            onClick={() => onChange(item.id)}
            className={clsx(
              'w-full flex items-center gap-2.5 px-5 py-2.5 text-[13px] transition-all duration-150',
              'border-r-[3px] text-right',
              current === item.id
                ? 'bg-bg-3 text-accent border-r-accent'
                : 'text-txt-2 border-r-transparent hover:bg-bg-3 hover:text-txt',
            )}
          >
            <span className={clsx('opacity-70', current === item.id && 'opacity-100')}>
              {item.icon}
            </span>
            <span className="flex-1">{item.label}</span>
            {item.badge ? (
              <span className="bg-accent text-black text-[10px] font-bold font-mono px-1.5 py-0.5 rounded-full">
                {item.badge}
              </span>
            ) : null}
          </button>
        ))}
      </nav>

      {/* Theme toggle + Footer */}
      <div className="px-5 py-4 border-t border-border space-y-3">
        <button
          onClick={onToggleTheme}
          className="w-full flex items-center justify-between px-3 py-2 rounded-lg text-xs font-medium bg-bg-4 text-txt-2 hover:bg-bg-5 transition-all duration-150"
        >
          <span className="flex items-center gap-2">
            {isLight
              ? <Moon size={14} className="text-accent" />
              : <Sun size={14} className="text-accent" />
            }
            <span>{isLight ? 'الوضع الليلي' : 'الوضع النهاري'}</span>
          </span>
          {/* Toggle track */}
          <div className={clsx(
            'w-9 h-5 rounded-full relative transition-colors duration-300',
            isLight ? 'bg-bg-5' : 'bg-accent/40',
          )}>
            <div className={clsx(
              'absolute top-0.5 w-4 h-4 rounded-full transition-all duration-300 shadow',
              isLight ? 'right-0.5 bg-txt-3' : 'left-0.5 bg-accent',
            )} />
          </div>
        </button>

        <div>
          <div className="font-mono text-[11px] text-txt-3">SupplyQ v1.0</div>
          <div className="text-[11px] text-txt-3 mt-0.5">إنشاءات · ريال سعودي</div>
        </div>
      </div>
    </aside>
  )
}
