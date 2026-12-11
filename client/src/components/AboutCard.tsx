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
        overflow-hidden rounded-lg
        border border-white/10 bg-black/30
        p-[clamp(1.5rem,2.2vw,2.25rem)]
        transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]
        hover:border-[#FF5F1F]/60
      "
    >
      <div className="flex flex-col gap-2">
        <span className="text-[0.7rem] uppercase tracking-widest text-[#FF5F1F]">
          {label}
        </span>
        <h3 className="text-[clamp(1.5rem,2.2vw,2rem)] font-semibold leading-tight tracking-tight text-white">
          {title}
        </h3>
      </div>

      <p className="text-[clamp(0.95rem,1.2vw,1.05rem)] leading-relaxed text-white/80">
        {description}
      </p>

      <div aria-hidden="true" className="mt-auto self-end text-xl leading-none text-[#FF5F1F]">
        ♪
      </div>
    </article>
  )
}

export default AboutCard
