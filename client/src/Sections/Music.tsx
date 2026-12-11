import { useEffect, useState } from "react"
import { getSongs } from "../services/songs"
import SongCard from "../components/SongCard"
import Reveal from "../components/Reveal"

type Song = {
  _id: string
  title: string
  artist: string
  releaseDate: string
  audioFile: {
    asset: {
      url: string
    }
  }
}

function Music() {
  const [songs, setSongs] = useState<Song[]>([])
  const [status, setStatus] = useState<"loading" | "ready" | "error">("loading")

  useEffect(() => {
    let cancelled = false
    getSongs()
      .then((data) => {
        if (cancelled) return
        setSongs(data ?? [])
        setStatus("ready")
      })
      .catch(() => {
        if (!cancelled) setStatus("error")
      })
    return () => {
      cancelled = true
    }
  }, [])

  return (
    <section
      id="Music"
      className="mx-auto max-w-[100rem] py-[clamp(3rem,8vw,6rem)]"
    >
      <div className="w-full px-[clamp(1rem,4vw,3rem)]">

        {/* Title */}
        <Reveal className="mb-[clamp(2rem,5vw,4rem)] text-center md:text-left">
          <h2 className="text-[clamp(2rem,4vw,3rem)] font-bold text-white tracking-tight ">
            My Tracks
          </h2>
          <p className="text-white/60 mt-2 text-md">
            A selection of my latest work
          </p>
        </Reveal>

        {/* Grid */}
        <div
          className="
            grid
            grid-cols-1
            sm:grid-cols-2
            lg:grid-cols-3
            gap-[clamp(1rem,2vw,1.5rem)]
            items-stretch
          "
        >
          {/* Existing songs */}
          {songs.map((song, i) => (
            <Reveal key={song._id} delay={i * 100}>
              <SongCard song={song} />
            </Reveal>
          ))}

          {/* Coming Soon Card */}
          <div
            className="
              h-full
              flex flex-col items-center justify-center
              text-center
              border border-dashed border-white/20
              rounded-lg min-h-[13.75rem] p-6
              bg-white/[0.03]
              text-white/50
              transition-all duration-300
              hover:border-white/40 hover:text-white/70
            "
          >
            <div className="text-lg font-semibold mb-2">
              Coming Soon...
            </div>
            <div className="text-sm opacity-70">
              New tracks on the way
            </div>
          </div>

        </div>

        {status === "loading" && (
          <p role="status" className="mt-10 text-center text-white/50">
            Loading tracks…
          </p>
        )}
        {status === "error" && (
          <p role="alert" className="mt-10 text-center text-white/60">
            Tracks couldn’t be loaded right now. Please refresh the page or try again shortly.
          </p>
        )}

      </div>
    </section>
  )
}

export default Music
