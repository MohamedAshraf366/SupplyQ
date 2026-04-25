interface PageHeaderProps {
  title: string
  subtitle: string
  action?: React.ReactNode
}

export default function PageHeader({ title, subtitle, action }: PageHeaderProps) {
  return (
    <div className="flex items-center justify-between px-8 py-7 border-b border-border bg-bg-2 no-print">
      <div>
        <h1 className="text-xl font-semibold text-txt">{title}</h1>
        <p className="text-sm text-txt-2 mt-1">{subtitle}</p>
      </div>
      {action && <div>{action}</div>}
    </div>
  )
}
