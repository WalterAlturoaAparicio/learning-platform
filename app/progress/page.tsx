"use client"

import { Navigation } from "@/components/navigation"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { CheckCircle, Circle, Clock, BookOpen, Target, TrendingUp, Calendar, ArrowRight } from "lucide-react"
import { cn } from "@/lib/utils"

const learningRoadmap = [
  {
    id: 1,
    title: "JavaScript Fundamentals",
    description: "Master the basics of JavaScript programming",
    status: "completed",
    progress: 100,
    lessons: 10,
    completedLessons: 10,
    estimatedTime: "4 weeks",
    completedDate: "2024-01-15",
  },
  {
    id: 2,
    title: "React Advanced Patterns",
    description: "Learn advanced React concepts and patterns",
    status: "in-progress",
    progress: 65,
    lessons: 12,
    completedLessons: 8,
    estimatedTime: "8 weeks",
    currentLesson: "Custom Hooks Deep Dive",
  },
  {
    id: 3,
    title: "TypeScript Fundamentals",
    description: "Add type safety to your JavaScript applications",
    status: "in-progress",
    progress: 30,
    lessons: 8,
    completedLessons: 2,
    estimatedTime: "6 weeks",
    currentLesson: "Type Guards and Assertions",
  },
  {
    id: 4,
    title: "Node.js Backend Development",
    description: "Build scalable backend applications",
    status: "upcoming",
    progress: 0,
    lessons: 15,
    completedLessons: 0,
    estimatedTime: "10 weeks",
    prerequisite: "Complete TypeScript Fundamentals",
  },
  {
    id: 5,
    title: "Full-Stack Project",
    description: "Build a complete application using all learned skills",
    status: "upcoming",
    progress: 0,
    lessons: 6,
    completedLessons: 0,
    estimatedTime: "4 weeks",
    prerequisite: "Complete Node.js Backend Development",
  },
]

const weeklyProgress = [
  { week: "Week 1", completed: 3, target: 4 },
  { week: "Week 2", completed: 5, target: 4 },
  { week: "Week 3", completed: 2, target: 4 },
  { week: "Week 4", completed: 4, target: 4 },
  { week: "This Week", completed: 2, target: 4 },
]

const getStatusIcon = (status: string) => {
  switch (status) {
    case "completed":
      return <CheckCircle className="h-5 w-5 text-green-500" />
    case "in-progress":
      return <Clock className="h-5 w-5 text-blue-500" />
    case "upcoming":
      return <Circle className="h-5 w-5 text-muted-foreground" />
    default:
      return <Circle className="h-5 w-5 text-muted-foreground" />
  }
}

const getStatusColor = (status: string) => {
  switch (status) {
    case "completed":
      return "bg-green-500/10 text-green-500"
    case "in-progress":
      return "bg-blue-500/10 text-blue-500"
    case "upcoming":
      return "bg-gray-500/10 text-gray-500"
    default:
      return "bg-gray-500/10 text-gray-500"
  }
}

