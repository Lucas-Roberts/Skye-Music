import AboutCard from '../components/AboutCard'
import Reveal from '../components/Reveal'

function About() {
  return (
    <section id="About" className="py-[clamp(3rem,8vw,6rem)]">
      <div className="mx-auto max-w-[100rem] px-[clamp(1rem,4vw,3rem)]">
        <Reveal className="mb-[clamp(2rem,5vw,3rem)] text-center md:text-left">
          <h2 className="text-[clamp(2rem,4vw,3rem)] font-bold tracking-tight text-white">
            About
          </h2>
          <p className="mt-2 text-white/60">The musician behind the music</p>
        </Reveal>

        <div className="grid grid-cols-1 gap-[clamp(1rem,3vw,2rem)] md:grid-cols-3">
          <Reveal delay={0} className="h-full">
          <AboutCard
            label="Story"
            title="Background"
            description="I’ve spent over 40 years playing music, I started out on bass guitar and got comfortable with playing a few other instruments too. Over the past few years, I’ve become more interested in creating and releasing my own music, bringing together decades of experience and a deep passion for sound into every track."
          />
          </Reveal>
          <Reveal delay={120} className="h-full">
          <AboutCard
            label="Profile"
            title="About Me"
            description="I’m David, a lifelong musician based in the UK. Music has been a constant for me, from playing in bands to writing at home. I care about melody, groove and feel, and I like tracks that sound natural rather than over-produced."
          />
          </Reveal>
          <Reveal delay={240} className="h-full">
          <AboutCard
            label="Services"
            title="What I Do"
            description="I write, record and release original music. My tracks are available to listen to below, and if you’d like to use my music in a project, or just talk about a collaboration, I’d love to hear from you."
          />
          </Reveal>
        </div>
      </div>
    </section>
  )
}

export default About
