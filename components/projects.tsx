import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Award, Hospital, Music, ExternalLink, Github } from "lucide-react"

const projects = [
  {
    title: "EduChain",
    description:
      "A Web3-powered learning platform where users earn XP rewards and NFT certificates as they learn. Integrates blockchain technology to provide verifiable credentials and gamified learning experiences.",
    icon: Award,
    tags: ["Web3", "NFTs", "Smart Contracts", "React", "Next.js"],
    color: "bg-primary/10 text-primary",
    liveUrl: "e-du-chain-hghe.vercel.app",
    githubUrl: "",
  },
  {
    title: "EMR System",
    description:
      "Hospital Electronic Medical Records system with comprehensive role-based access control. Doctors, nurses, and administrators each have specific permissions and workflows for secure patient data management.",
    icon: Hospital,
    tags: ["Java", "Spring Boot", "RBAC", "Database", "Security"],
    color: "bg-accent/10 text-accent",
    liveUrl: "https://emr-front-end-liard.vercel.app/",
    githubUrl: "https://github.com/obaturn/EMR-Front-End.git",
  },
  {
    title: "Spotify Clone",
    description:
      "Full-featured music streaming application where users can listen to music and admins can upload and manage songs. Includes playlist management, search functionality, and audio playback controls.",
    icon: Music,
    tags: ["React", "Express.js", "Audio API", "Database"],
    color: "bg-primary/10 text-primary",
    liveUrl: "",
    githubUrl: "",
  },
]

export function Projects() {
  return (
    <section id="projects" className="py-24 px-4 bg-muted/30">
      <div className="max-w-6xl mx-auto space-y-16">
        <div className="space-y-4 text-center">
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight">Featured Projects</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty leading-relaxed">
            A showcase of my work across Web3, healthcare, and entertainment domains
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project) => {
            const Icon = project.icon
            return (
              <Card
                key={project.title}
                className="p-6 space-y-6 hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border-2 hover:border-primary/50"
              >
                <div className={`w-14 h-14 rounded-xl ${project.color} flex items-center justify-center shadow-lg`}>
                  <Icon className="w-7 h-7" />
                </div>

                <div className="space-y-3">
                  <h3 className="text-2xl font-bold">{project.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">{project.description}</p>
                </div>

                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <Badge key={tag} variant="secondary" className="text-xs font-medium">
                      {tag}
                    </Badge>
                  ))}
                </div>

                <div className="flex gap-3 pt-2">
                  <Button
                    size="sm"
                    variant="outline"
                    className="flex-1 gap-2 hover:bg-primary hover:text-primary-foreground transition-all bg-transparent"
                    asChild
                  >
                    <a href={project.liveUrl || "#"} target="_blank" rel="noopener noreferrer">
                      <ExternalLink className="w-4 h-4" />
                      Live Demo
                    </a>
                  </Button>
                  <Button
                    size="sm"
                    variant="outline"
                    className="flex-1 gap-2 hover:bg-accent hover:text-accent-foreground transition-all bg-transparent"
                    asChild
                  >
                    <a href={project.githubUrl || "#"} target="_blank" rel="noopener noreferrer">
                      <Github className="w-4 h-4" />
                      Code
                    </a>
                  </Button>
                </div>
              </Card>
            )
          })}
        </div>
      </div>
    </section>
  )
}
