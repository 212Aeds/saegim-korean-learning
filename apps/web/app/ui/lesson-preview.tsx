import {lessons, type Lesson} from "../curriculum";
import {basicReadingPrerequisites} from "../foundation-lessons";

export function LessonPreview({lesson}:{lesson:Lesson}) {
  const ids = new Set([...(lesson.prerequisiteLessonIds ?? []), ...(lesson.category === "Hangul" ? [] : basicReadingPrerequisites)]);
  const prerequisites = lessons.filter(item => ids.has(item.id));
  return <details className="lesson-preview">
    <summary>What you’ll practice</summary>
    <p><strong>{lesson.briefing ? "Where you can use it" : "Practice focus"}:</strong> {lesson.briefing?.useWhen ?? lesson.detail}</p>
    <p><strong>Builds on:</strong> {prerequisites.length ? prerequisites.map(item => item.title).join(" · ") : "No earlier lessons required."}</p>
    <p>Listen to the examples, answer varied questions, then revisit missed answers. Completing a lesson records practice; the recap helps you check what you remember.</p>
  </details>;
}
