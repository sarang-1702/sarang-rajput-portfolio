type Tone = 'cobalt' | 'ink' | 'paper' | 'amber'

export function ChapterTransition({
  items,
  tone = 'cobalt',
  reverse = false,
}: {
  items: string[]
  tone?: Tone
  reverse?: boolean
}) {
  const headerTheme = tone === 'paper' ? 'light' : 'dark'

  return (
    <div
      className="marquee"
      data-tone={tone}
      data-direction={reverse ? 'reverse' : undefined}
      data-header-theme={headerTheme}
      aria-hidden="true"
    >
      <div className="marquee__inner">
        {[0, 1].map((copy) => (
          <div key={copy} className="marquee__track">
            {items.map((item, index) => (
              <span key={`${copy}-${index}`} className="flex items-center gap-7 md:gap-10">
                <span className="marquee__item">{item}</span>
                <span className="inline-block size-1.5 shrink-0 rotate-45 bg-current opacity-60" />
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  )
}
