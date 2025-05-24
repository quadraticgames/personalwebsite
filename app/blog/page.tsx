import type { Metadata } from "next"
import Link from "next/link"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { CalendarDays, Clock } from "lucide-react"

export const metadata: Metadata = {
  title: "Blog - John Doe",
  description: "Articles about web development, programming, and technology.",
}

export default function BlogPage() {
  return (
    <div className="min-h-screen pt-20 pb-16">
      <div className="max-w-4xl mx-auto px-4">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            My <span className="gradient-text">Blog</span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Thoughts, tutorials, and insights about web development, programming, and the latest technologies.
          </p>
        </div>

        <div className="space-y-8">
          {blogPosts.map((post, index) => (
            <Card key={index} className="group hover:shadow-lg transition-all duration-300">
              <CardHeader>
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-4">
                  <div className="flex flex-wrap gap-2">
                    {post.tags.map((tag) => (
                      <Badge key={tag} variant="secondary">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                  <div className="flex items-center gap-4 text-sm text-muted-foreground">
                    <div className="flex items-center gap-1">
                      <CalendarDays className="w-4 h-4" />
                      {post.publishedAt}
                    </div>
                    <div className="flex items-center gap-1">
                      <Clock className="w-4 h-4" />
                      {post.readTime}
                    </div>
                  </div>
                </div>
                <Link href={`/blog/${post.slug}`}>
                  <CardTitle className="text-2xl group-hover:text-primary transition-colors cursor-pointer">
                    {post.title}
                  </CardTitle>
                </Link>
                <CardDescription className="text-base">{post.summary}</CardDescription>
              </CardHeader>
              <CardContent>
                <Link href={`/blog/${post.slug}`} className="text-primary hover:underline font-medium">
                  Read more →
                </Link>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  )
}

const blogPosts = [
  {
    title: "Getting Started with Next.js 14",
    slug: "getting-started-with-nextjs-14",
    summary:
      "Learn about the latest features in Next.js 14, including the App Router, Server Components, and improved performance optimizations.",
    publishedAt: "Dec 15, 2023",
    readTime: "5 min read",
    tags: ["Next.js", "React", "Web Development"],
  },
  {
    title: "Building Beautiful UIs with Tailwind CSS",
    slug: "building-with-tailwind-css",
    summary:
      "Discover tips and tricks for creating stunning user interfaces with Tailwind CSS, including custom components and responsive design patterns.",
    publishedAt: "Dec 10, 2023",
    readTime: "7 min read",
    tags: ["Tailwind CSS", "CSS", "UI/UX"],
  },
  {
    title: "TypeScript Best Practices for React Developers",
    slug: "typescript-best-practices",
    summary:
      "Essential TypeScript patterns and practices that will help you write better, more maintainable React applications.",
    publishedAt: "Dec 5, 2023",
    readTime: "6 min read",
    tags: ["TypeScript", "React", "Best Practices"],
  },
  {
    title: "State Management in Modern React Applications",
    slug: "state-management-react",
    summary:
      "A comprehensive guide to state management options in React, from useState to Zustand and everything in between.",
    publishedAt: "Nov 28, 2023",
    readTime: "8 min read",
    tags: ["React", "State Management", "JavaScript"],
  },
  {
    title: "Building Performant Web Applications",
    slug: "building-performant-web-apps",
    summary:
      "Learn techniques and strategies for optimizing web application performance, including code splitting, lazy loading, and caching.",
    publishedAt: "Nov 20, 2023",
    readTime: "10 min read",
    tags: ["Performance", "Web Development", "Optimization"],
  },
]
