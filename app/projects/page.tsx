import type { Metadata } from "next"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Github, ExternalLink } from "lucide-react"
import Link from "next/link"

export const metadata: Metadata = {
  title: "Projects - John Doe",
  description: "A collection of my development projects and work.",
}

export default function ProjectsPage() {
  return (
    <div className="min-h-screen pt-20 pb-16">
      <div className="max-w-6xl mx-auto px-4">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            My <span className="gradient-text">Projects</span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            A collection of projects I've worked on, showcasing different technologies and approaches to
            problem-solving.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <Card key={index} className="group hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
              <CardHeader>
                <div className="w-full h-48 bg-gradient-to-br from-blue-100 to-purple-100 dark:from-blue-900/20 dark:to-purple-900/20 rounded-lg mb-4 flex items-center justify-center">
                  <div className="text-6xl">{project.icon}</div>
                </div>
                <CardTitle className="group-hover:text-primary transition-colors">{project.title}</CardTitle>
                <CardDescription>{project.description}</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.techStack.map((tech) => (
                    <Badge key={tech} variant="secondary">
                      {tech}
                    </Badge>
                  ))}
                </div>
                <div className="flex gap-2">
                  {project.githubLink && (
                    <Button variant="outline" size="sm" className="flex-1">
                      <Link href={project.githubLink} className="flex items-center gap-2">
                        <Github className="w-4 h-4" />
                        Code
                      </Link>
                    </Button>
                  )}
                  {project.demoLink && (
                    <Button size="sm" className="flex-1 gradient-bg text-white hover:opacity-90">
                      <Link href={project.demoLink} className="flex items-center gap-2">
                        <ExternalLink className="w-4 h-4" />
                        Demo
                      </Link>
                    </Button>
                  )}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  )
}

const projects = [
  {
    title: "E-commerce Platform",
    description:
      "A full-featured e-commerce platform with user authentication, product management, shopping cart, and payment processing using Stripe.",
    techStack: ["Next.js", "TypeScript", "Prisma", "PostgreSQL", "Stripe", "Tailwind CSS"],
    githubLink: "https://github.com/johndoe/ecommerce-platform",
    demoLink: "https://ecommerce-demo.vercel.app",
    icon: "🛒",
  },
  {
    title: "Task Management App",
    description:
      "A collaborative task management application with real-time updates, team collaboration features, and project organization.",
    techStack: ["React", "Node.js", "Socket.io", "MongoDB", "Express", "Material-UI"],
    githubLink: "https://github.com/johndoe/task-manager",
    demoLink: "https://taskmanager-demo.vercel.app",
    icon: "📋",
  },
  {
    title: "Weather Dashboard",
    description:
      "A beautiful weather dashboard that provides current weather conditions, forecasts, and weather maps for any location worldwide.",
    techStack: ["React", "OpenWeather API", "Chart.js", "Styled Components"],
    githubLink: "https://github.com/johndoe/weather-dashboard",
    demoLink: "https://weather-demo.vercel.app",
    icon: "🌤️",
  },
  {
    title: "Blog Platform",
    description: "A modern blog platform with markdown support, syntax highlighting, and a clean reading experience.",
    techStack: ["Next.js", "MDX", "Contentlayer", "Tailwind CSS"],
    githubLink: "https://github.com/johndoe/blog-platform",
    demoLink: "https://blog-demo.vercel.app",
    icon: "📝",
  },
  {
    title: "Portfolio Website",
    description:
      "A responsive portfolio website showcasing projects, skills, and experience with smooth animations and modern design.",
    techStack: ["Next.js", "Framer Motion", "Tailwind CSS", "TypeScript"],
    githubLink: "https://github.com/johndoe/portfolio",
    demoLink: "https://johndoe.dev",
    icon: "💼",
  },
  {
    title: "Chat Application",
    description: "A real-time chat application with multiple rooms, user authentication, and message history.",
    techStack: ["React", "Socket.io", "Node.js", "Express", "MongoDB"],
    githubLink: "https://github.com/johndoe/chat-app",
    demoLink: "https://chat-demo.vercel.app",
    icon: "💬",
  },
]
