import { Navigation } from "@/components/navigation";
import { RenderSection } from "@/components/render-section";
import calculo from "@/data/calculo-diferencial.json";
import Link from "next/link";

export default function LessonPage({ params }: any) {
  const { courseId, lessonId } = params;

  const { topic, lesson } = (() => {
    for (const topic of calculo.topics) {
      const lesson = topic.lessons.find((l) => l.id === lessonId);
      if (lesson) return { topic, lesson };
    }
    return {};
  })();

  const nextLesson = topic!.lessons.find((l) => l.order === lesson!.order + 1);

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      <div className="max-w-3xl mx-auto py-10">
        <h1 className="text-3xl font-bold mb-4">{lesson!.title}</h1>
        <p className="text-muted-foreground mb-6">{lesson!.description}</p>

        {lesson!.sections?.map((section: any, i: any) => (
          <RenderSection section={section} key={i} />
        ))}
        {/* Profesor estético según tipo */}
        <div className="mb-8 p-4 rounded-xl border bg-card">
          {lesson!.teacherType === "teorico" && (
            <p>📘 Profesor Teórico: Explicaciones claras, paso a paso.</p>
          )}
          {lesson!.teacherType === "visual" && (
            <p>🖼️ Profesor Visual: Ejemplos con gráficos e imágenes.</p>
          )}
          {lesson!.teacherType === "practico" && (
            <p>🛠️ Profesor Práctico: Ejercicios y aplicaciones directas.</p>
          )}
          {lesson!.teacherType === "motivacional" && (
            <p>
              🔥 Mentor Inspirador: “Aprender esto te abre puertas aquí y aquí”.
            </p>
          )}
        </div>

        {nextLesson && (
          <Link
            href={`/course/${courseId}/${nextLesson.id}`}
            className="px-4 py-2 rounded-lg bg-primary text-white"
          >
            Continuar →
          </Link>
        )}
      </div>
    </div>
  );
}
