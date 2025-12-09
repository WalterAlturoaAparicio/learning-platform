import { Navigation } from "@/components/navigation";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { CheckCircle, Target, TrendingUp } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import calculo from "@/data/calculo-diferencial.json";
import Link from "next/link";

const weeklyProgress = [
  { week: "Week 1", completed: 3, target: 4 },
  { week: "Week 2", completed: 5, target: 4 },
  { week: "Week 3", completed: 2, target: 4 },
  { week: "Week 4", completed: 4, target: 4 },
  { week: "This Week", completed: 2, target: 4 },
];

export default function LearningPathsPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      <main className="py-8 w-full max-w-screen-xl mx-auto px-4">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-balance mb-2">
            Caluculo Diferencial
          </h1>
          <p className="text-muted-foreground text-pretty">
            Structured learning journeys to master new skills and technologies
          </p>
        </div>

        <Tabs defaultValue="roadmap" className="space-y-6">
          <div>
            <TabsList>
              <TabsTrigger value="roadmap">Lessons</TabsTrigger>
              <TabsTrigger value="weekly">Roadmap</TabsTrigger>
              <TabsTrigger value="achievements">Quizzes</TabsTrigger>
            </TabsList>
            Funciones y Modelos
          </div>

          <TabsContent value="roadmap" className="space-y-6">
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4 mb-8">
              {calculo.topics[0].lessons.map((lesson) => (
                <Link
                  href={`/course/${calculo.courseId}/${lesson.id}`}
                  key={lesson.id}
                >
                  <Card
                    key={lesson.id}
                    className="cursor-pointer hover:bg-accent transition aspect-square flex flex-col p-4"
                  >
                    <CardHeader className="flex-1 flex flex-col justify-between">
                      <CardTitle className="text-base line-clamp-2">
                        {lesson.title}
                      </CardTitle>
                      <CardDescription className="line-clamp-3">
                        {lesson.description}
                      </CardDescription>
                    </CardHeader>
                  </Card>
                </Link>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="weekly" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Weekly Learning Goals</CardTitle>
                <CardDescription>
                  Track your weekly lesson completion against your targets
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {weeklyProgress.map((week) => (
                    <div key={week.week} className="flex items-center gap-4">
                      <div className="w-20 text-sm font-medium">
                        {week.week}
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-sm text-muted-foreground">
                            {week.completed}/{week.target} lessons
                          </span>
                          <span className="text-sm font-medium">
                            {Math.round((week.completed / week.target) * 100)}%
                          </span>
                        </div>
                        <Progress
                          value={(week.completed / week.target) * 100}
                          className="h-2"
                        />
                      </div>
                      <div className="w-16 text-right">
                        {week.completed >= week.target ? (
                          <CheckCircle className="h-5 w-5 text-green-500 ml-auto" />
                        ) : (
                          <span className="text-sm text-muted-foreground">
                            -{week.target - week.completed}
                          </span>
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
                      <CardTitle className="text-lg">
                        First Path Complete
                      </CardTitle>
                      <CardDescription>
                        Completed JavaScript Fundamentals
                      </CardDescription>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">
                    Earned on January 15, 2024
                  </p>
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
                      <CardDescription>
                        7 days of consistent learning
                      </CardDescription>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">
                    Current streak: 12 days
                  </p>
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
                      <CardDescription>
                        100% on React Hooks quiz
                      </CardDescription>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">
                    Earned on February 3, 2024
                  </p>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
}
