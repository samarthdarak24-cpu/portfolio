interface Props {
  eyebrow: string
  title: string
  lede?: string
}

export default function SectionHead({ eyebrow, title, lede }: Props) {
  return (
    <div className="section-head" data-reveal>
      <span className="eyebrow">{eyebrow}</span>
      <h2 className="section-title">{title}</h2>
      {lede && <p className="section-lede">{lede}</p>}
    </div>
  )
}
