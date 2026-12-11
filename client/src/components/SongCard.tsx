import { useRef, useState, useEffect } from "react"
import WaveSurfer from "wavesurfer.js"
import PlayPauseIcon from "./icons/PlayPauseIcon"

let activePlayer: WaveSurfer | null = null

type Song = {
  _id: string
  title: string
  artist: string
  releaseDate?: string
  audioFile: {
    asset: {
      url: string
    }
  }
}

type SongCardProps = {
  song: Song
}

function playPlayer(ws: WaveSurfer) {
  if (activePlayer && activePlayer !== ws) activePlayer.pause()
  activePlayer = ws
  ws.play()
}

function SongCard({ song }: SongCardProps) {
  const waveformRef = useRef<HTMLDivElement | null>(null)
  const wavesurferRef = useRef<WaveSurfer | null>(null)

  const [duration, setDuration] = useState(0)
  const [currentTime, setCurrentTime] = useState(0)
  const [playing, setPlaying] = useState(false)
  const [initialized, setInitialized] = useState(false)
  const playOnReady = useRef(false)

  // 🚀 Initialize WaveSurfer
  const initWaveSurfer = () => {
    if (!waveformRef.current || wavesurferRef.current) return

    const ws = WaveSurfer.create({
      container: waveformRef.current,
      waveColor: "rgb(160,165,171)",
      progressColor: "rgba(255,255,255,1)",
      height: 90,
      barWidth: 1,
      barGap: 2,
      cursorColor: "transparent",
      backend: "MediaElement",
    })

    ws.load(song.audioFile.asset.url)

    ws.on("ready", () => {
      setDuration(ws.getDuration())
      if (playOnReady.current) {
        playOnReady.current = false
        playPlayer(ws)
      }
    })

    ws.on("timeupdate", () => {
      setCurrentTime(ws.getCurrentTime())
    })

    ws.on("play", () => setPlaying(true))
    ws.on("pause", () => setPlaying(false))

    ws.on("finish", () => {
      setPlaying(false)
      setCurrentTime(0)
      ws.seekTo(0)
    })

    wavesurferRef.current = ws
    setInitialized(true)
  }

  // 👀 Lazy load when visible
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          initWaveSurfer()
          observer.disconnect()
        }
      },
      { threshold: 0.3 }
    )

    if (waveformRef.current) {
      observer.observe(waveformRef.current)
    }

    return () => observer.disconnect()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  // 🧹 Cleanup on unmount
  useEffect(() => {
    return () => {
      if (activePlayer === wavesurferRef.current) activePlayer = null
      wavesurferRef.current?.destroy()
      wavesurferRef.current = null
    }
  }, [])

  const togglePlay = () => {
    const player = wavesurferRef.current

    // Not loaded yet: load, then start as soon as the audio is ready
    if (!player) {
      playOnReady.current = true
      initWaveSurfer()
      return
    }

    if (activePlayer && activePlayer !== player) {
      activePlayer.pause()
    }

    player.playPause()
    activePlayer = player
  }

  const formatTime = (time: number) => {
    const minutes = Math.floor(time / 60)
    const seconds = Math.floor(time % 60)
      .toString()
      .padStart(2, "0")

    return `${minutes}:${seconds}`
  }

  return (
    <div
      className="
        relative
        w-full
        h-[13.75rem]
        grid
        grid-rows-[60%_40%]
        min-h-0
        rounded-lg backdrop-blur-sm
        overflow-hidden

        bg-white/5
        border border-white/10

        shadow-[0_10px_35px_rgba(0,0,0,0.45)]
        transition-all duration-500 ease-out

      
        hover:-translate-y-1 hover:border-white/25
        hover:shadow-[0_15px_45px_rgba(0,0,0,0.6)]
      "
    >
      {/* Waveform */}
      <div className="relative min-h-0 flex items-center justify-center  
      px-4 border-b border-b-white/10">

        {!initialized && (
          <div className="absolute inset-0 flex items-center justify-center text-white/30  text-xs">
            Loading waveform...
          </div>
        )}

        <div
          ref={waveformRef}
          className="w-full"
        />
      </div>

      {/* Content */}
      <div className="min-h-0 p-4 flex flex-col justify-between">
        <div className="grid gap-1">
          <h3 className="text-[clamp(1rem,1.5vw,1.2rem)] font-medium tracking-tight text-white">
            {song.title}
          </h3>

          <div className="flex items-center justify-between gap-3">
            <p className="text-[clamp(0.85rem,1.2vw,0.95rem)] text-white/60 font-light">
              {song.artist}
            </p>

            <span className="text-[clamp(0.75rem,1vw,0.85rem)] tabular-nums text-white/50">
              {formatTime(currentTime)} / {formatTime(duration)}
            </span>
          </div>
        </div>


      </div>

      {/* Play Button */}
      <button
        onClick={togglePlay}
        type="button"
        aria-label={`${playing ? "Pause" : "Play"} ${song.title}`}
        aria-pressed={playing}
        className={`
          absolute
          right-5
          top-[60%]
          -translate-y-1/2
          h-[3.25rem] w-[3.25rem]
          flex items-center justify-center
          rounded-full

          bg-[#FFC50F]
          transition-all duration-300
          hover:scale-110 
          active:scale-95

          shadow-lg
          cursor-pointer

          ${playing
            ? "shadow-[0_0_25px_rgba(255,197,15,0.7)] scale-105"
            : ""
          }
        `}
      >
        <PlayPauseIcon className="scale-50" playing={playing} />
      </button>
    </div>
  )
}

export default SongCard