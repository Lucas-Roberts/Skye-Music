import { useEffect, useState } from "react"

function ScrollIndicator() {
  const [hidden, setHidden] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 10) setHidden(true)
    }
    window.addEventListener("scroll", handleScroll, { passive: true })
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <span
      aria-hidden="true"
      className={`material-icons pointer-events-none absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce text-4xl transition-all duration-300 ${
        hidden ? "translate-y-10 opacity-0" : "opacity-40"
      }`}
    >
      keyboard_double_arrow_down
    </span>
  )
}

export default ScrollIndicator
