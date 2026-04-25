interface EmptyStateProps {
  icon: string
  title: string
  subtitle?: string
  action?: React.ReactNode
}

export default function EmptyState({ icon, title, subtitle, action }: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center py-20 px-8 text-center">
      <div className="text-5xl mb-4 opacity-30">{icon}</div>
      <p className="text-txt-2 text-base">{title}</p>
      {subtitle && <p className="text-txt-3 text-xs mt-2">{subtitle}</p>}
      {action && <div className="mt-5">{action}</div>}
    </div>
  )
}
