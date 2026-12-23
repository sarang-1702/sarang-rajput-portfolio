import { cn } from '@/lib/utils'

export function ChapterMark({
  index,
  label,
  className,
}: {
  index: string
  label: string
  className?: string
}) {
  return (
    <p className={cn('eyebrow flex flex-wrap items-center gap-3', className)}>
      <span className="inline-block size-1.5 bg-[var(--world-accent)]" aria-hidden="true" />
      <span>{index}</span>
      <span className="opacity-40" aria-hidden="true">
        /
      </span>
      <span>{label}</span>
    </p>
  )
}
