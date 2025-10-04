import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Mail, Phone, MessageCircle } from "lucide-react"

const contactMethods = [
  {
    icon: Mail,
    label: "Email",
    value: "akintoyetoluwalase912@gmail.com",
    href: "mailto:akintoyetoluwalase912@gmail.com",
    color: "bg-primary/10 text-primary",
  },
  {
    icon: Phone,
    label: "Phone",
    value: "08026554250",
    href: "tel:+2348026554250",
    color: "bg-accent/10 text-accent",
  },
  {
    icon: MessageCircle,
    label: "WhatsApp",
    value: "08104375142",
    href: "https://wa.me/2348104375142",
    color: "bg-primary/10 text-primary",
  },
]

export function Contact() {
  return (
    <section id="contact" className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto space-y-10 sm:space-y-12">
        <div className="space-y-3 sm:space-y-4 text-center">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight">Get In Touch</h2>
          <p className="text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto text-pretty leading-relaxed px-4">
            Have a project in mind or want to collaborate? I'd love to hear from you!
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {contactMethods.map((method) => {
            const Icon = method.icon
            return (
              <Card
                key={method.label}
                className="p-5 sm:p-6 space-y-3 sm:space-y-4 hover:shadow-xl hover:scale-105 transition-all duration-300 bg-card/80 backdrop-blur"
              >
                <div
                  className={`w-12 h-12 sm:w-14 sm:h-14 rounded-lg ${method.color} flex items-center justify-center`}
                >
                  <Icon className="w-6 h-6 sm:w-7 sm:h-7" />
                </div>
                <div className="space-y-2">
                  <h3 className="text-base sm:text-lg font-semibold">{method.label}</h3>
                  <p className="text-xs sm:text-sm text-muted-foreground break-all">{method.value}</p>
                </div>
                <Button
                  variant="outline"
                  className="w-full bg-transparent hover:bg-primary hover:text-primary-foreground transition-all"
                  asChild
                >
                  <a href={method.href} target="_blank" rel="noopener noreferrer">
                    Contact via {method.label}
                  </a>
                </Button>
              </Card>
            )
          })}
        </div>

        <div className="text-center pt-6 sm:pt-8">
          <p className="text-sm sm:text-base text-muted-foreground px-4">
            © 2025 Akintoye Toluwalase. Built with Next.js and passion.
          </p>
        </div>
      </div>
    </section>
  )
}