export default function ProgressPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      <main className="py-8 w-full max-w-screen-xl mx-auto px-4">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-balance mb-2">Learning Progress</h1>
          <p className="text-muted-foreground text-pretty">Track your learning journey and see what's coming next</p>
        </div>

        <Tabs defaultValue="roadmap" className="space-y-6">
          <TabsList>
            <TabsTrigger value="roadmap">Learning Roadmap</TabsTrigger>
            <TabsTrigger value="weekly">Weekly Progress</TabsTrigger>
            <TabsTrigger value="achievements">Achievements</TabsTrigger>
          </TabsList>

          <TabsContent value="roadmap" className="space-y-6">
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4 mb-8">
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Completed Paths</CardTitle>
                  <CheckCircle className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">1</div>
                  <p className="text-xs text-muted-foreground">JavaScript Fundamentals</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">In Progress</CardTitle>
                  <Clock className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">2</div>
                  <p className="text-xs text-muted-foreground">React & TypeScript</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Total Lessons</CardTitle>
                  <BookOpen className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">20/51</div>
                  <p className="text-xs text-muted-foreground">39% complete</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Estimated Time</CardTitle>
                  <Target className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">18 weeks</div>
                  <p className="text-xs text-muted-foreground">To complete all paths</p>
                </CardContent>
              </Card>
            </div>

            <div className="space-y-4">
              {learningRoadmap.map((path, index) => (
                <div key={path.id} className="relative">
                  {index < learningRoadmap.length - 1 && <div className="absolute left-6 top-16 w-0.5 h-8 bg-border" />}

                  <Card
                    className={cn(
                      "transition-all duration-200",
                      path.status === "in-progress" && "ring-2 ring-primary/20",
                      path.status === "upcoming" && "opacity-75",
                    )}
                  >
                    <CardHeader>
                      <div className="flex items-start gap-4">
                        <div className="flex-shrink-0 mt-1">{getStatusIcon(path.status)}</div>

                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-2">
                            <CardTitle className="text-lg">{path.title}</CardTitle>
                            <Badge className={getStatusColor(path.status)}>{path.status.replace("-", " ")}</Badge>
                          </div>

                          <CardDescription className="mb-4">{path.description}</CardDescription>

                          <div className="flex items-center gap-6 text-sm text-muted-foreground mb-4">
                            <span>
                              {path.completedLessons}/{path.lessons} lessons
                            </span>
                            <span>{path.estimatedTime}</span>
                            {path.completedDate && (
                              <span className="flex items-center gap-1">
                                <Calendar className="h-4 w-4" />
                                Completed {path.completedDate}
                              </span>
                            )}
                          </div>

                          {path.progress > 0 && (
                            <div className="space-y-2 mb-4">
                              <div className="flex items-center justify-between text-sm">
                                <span className="text-muted-foreground">Progress</span>
                                <span className="font-medium">{path.progress}%</span>
                              </div>
                              <Progress value={path.progress} className="h-2" />
                            </div>
                          )}

                          {path.currentLesson && (
                            <div className="flex items-center gap-2 text-sm">
                              <span className="text-muted-foreground">Current:</span>
                              <span className="font-medium">{path.currentLesson}</span>
                            </div>
                          )}

                          {path.prerequisite && (
                            <div className="flex items-center gap-2 text-sm text-muted-foreground">
                              <span>Prerequisite:</span>
                              <span>{path.prerequisite}</span>
                            </div>
                          )}
                        </div>

                        <div className="flex-shrink-0">
                          {path.status === "in-progress" && (
                            <Button>
                              Continue
                              <ArrowRight className="h-4 w-4 ml-2" />
                            </Button>
                          )}
                          {path.status === "completed" && <Button variant="outline">Review</Button>}
                          {path.status === "upcoming" && (
                            <Button variant="ghost" disabled>
                              Locked
                            </Button>
                          )}
                        </div>
                      </div>
                    </CardHeader>
                  </Card>
                </div>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="weekly" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Weekly Learning Goals</CardTitle>
                <CardDescription>Track your weekly lesson completion against your targets</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {weeklyProgress.map((week) => (
                    <div key={week.week} className="flex items-center gap-4">
                      <div className="w-20 text-sm font-medium">{week.week}</div>
                      <div className="flex-1">
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-sm text-muted-foreground">
                            {week.completed}/{week.target} lessons
                          </span>
                          <span className="text-sm font-medium">
                            {Math.round((week.completed / week.target) * 100)}%
                          </span>
                        </div>
                        <Progress value={(week.completed / week.target) * 100} className="h-2" />
                      </div>
                      <div className="w-16 text-right">
                        {week.completed >= week.target ? (
                          <CheckCircle className="h-5 w-5 text-green-500 ml-auto" />
                        ) : (
                          <span className="text-sm text-muted-foreground">-{week.target - week.completed}</span>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="achievements" className="space-y-6">
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              <Card>
                <CardHeader>
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-green-500/10">
                      <CheckCircle className="h-5 w-5 text-green-500" />
                    </div>
                    <div>
                      <CardTitle className="text-lg">First Path Complete</CardTitle>
                      <CardDescription>Completed JavaScript Fundamentals</CardDescription>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">Earned on January 15, 2024</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-500/10">
                      <TrendingUp className="h-5 w-5 text-blue-500" />
                    </div>
                    <div>
                      <CardTitle className="text-lg">Week Streak</CardTitle>
                      <CardDescription>7 days of consistent learning</CardDescription>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">Current streak: 12 days</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-purple-500/10">
                      <Target className="h-5 w-5 text-purple-500" />
                    </div>
                    <div>
                      <CardTitle className="text-lg">Perfect Score</CardTitle>
                      <CardDescription>100% on React Hooks quiz</CardDescription>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">Earned on February 3, 2024</p>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  )
}
