import Link from "next/link"
import Image from "next/image"
import { ArrowRight, Github, Linkedin, Mail } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

export default function HomePage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 via-white to-purple-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 to-purple-500/10" />
        <div className="relative z-10 max-w-4xl mx-auto px-4 text-center">
          <h1 className="text-5xl md:text-7xl font-bold mb-6">
            Hi, I'm <span className="gradient-text">John Doe</span>
          </h1>
          <p className="text-xl md:text-2xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            Full Stack Developer passionate about creating beautiful, functional web experiences with modern
            technologies.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <Button size="lg" className="gradient-bg text-white hover:opacity-90 transition-opacity">
              <Link href="/projects" className="flex items-center gap-2">
                View My Work
                <ArrowRight className="w-4 h-4" />
              </Link>
            </Button>
            <Button size="lg" variant="outline">
              <Link href="/contact">Get In Touch</Link>
            </Button>
          </div>
          <div className="flex justify-center gap-6">
            <Link href="https://github.com" className="text-muted-foreground hover:text-primary transition-colors">
              <Github className="w-6 h-6" />
            </Link>
            <Link href="https://linkedin.com" className="text-muted-foreground hover:text-primary transition-colors">
              <Linkedin className="w-6 h-6" />
            </Link>
            <Link href="mailto:john@example.com" className="text-muted-foreground hover:text-primary transition-colors">
              <Mail className="w-6 h-6" />
            </Link>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              About <span className="gradient-text">Me</span>
            </h2>
            <p className="text-xl text-muted-foreground">A little bit about my journey and passions.</p>
          </div>
          <div className="flex flex-col md:flex-row items-center gap-8 md:gap-12">
            {/* Will be replaced with image */}
            <div className="w-48 h-48 md:w-64 md:h-64 relative flex-shrink-0">
              <Image
                src="/placeholder-user.jpg"
                alt="John Doe"
                layout="fill"
                objectFit="cover"
                className="rounded-full"
              />
            </div>
            <div className="text-lg text-muted-foreground space-y-4">
              <p>
                Hello! I'm John, a passionate full stack developer based in San Francisco. I love creating digital
                experiences that are not only functional but also beautiful and intuitive.
              </p>
              <p>
                My journey into web development started during college when I built my first website. Since then, I've
                been fascinated by the endless possibilities of the web and have dedicated myself to mastering both
                frontend and backend technologies.
              </p>
              <p>
                When I'm not coding, you can find me exploring new hiking trails, reading about the latest tech
                trends, or experimenting with new recipes in the kitchen.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Projects */}
      <section className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Featured Projects</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Here are some of my recent projects that showcase my skills and passion for development.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredProjects.map((project, index) => (
              <Card key={index} className="group hover:shadow-lg transition-shadow duration-300">
                <CardHeader>
                  <div className="w-full h-48 bg-gradient-to-br from-blue-100 to-purple-100 dark:from-blue-900/20 dark:to-purple-900/20 rounded-lg mb-4 flex items-center justify-center">
                    <div className="text-4xl">{project.icon}</div>
                  </div>
                  <CardTitle className="group-hover:text-primary transition-colors">{project.title}</CardTitle>
                  <CardDescription>{project.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.tech.map((tech) => (
                      <span key={tech} className="px-2 py-1 bg-muted text-muted-foreground text-sm rounded-md">
                        {tech}
                      </span>
                    ))}
                  </div>
                  <Button
                    variant="outline"
                    className="w-full group-hover:bg-primary group-hover:text-primary-foreground transition-colors"
                  >
                    View Project
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
          <div className="text-center mt-12">
            <Button variant="outline" size="lg">
              <Link href="/projects">View All Projects</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Latest Blog Posts */}
      <section className="py-20 px-4 bg-muted/50">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Latest Blog Posts</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Thoughts, tutorials, and insights about web development and technology.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {latestPosts.map((post, index) => (
              <Card key={index} className="group hover:shadow-lg transition-shadow duration-300">
                <CardHeader>
                  <div className="w-full h-48 bg-gradient-to-br from-blue-100 to-purple-100 dark:from-blue-900/20 dark:to-purple-900/20 rounded-lg mb-4" />
                  <CardTitle className="group-hover:text-primary transition-colors">{post.title}</CardTitle>
                  <CardDescription>{post.summary}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center justify-between text-sm text-muted-foreground">
                    <span>{post.date}</span>
                    <span>{post.readTime}</span>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
          <div className="text-center mt-12">
            <Button variant="outline" size="lg">
              <Link href="/blog">Read All Posts</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}

const featuredProjects = [
  {
    title: "E-commerce Platform",
    description: "A full-stack e-commerce solution with React, Node.js, and PostgreSQL.",
    tech: ["React", "Node.js", "PostgreSQL", "Stripe"],
    icon: "🛒",
  },
  {
    title: "Task Management App",
    description: "A collaborative task management tool with real-time updates.",
    tech: ["Next.js", "TypeScript", "Prisma", "Socket.io"],
    icon: "📋",
  },
  {
    title: "Weather Dashboard",
    description: "A beautiful weather dashboard with location-based forecasts.",
    tech: ["React", "OpenWeather API", "Chart.js"],
    icon: "🌤️",
  },
]

const latestPosts = [
  {
    title: "Getting Started with Next.js 14",
    summary: "Learn about the latest features in Next.js 14 and how to get started.",
    date: "Dec 15, 2023",
    readTime: "5 min read",
  },
  {
    title: "Building with Tailwind CSS",
    summary: "Tips and tricks for building beautiful UIs with Tailwind CSS.",
    date: "Dec 10, 2023",
    readTime: "7 min read",
  },
  {
    title: "TypeScript Best Practices",
    summary: "Essential TypeScript patterns for better code quality.",
    date: "Dec 5, 2023",
    readTime: "6 min read",
  },
]
