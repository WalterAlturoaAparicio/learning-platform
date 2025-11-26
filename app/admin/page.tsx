"use client"

import { useState } from "react"
import { Navigation } from "@/components/navigation"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { BookOpen, Plus, Video, FileText, Zap, Users, Edit, Trash2, Eye } from "lucide-react"

const learningPaths = [
  {
    id: 1,
    title: "React Advanced Patterns",
    description: "Master advanced React concepts and patterns",
    lessons: 12,
    students: 45,
    status: "published",
    professor: "Dr. Sarah Chen",
  },
  {
    id: 2,
    title: "TypeScript Fundamentals",
    description: "Learn TypeScript from basics to advanced",
    lessons: 8,
    students: 32,
    status: "draft",
    professor: "Prof. Michael Rodriguez",
  },
  {
    id: 3,
    title: "Node.js Backend Development",
    description: "Build scalable backend applications",
    lessons: 15,
    students: 28,
    status: "published",
    professor: "Dr. Emily Watson",
  },
]

const lessonTypes = [
  { value: "text", label: "Text Lesson", icon: FileText, color: "bg-blue-500/10 text-blue-500" },
  { value: "video", label: "Video Lesson", icon: Video, color: "bg-green-500/10 text-green-500" },
  { value: "interactive", label: "Interactive Exercise", icon: Zap, color: "bg-purple-500/10 text-purple-500" },
]

