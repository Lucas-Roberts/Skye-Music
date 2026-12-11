import { useState } from "react"
import Reveal from "../components/Reveal"

const API_URL = "https://david-roberts-music-portfolio-server.onrender.com/contact"

const inputClass =
  "w-full rounded-md border border-white/10 bg-white/5 px-4 py-3.5 text-white placeholder:text-white/40 transition focus:border-[#FFC50F] focus:bg-white/[0.07] focus:outline-none focus:ring-2 focus:ring-[#FFC50F]/30"

type Status = "idle" | "sending" | "success" | "error"

function ContactSection() {
  const [firstName, setFirstName] = useState("")
  const [lastName, setLastName] = useState("")
  const [email, setEmail] = useState("")
  const [message, setMessage] = useState("")
  const [status, setStatus] = useState<Status>("idle")

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (status === "sending") return
    setStatus("sending")

    try {
      const res = await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ firstName, lastName, email, message }),
      })

      if (!res.ok) throw new Error("Request failed")

      setStatus("success")
      setFirstName("")
      setLastName("")
      setEmail("")
      setMessage("")
    } catch {
      setStatus("error")
    }
  }

  return (
    <section id="Contact" className="w-full py-[clamp(3rem,8vw,6rem)]">
      <div className="mx-auto grid w-full max-w-[100rem] gap-8 px-[clamp(1rem,4vw,3rem)]">
        <Reveal className="grid gap-2 text-center md:text-left">
          <h2 className="text-[clamp(2rem,4vw,3rem)] font-semibold tracking-tight text-white">
            Contact
          </h2>
          <p className="text-white/60">
            Get in touch if you have any questions
          </p>
        </Reveal>

        <Reveal delay={100} className="w-full">
        <form
          onSubmit={handleSubmit}
          className="grid w-full gap-6 rounded-xl border border-white/10 bg-white/[0.04] p-[clamp(1.25rem,3vw,2.25rem)] backdrop-blur-sm"
        >
          <div className="grid gap-4 md:grid-cols-2">
            <div className="grid gap-1.5">
              <label htmlFor="firstName" className="text-sm text-white/80">First name</label>
              <input
                id="firstName"
                name="firstName"
                type="text"
                autoComplete="given-name"
                value={firstName}
                onChange={(e) => setFirstName(e.target.value)}
                placeholder="John"
                required
                className={inputClass}
              />
            </div>

            <div className="grid gap-1.5">
              <label htmlFor="lastName" className="text-sm text-white/80">
                Last name <span className="text-white/40">(optional)</span>
              </label>
              <input
                id="lastName"
                name="lastName"
                type="text"
                autoComplete="family-name"
                value={lastName}
                onChange={(e) => setLastName(e.target.value)}
                placeholder="Smith (Optional)"
                className={inputClass}
              />
            </div>
          </div>

          <div className="grid gap-1.5">
            <label htmlFor="email" className="text-sm text-white/80">Email address</label>
            <input
              id="email"
              name="email"
              type="email"
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              placeholder="JohnSmith@email.com"
              className={inputClass}
            />
          </div>

          <div className="grid gap-1.5">
            <label htmlFor="message" className="text-sm text-white/80">Message</label>
            <textarea
              id="message"
              name="message"
              rows={5}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Write your message here..."
              required
              className={`${inputClass} resize-y min-h-32`}
            />
          </div>

          <div className="flex flex-col gap-4 pt-1 md:flex-row md:items-center">
            <button
              type="submit"
              disabled={status === "sending"}
              className="w-full rounded-md bg-[#FFC50F] px-7 py-3 font-medium text-black shadow-[0_2px_20px_rgba(255,197,15,0.3)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_4px_28px_rgba(255,197,15,0.55)] active:translate-y-0 disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:translate-y-0 md:w-fit"
            >
              {status === "sending" ? "Sending..." : "Send Message"}
            </button>

            <div aria-live="polite" className="text-sm">
              {status === "success" && (
                <p className="text-green-400">Thanks! Your message has been sent. I’ll get back to you soon.</p>
              )}
              {status === "error" && (
                <p className="text-red-400">Sorry, your message couldn’t be sent. Please try again in a moment.</p>
              )}
            </div>
          </div>
        </form>
        </Reveal>
      </div>
    </section>
  )
}

export default ContactSection
