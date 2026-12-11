type AboutCardProps = {
  label?: string
  title: string
  description: string
}

function AboutCard({ label = "About", title, description }: AboutCardProps) {
  return (
    <article
      className="
        group relative flex h-full flex-col gap-6
        overflow-hidden rounded-xl
        border border-white/10 bg-white/[0.04] backdrop-blur-sm
        p-[clamp(1.5rem,2.2vw,2.25rem)]
        transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]
        hover:-translate-y-1 hover:border-white/25 hover:bg-white/[0.07]
      "
    >
      <div className="flex flex-col gap-2">
        <span className="text-[0.7rem] uppercase tracking-[0.2em] text-[#FFC50F]/80">
          {label}
        </span>
        <h3 className="text-[clamp(1.5rem,2.2vw,2rem)] font-semibold leading-tight tracking-tight text-white">
          {title}
        </h3>
      </div>

      <p className="text-[clamp(0.95rem,1.2vw,1.05rem)] leading-relaxed text-white/80">
        {description}
      </p>

      <div aria-hidden="true" className="mt-auto self-end text-xs tracking-widest text-[#FFC50F]">
        ✦
      </div>
    </article>
  )
}

export default AboutCard
