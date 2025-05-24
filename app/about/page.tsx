import type { Metadata } from "next"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Github, Linkedin, Mail, Download } from "lucide-react"
import Link from "next/link"

export const metadata: Metadata = {
  title: "About - John Doe",
  description: "Learn more about John Doe, a full stack developer passionate about modern web technologies.",
}

export default function AboutPage() {
  return (
    <div className="min-h-screen pt-20 pb-16">
      <div className="max-w-4xl mx-auto px-4">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            About <span className="gradient-text">Me</span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Passionate full stack developer with a love for creating beautiful, functional web experiences.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Bio Section */}
          <div className="lg:col-span-2 space-y-8">
            <Card>
              <CardHeader>
                <CardTitle>My Story</CardTitle>
              </CardHeader>
              <CardContent className="prose prose-gray dark:prose-invert max-w-none">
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
                  trends, or experimenting with new recipes in the kitchen. I believe that diverse experiences make me a
                  better developer and problem solver.
                </p>
                <p>
                  I'm always excited to work on new projects and collaborate with other developers. Feel free to reach
                  out if you'd like to work together or just chat about technology!
                </p>
              </CardContent>
            </Card>

            {/* Experience */}
            <Card>
              <CardHeader>
                <CardTitle>Experience</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                {experience.map((job, index) => (
                  <div key={index} className="border-l-2 border-primary pl-4">
                    <h3 className="font-semibold text-lg">{job.title}</h3>
                    <p className="text-primary font-medium">{job.company}</p>
                    <p className="text-sm text-muted-foreground mb-2">{job.period}</p>
                    <p className="text-muted-foreground">{job.description}</p>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-8">
            {/* Contact Info */}
            <Card>
              <CardHeader>
                <CardTitle>Get In Touch</CardTitle>
                <CardDescription>Let's connect and discuss opportunities</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <Button variant="outline" className="w-full justify-start">
                  <Link href="mailto:john@example.com" className="flex items-center gap-2">
                    <Mail className="w-4 h-4" />
                    john@example.com
                  </Link>
                </Button>
                <Button variant="outline" className="w-full justify-start">
                  <Link href="https://github.com" className="flex items-center gap-2">
                    <Github className="w-4 h-4" />
                    GitHub
                  </Link>
                </Button>
                <Button variant="outline" className="w-full justify-start">
                  <Link href="https://linkedin.com" className="flex items-center gap-2">
                    <Linkedin className="w-4 h-4" />
                    LinkedIn
                  </Link>
                </Button>
                <Button className="w-full gradient-bg text-white hover:opacity-90">
                  <Download className="w-4 h-4 mr-2" />
                  Download Resume
                </Button>
              </CardContent>
            </Card>

            {/* Skills */}
            <Card>
              <CardHeader>
                <CardTitle>Technologies</CardTitle>
                <CardDescription>Tools and technologies I work with</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {skillCategories.map((category, index) => (
                    <div key={index}>
                      <h4 className="font-medium mb-2">{category.name}</h4>
                      <div className="flex flex-wrap gap-2">
                        {category.skills.map((skill) => (
                          <Badge key={skill} variant="secondary">
                            {skill}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}

const experience = [
  {
    title: "Senior Full Stack Developer",
    company: "Tech Innovations Inc.",
    period: "2022 - Present",
    description:
      "Lead development of web applications using React, Node.js, and cloud technologies. Mentor junior developers and architect scalable solutions.",
  },
  {
    title: "Full Stack Developer",
    company: "Digital Solutions Co.",
    period: "2020 - 2022",
    description:
      "Developed and maintained multiple client projects using modern web technologies. Collaborated with design teams to implement pixel-perfect UIs.",
  },
  {
    title: "Frontend Developer",
    company: "StartupXYZ",
    period: "2019 - 2020",
    description:
      "Built responsive web applications with React and TypeScript. Implemented design systems and improved application performance.",
  },
]

const skillCategories = [
  {
    name: "Frontend",
    skills: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Framer Motion"],
  },
  {
    name: "Backend",
    skills: ["Node.js", "Express", "PostgreSQL", "MongoDB", "Prisma"],
  },
  {
    name: "Tools",
    skills: ["Git", "Docker", "AWS", "Vercel", "Figma"],
  },
]
