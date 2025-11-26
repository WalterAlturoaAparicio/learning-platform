import { Navigation } from "@/components/navigation"
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { BookOpen, Clock, Users, Star, Play, CheckCircle } from "lucide-react"

const learningPaths = [
  {
    id: 1,
    title: "React Advanced Patterns",
    description:
      "Master advanced React concepts including custom hooks, context patterns, and performance optimization techniques.",
    professor: "Dr. Sarah Chen",
    duration: "8 weeks",
    lessons: 12,
    students: 45,
    rating: 4.8,
    difficulty: "Advanced",
    progress: 65,
    status: "in-progress",
    tags: ["React", "JavaScript", "Frontend"],
  },
  {
    id: 2,
    title: "TypeScript Fundamentals",
    description:
      "Learn TypeScript from basics to advanced concepts, including type systems, generics, and integration with React.",
    professor: "Prof. Michael Rodriguez",
    duration: "6 weeks",
    lessons: 8,
    students: 32,
    rating: 4.9,
    difficulty: "Intermediate",
    progress: 30,
    status: "in-progress",
    tags: ["TypeScript", "JavaScript", "Types"],
  },
  {
    id: 3,
    title: "Node.js Backend Development",
    description:
      "Build scalable backend applications with Node.js, Express, and modern database technologies.",
    professor: "Dr. Emily Watson",
    duration: "10 weeks",
    lessons: 15,
    students: 28,
    rating: 4.7,
    difficulty: "Intermediate",
    progress: 0,
    status: "not-started",
    tags: ["Node.js", "Backend", "API"],
  },
  {
    id: 4,
    title: "JavaScript Fundamentals",
    description:
      "Complete guide to JavaScript fundamentals, ES6+ features, and modern development practices.",
    professor: "Dr. Sarah Chen",
    duration: "4 weeks",
    lessons: 10,
    students: 67,
    rating: 4.6,
    difficulty: "Beginner",
    progress: 100,
    status: "completed",
    tags: ["JavaScript", "Fundamentals", "ES6"],
  },
]

const getDifficultyColor = (difficulty: string) => {
  switch (difficulty) {
    case "Beginner":
      return "bg-green-500/10 text-green-500"
    case "Intermediate":
      return "bg-yellow-500/10 text-yellow-500"
    case "Advanced":
      return "bg-red-500/10 text-red-500"
    default:
      return "bg-gray-500/10 text-gray-500"
  }
}

const getStatusColor = (status: string) => {
  switch (status) {
    case "completed":
      return "bg-green-500/10 text-green-500"
    case "in-progress":
      return "bg-blue-500/10 text-blue-500"
    case "not-started":
      return "bg-gray-500/10 text-gray-500"
    default:
      return "bg-gray-500/10 text-gray-500"
  }
}

export default function LearningPathsPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      <main className="py-8 w-full max-w-screen-xl mx-auto px-4">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-balance mb-2">
            Algebra Lineal
          </h1>
          <p className="text-muted-foreground text-pretty">
            Materia de ingenieria de 1er semestre.
          </p>
          <div className="h-60 flex items-center justify-center">
            <img
              className="max-h-full w-auto"
              src="https://upload.wikimedia.org/wikipedia/commons/thumb/2/2f/Linear_subspaces_with_shading.svg/1200px-Linear_subspaces_with_shading.svg.png"
              alt=""
            />
          </div>
        </div>

        <div className="grid gap-6 grid-cols-3">
          {learningPaths.map((path) => (
            <Card key={path.id} className="overflow-hidden">
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <CardTitle className="text-xl">{path.title}</CardTitle>
                      <Badge className={getDifficultyColor(path.difficulty)}>
                        {path.difficulty}
                      </Badge>
                      {path.status === "completed" && (
                        <Badge className={getStatusColor(path.status)}>
                          <CheckCircle className="h-3 w-3 mr-1" />
                          Completed
                        </Badge>
                      )}
                    </div>
                    <CardDescription className="text-base mb-4">
                      {path.description}
                    </CardDescription>

                    <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground mb-4">
                      <span className="flex items-center gap-1">
                        <BookOpen className="h-4 w-4" />
                        {path.lessons} lessons
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock className="h-4 w-4" />
                        {path.duration}
                      </span>
                      <span className="flex items-center gap-1">
                        <Users className="h-4 w-4" />
                        {path.students} students
                      </span>
                      <span className="flex items-center gap-1">
                        <Star className="h-4 w-4 fill-current text-yellow-500" />
                        {path.rating}
                      </span>
                      <span>by {path.professor}</span>
                    </div>

                    <div className="flex flex-wrap gap-2 mb-4">
                      {path.tags.map((tag) => (
                        <Badge key={tag} variant="outline" className="text-xs">
                          {tag}
                        </Badge>
                      ))}
                    </div>

                    <Button
                      size="lg"
                      variant={
                        path.status === "completed" ? "outline" : "default"
                      }
                    >
                      <Play className="h-4 w-4 mr-2" />
                      {path.status === "completed"
                        ? "Review"
                        : path.status === "in-progress"
                        ? "Continue"
                        : "Start"}
                    </Button>
                  </div>
                </div>
              </CardHeader>
            </Card>
          ))}
        </div>
      </main>
    </div>
  )
}
