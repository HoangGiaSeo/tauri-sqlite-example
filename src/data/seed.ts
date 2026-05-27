import { getDb } from "./db";
import { exams } from "./exams";

export async function seedSampleExams(): Promise<void> {
  const db = await getDb();

  for (const exam of exams) {
    await db.execute(
      `INSERT OR IGNORE INTO exams
       (id, title, exam_no, level, skill, duration_seconds, total_score)
       VALUES ($1,$2,$3,$4,$5,$6,$7)`,
      [
        exam.id,
        exam.title,
        exam.examNo,
        exam.level,
        exam.skill,
        exam.durationSeconds,
        exam.totalScore,
      ]
    );

    for (const question of exam.questions) {
      await db.execute(
        `INSERT OR IGNORE INTO questions
         (id, exam_id, question_no, question_type, prompt, passage, explanation, answer, score)
         VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9)`,
        [
          question.id,
          exam.id,
          question.questionNo,
          question.type,
          question.prompt,
          question.passage ?? null,
          question.explanation ?? null,
          question.answer,
          question.score,
        ]
      );

      for (const choice of question.choices) {
        await db.execute(
          `INSERT OR IGNORE INTO choices
           (id, question_id, option_id, content)
           VALUES ($1,$2,$3,$4)`,
          [
            `${question.id}-${choice.id}`,
            question.id,
            choice.id,
            choice.content,
          ]
        );
      }
    }
  }
}
