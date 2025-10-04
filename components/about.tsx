import { Card } from "@/components/ui/card"
import { GraduationCap, Sparkles, Globe } from "lucide-react"

export function About() {
  return (
    <section id="about" className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8 bg-muted/30">
      <div className="max-w-6xl mx-auto space-y-10 sm:space-y-12">
        <div className="space-y-3 sm:space-y-4 text-center">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight">About Me</h2>
          <p className="text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto text-pretty leading-relaxed px-4">
            A passionate software developer dedicated to crafting exceptional digital experiences
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          <Card className="p-5 sm:p-6 space-y-3 sm:space-y-4 hover:shadow-xl hover:scale-105 transition-all duration-300 bg-card/80 backdrop-blur">
            <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-lg bg-primary/10 flex items-center justify-center">
              <GraduationCap className="w-6 h-6 sm:w-7 sm:h-7 text-primary" />
            </div>
            <h3 className="text-lg sm:text-xl font-semibold">Education</h3>
            <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
              Graduate of <span className="text-foreground font-medium">Semicolon Africa</span>, where I honed my skills
              in modern software development practices and methodologies.
            </p>
          </Card>

          <Card className="p-5 sm:p-6 space-y-3 sm:space-y-4 hover:shadow-xl hover:scale-105 transition-all duration-300 bg-card/80 backdrop-blur">
            <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-lg bg-accent/10 flex items-center justify-center">
              <Sparkles className="w-6 h-6 sm:w-7 sm:h-7 text-accent" />
            </div>
            <h3 className="text-lg sm:text-xl font-semibold">Philosophy</h3>
            <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
              Self-driven and passionate about learning. I constantly adapt to new technologies and embrace challenges
              as opportunities for growth.
            </p>
          </Card>

          <Card className="p-5 sm:p-6 space-y-3 sm:space-y-4 hover:shadow-xl hover:scale-105 transition-all duration-300 bg-card/80 backdrop-blur sm:col-span-2 lg:col-span-1">
            <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-lg bg-primary/10 flex items-center justify-center">
              <Globe className="w-6 h-6 sm:w-7 sm:h-7 text-primary" />
            </div>
            <h3 className="text-lg sm:text-xl font-semibold">Web3 Expertise</h3>
            <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
              Deep knowledge of the Web3 ecosystem, blockchain technology, and decentralized applications. Building the
              future of the internet.
            </p>
          </Card>
        </div>
      </div>
    </section>
  )
}
