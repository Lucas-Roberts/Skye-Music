export default function Footer() {
  return (
    <footer className="w-full border-t border-white/10 bg-[#161616] py-8 px-[clamp(1rem,4vw,3rem)]">
      <div className="mx-auto flex max-w-[100rem] flex-col items-center justify-between gap-3 text-sm text-white/50 sm:flex-row">
        <span>© {new Date().getFullYear()} Skye-Music · David Roberts</span>
        <span>
          Source code for this website
          <a
            href="https://github.com/Lucas-Roberts/david-roberts-music-portfolio"
            target="_blank"
            rel="noopener noreferrer"
            className="ml-1 underline underline-offset-4 transition-colors duration-200 hover:text-[#FF5F1F]"
          >
            on GitHub
          </a>
        </span>
      </div>
    </footer>
  )
}
