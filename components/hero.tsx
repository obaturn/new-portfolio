import { Button } from "@/components/ui/button"
import { ArrowDown, Github, Linkedin } from "lucide-react"
import Image from "next/image"

export function Hero() {
  return (
    <section className="min-h-screen flex items-center justify-center px-4 sm:px-6 lg:px-8 py-16 sm:py-20 relative overflow-hidden hero-gradient">
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-10 sm:top-20 left-5 sm:left-10 w-48 sm:w-72 h-48 sm:h-72 bg-primary/20 rounded-full blur-3xl animate-float" />
        <div
          className="absolute bottom-10 sm:bottom-20 right-5 sm:right-10 w-64 sm:w-96 h-64 sm:h-96 bg-accent/20 rounded-full blur-3xl animate-float"
          style={{ animationDelay: "2s" }}
        />
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-72 sm:w-[500px] h-72 sm:h-[500px] bg-primary/10 rounded-full blur-3xl animate-float"
          style={{ animationDelay: "4s" }}
        />
      </div>

      <div className="max-w-5xl mx-auto text-center space-y-8 sm:space-y-10">
        <div className="flex justify-center mb-6 sm:mb-8">
          <div className="relative w-32 h-32 sm:w-40 sm:h-40 lg:w-48 lg:h-48 rounded-full overflow-hidden border-4 border-primary shadow-2xl hover:scale-105 transition-transform duration-300">
            <Image
              src="https://res.cloudinary.com/dkrpginfm/image/upload/v1759566864/Untitled_k5v0vo.jpg"
              alt="Akintoye Toluwalase"
              fill
              className="object-cover"
              priority
            />
            <div className="absolute inset-0 bg-gradient-to-t from-primary/20 to-transparent" />
          </div>
        </div>

        <div className="space-y-4 sm:space-y-6">
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight text-balance gradient-text px-4">
            Akintoye Toluwalase
          </h1>
          <p className="text-lg sm:text-xl md:text-2xl text-muted-foreground font-mono px-4">
            Full-Stack Developer & Web3 Enthusiast
          </p>
        </div>

        <p className="text-base sm:text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto text-pretty leading-relaxed px-4">
          I build scalable, innovative applications across the full stack—from backend systems to modern frontends and
          Web3 experiences. Passionate about creating solutions that make a difference.
        </p>

        <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center items-center pt-4 sm:pt-6 px-4">
          <Button
            size="lg"
            className="w-full sm:w-auto bg-primary hover:bg-primary/90 text-primary-foreground shadow-lg hover:shadow-xl hover:scale-105 transition-all"
            asChild
          >
            <a href="#projects">View My Work</a>
          </Button>
          <Button
            size="lg"
            variant="outline"
            className="w-full sm:w-auto border-2 hover:bg-accent hover:text-accent-foreground hover:border-accent hover:scale-105 transition-all bg-transparent"
            asChild
          >
            <a href="#contact">Get In Touch</a>
          </Button>
        </div>

        <div className="flex gap-4 justify-center items-center pt-4">
          <a
            href="https://github.com/obaturn"
            target="_blank"
            rel="noopener noreferrer"
            className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-card hover:bg-primary hover:text-primary-foreground flex items-center justify-center transition-all hover:scale-110 shadow-md"
            aria-label="GitHub Profile"
          >
            <Github className="w-5 h-5 sm:w-6 sm:h-6" />
          </a>
          <a
            href="www.linkedin.com/in/akintoye-toluwalase-609650302"
            target="_blank"
            rel="noopener noreferrer"
            className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-card hover:bg-primary hover:text-primary-foreground flex items-center justify-center transition-all hover:scale-110 shadow-md"
            aria-label="LinkedIn Profile"
          >
            <Linkedin className="w-5 h-5 sm:w-6 sm:h-6" />
          </a>
        </div>

        <div className="absolute bottom-4 sm:bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <a href="#about" aria-label="Scroll to about section">
            <ArrowDown className="w-5 h-5 sm:w-6 sm:h-6 text-muted-foreground" />
          </a>
        </div>
      </div>
    </section>
  )
}
