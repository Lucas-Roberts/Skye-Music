import { useState, useEffect } from "react"

const tabs = ["About", "Music", "Contact"]

export default function Navbar() {
  const [active, setActive] = useState("")

  useEffect(() => {
    const ids = ["Home", ...tabs]
    const sections = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => !!el)

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActive(entry.target.id === "Home" ? "" : entry.target.id)
          }
        })
      },
      // A band across the middle of the viewport decides the active section,
      // which works for sections of any height.
      { rootMargin: "-45% 0px -50% 0px", threshold: 0 }
    )

    sections.forEach((s) => observer.observe(s))
    return () => observer.disconnect()
  }, [])

  return (
    <nav
      aria-label="Primary"
      className="fixed top-0 z-50 w-full border-b border-white/10 bg-[#161616]/70 backdrop-blur-xl shadow-[0_8px_30px_rgba(0,0,0,0.3)]"
    >
      <div className="mx-auto max-w-[100rem] px-[clamp(1rem,4vw,3rem)]">
        <div className="flex h-16 items-center justify-between">
          <a
            href="#Home"
            onClick={() => setActive("")}
            className="text-lg font-semibold tracking-tight text-white/90 transition-colors duration-300 hover:text-[#FFC50F] md:text-xl"
          >
            Skye<span className="text-white/50">-Music</span>
          </a>

          <div className="flex items-center gap-5 sm:gap-8">
            {tabs.map((tab) => (
              <a
                key={tab}
                href={"#" + tab}
                onClick={() => setActive(tab)}
                aria-current={active === tab ? "page" : undefined}
                className={`relative py-1 text-[0.95rem] tracking-wide transition-colors duration-300 hover:text-white ${
                  active === tab ? "text-white" : "text-white/60"
                }`}
              >
                {tab}
                <span
                  className={`absolute bottom-0 left-0 h-[2px] w-full rounded-full bg-[#FFC50F] transition-all duration-300 ${
                    active === tab ? "scale-x-100 opacity-100" : "scale-x-50 opacity-0"
                  }`}
                />
              </a>
            ))}
          </div>
        </div>
      </div>
    </nav>
  )
}
