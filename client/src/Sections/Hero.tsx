import { useEffect, useState } from "react"
import DownwardsArrowIcon from "../components/icons/DownwardsArrowIcon"
import ScrollIndicator from "../components/icons/Scroll_Indicator"

function Hero() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const id = requestAnimationFrame(() => setVisible(true))
    return () => cancelAnimationFrame(id)
  }, [])

  return (
    <section
      id="Home"
      className="
        relative
        flex items-center justify-center
        w-full min-h-dvh
        text-white
        border-b border-white/10
        overflow-hidden
      "
    >
      {/* Content */}
      <div className="relative z-10 mx-auto w-full max-w-[100rem] px-[clamp(1rem,4vw,3rem)] pt-16">

        <p
          className={`
            mb-4 text-sm font-medium uppercase tracking-widest text-white/60
            transition-all duration-[1200ms] ease-[cubic-bezier(0.22,1,0.36,1)]
            ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-16"}
          `}
        >
          David Roberts · Original Music
        </p>

        <h1
          className={`
            font-semibold tracking-tight
            leading-[1.05]
            mb-6

            text-[clamp(2.4rem,6vw,4.75rem)]

            transition-all duration-[1200ms] ease-[cubic-bezier(0.22,1,0.36,1)]
            ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-16"}
          `}
        >
          Discover Your
          <span className="block text-[#FF5F1F]">
            Next Favorite Sound
          </span>
        </h1>

        <p
          className={`
            mb-10 max-w-xl leading-relaxed
            text-[clamp(1rem,1.5vw,1.2rem)]
            text-white/70

            transition-all duration-[1200ms] delay-200 ease-[cubic-bezier(0.22,1,0.36,1)]
            ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-16"}
          `}
        >
          Explore my latest tracks and get in touch if you'd like to use my music in your next project.
        </p>

        <div
          className={`
            flex flex-wrap gap-3
            transition-all duration-[1200ms] delay-300 ease-[cubic-bezier(0.22,1,0.36,1)]
            ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-16"}
          `}
        >
          <a
            href="#Music"
            className="
              group inline-flex h-12 items-center gap-2 rounded-md px-6
              bg-[#FF5F1F] font-medium text-black
              transition-all duration-300
              hover:bg-[#ff7a45]
            "
          >
            My Tracks
            <span className="transition-transform duration-300 group-hover:translate-y-0.5">
              <DownwardsArrowIcon className="h-5 w-5" />
            </span>
          </a>
          <a
            href="#Contact"
            className="
              inline-flex h-12 items-center rounded-md px-6
              border border-white/30 font-medium text-white
              transition-all duration-300
              hover:border-[#FF5F1F] hover:text-[#FF5F1F]
            "
          >
            Get in Touch
          </a>
        </div>
      </div>

      {/* Scroll indicator */}
      <ScrollIndicator />
    </section>
  )
}

export default Hero