export default function AdminPage() {
  const [isCreatePathOpen, setIsCreatePathOpen] = useState(false)
  const [isCreateLessonOpen, setIsCreateLessonOpen] = useState(false)
  const [selectedPath, setSelectedPath] = useState<number | null>(null)

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      <main className="py-8 w-full max-w-screen-xl mx-auto px-4 ">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-balance mb-2">Admin Dashboard</h1>
            <p className="text-muted-foreground text-pretty">
              Manage learning paths, lessons, and track student progress
            </p>
          </div>

          <Dialog open={isCreatePathOpen} onOpenChange={setIsCreatePathOpen}>
            <DialogTrigger asChild>
              <Button>
                <Plus className="h-4 w-4 mr-2" />
                Create Learning Path
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[600px]">
              <DialogHeader>
                <DialogTitle>Create New Learning Path</DialogTitle>
                <DialogDescription>Set up a new learning path with lessons and assignments</DialogDescription>
              </DialogHeader>
              <div className="grid gap-4 py-4">
                <div className="grid gap-2">
                  <Label htmlFor="title">Path Title</Label>
                  <Input id="title" placeholder="e.g., Advanced React Patterns" />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="description">Description</Label>
                  <Textarea id="description" placeholder="Describe what students will learn..." />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="professor">Professor</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Select a professor" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="sarah">Dr. Sarah Chen</SelectItem>
                      <SelectItem value="michael">Prof. Michael Rodriguez</SelectItem>
                      <SelectItem value="emily">Dr. Emily Watson</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="difficulty">Difficulty Level</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Select difficulty" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="beginner">Beginner</SelectItem>
                      <SelectItem value="intermediate">Intermediate</SelectItem>
                      <SelectItem value="advanced">Advanced</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <div className="flex justify-end gap-3">
                <Button variant="outline" onClick={() => setIsCreatePathOpen(false)}>
                  Cancel
                </Button>
                <Button onClick={() => setIsCreatePathOpen(false)}>Create Path</Button>
              </div>
            </DialogContent>
          </Dialog>
        </div>

        <Tabs defaultValue="paths" className="space-y-6">
          <TabsList>
            <TabsTrigger value="paths">Learning Paths</TabsTrigger>
            <TabsTrigger value="lessons">Lessons</TabsTrigger>
            <TabsTrigger value="students">Students</TabsTrigger>
          </TabsList>

          <TabsContent value="paths" className="space-y-6">
            <div className="grid gap-4">
              {learningPaths.map((path) => (
                <Card key={path.id}>
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div>
                        <CardTitle className="flex items-center gap-2">
                          {path.title}
                          <Badge variant={path.status === "published" ? "default" : "secondary"}>{path.status}</Badge>
                        </CardTitle>
                        <CardDescription className="mt-2">{path.description}</CardDescription>
                        <div className="flex items-center gap-4 mt-3 text-sm text-muted-foreground">
                          <span className="flex items-center gap-1">
                            <BookOpen className="h-4 w-4" />
                            {path.lessons} lessons
                          </span>
                          <span className="flex items-center gap-1">
                            <Users className="h-4 w-4" />
                            {path.students} students
                          </span>
                          <span>Professor: {path.professor}</span>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <Button variant="ghost" size="sm">
                          <Eye className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="sm">
                          <Edit className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="sm" className="text-destructive hover:text-destructive">
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  </CardHeader>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="lessons" className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-semibold">Lesson Management</h2>
              <Dialog open={isCreateLessonOpen} onOpenChange={setIsCreateLessonOpen}>
                <DialogTrigger asChild>
                  <Button>
                    <Plus className="h-4 w-4 mr-2" />
                    Add Lesson
                  </Button>
                </DialogTrigger>
                <DialogContent className="sm:max-w-[600px]">
                  <DialogHeader>
                    <DialogTitle>Create New Lesson</DialogTitle>
                    <DialogDescription>Add a new lesson to a learning path</DialogDescription>
                  </DialogHeader>
                  <div className="grid gap-4 py-4">
                    <div className="grid gap-2">
                      <Label htmlFor="lesson-title">Lesson Title</Label>
                      <Input id="lesson-title" placeholder="e.g., Introduction to Hooks" />
                    </div>
                    <div className="grid gap-2">
                      <Label htmlFor="lesson-path">Learning Path</Label>
                      <Select>
                        <SelectTrigger>
                          <SelectValue placeholder="Select a learning path" />
                        </SelectTrigger>
                        <SelectContent>
                          {learningPaths.map((path) => (
                            <SelectItem key={path.id} value={path.id.toString()}>
                              {path.title}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="grid gap-2">
                      <Label>Lesson Type</Label>
                      <div className="grid grid-cols-3 gap-3">
                        {lessonTypes.map((type) => (
                          <Card key={type.value} className="cursor-pointer hover:bg-accent transition-colors">
                            <CardContent className="flex flex-col items-center gap-2 p-4">
                              <div className={`flex h-10 w-10 items-center justify-center rounded-lg ${type.color}`}>
                                <type.icon className="h-5 w-5" />
                              </div>
                              <span className="text-sm font-medium">{type.label}</span>
                            </CardContent>
                          </Card>
                        ))}
                      </div>
                    </div>
                    <div className="grid gap-2">
                      <Label htmlFor="lesson-content">Content</Label>
                      <Textarea
                        id="lesson-content"
                        placeholder="Enter lesson content, video URL, or exercise instructions..."
                        className="min-h-[100px]"
                      />
                    </div>
                  </div>
                  <div className="flex justify-end gap-3">
                    <Button variant="outline" onClick={() => setIsCreateLessonOpen(false)}>
                      Cancel
                    </Button>
                    <Button onClick={() => setIsCreateLessonOpen(false)}>Create Lesson</Button>
                  </div>
                </DialogContent>
              </Dialog>
            </div>

            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {lessonTypes.map((type) => (
                <Card key={type.value}>
                  <CardHeader>
                    <div className="flex items-center gap-3">
                      <div className={`flex h-10 w-10 items-center justify-center rounded-lg ${type.color}`}>
                        <type.icon className="h-5 w-5" />
                      </div>
                      <div>
                        <CardTitle className="text-lg">{type.label}</CardTitle>
                        <CardDescription>
                          {type.value === "text" && "Written content and reading materials"}
                          {type.value === "video" && "Video lectures and demonstrations"}
                          {type.value === "interactive" && "Hands-on exercises and quizzes"}
                        </CardDescription>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold mb-1">
                      {type.value === "text" && "24"}
                      {type.value === "video" && "18"}
                      {type.value === "interactive" && "12"}
                    </div>
                    <p className="text-sm text-muted-foreground">Active lessons</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="students" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Student Overview</CardTitle>
                <CardDescription>Monitor student progress and engagement</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid gap-4 md:grid-cols-3">
                  <div className="text-center">
                    <div className="text-2xl font-bold">105</div>
                    <p className="text-sm text-muted-foreground">Total Students</p>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold">87%</div>
                    <p className="text-sm text-muted-foreground">Average Completion</p>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold">4.8</div>
                    <p className="text-sm text-muted-foreground">Average Rating</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  )
}
