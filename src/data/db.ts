import Database from "@tauri-apps/plugin-sql";
import { Attempt, AttemptAnswer, Exam, OptionId, Question, UserAnswers } from "../types";

let _db: Database | null = null;

export async function getDb(): Promise<Database> {
  if (!_db) {
    _db = await Database.load("sqlite:topik-simulator.db");
  }
  return _db;
}

// ── Schema creation (idempotent) ─────────────────────────────
export async function initDb(): Promise<void> {
  const db = await getDb();

  await db.execute(`CREATE TABLE IF NOT EXISTS exams (
    id TEXT PRIMARY KEY,
    title TEXT NOT NULL,
    exam_no TEXT NOT NULL,
    level TEXT NOT NULL,
    skill TEXT NOT NULL,
    duration_seconds INTEGER NOT NULL,
    total_score INTEGER NOT NULL
  )`);

  await db.execute(`CREATE TABLE IF NOT EXISTS questions (
    id TEXT PRIMARY KEY,
    exam_id TEXT NOT NULL,
    question_no INTEGER NOT NULL,
    question_type TEXT NOT NULL,
    prompt TEXT NOT NULL,
    passage TEXT,
    explanation TEXT,
    answer TEXT NOT NULL,
    score INTEGER NOT NULL
  )`);

  await db.execute(`CREATE TABLE IF NOT EXISTS choices (
    id TEXT PRIMARY KEY,
    question_id TEXT NOT NULL,
    option_id TEXT NOT NULL,
    content TEXT NOT NULL
  )`);

  await db.execute(`CREATE TABLE IF NOT EXISTS attempts (
    id TEXT PRIMARY KEY,
    exam_id TEXT NOT NULL,
    started_at TEXT NOT NULL,
    submitted_at TEXT NOT NULL,
    score INTEGER NOT NULL,
    total_score INTEGER NOT NULL,
    percentage REAL NOT NULL
  )`);

  await db.execute(`CREATE TABLE IF NOT EXISTS attempt_answers (
    id TEXT PRIMARY KEY,
    attempt_id TEXT NOT NULL,
    question_id TEXT NOT NULL,
    selected_option TEXT,
    correct_option TEXT NOT NULL,
    is_correct INTEGER NOT NULL,
    score INTEGER NOT NULL
  )`);
}

// ── Read exams with questions + choices ──────────────────────
type ExamRow = {
  id: string; title: string; exam_no: string; level: string;
  skill: string; duration_seconds: number; total_score: number;
};
type QCRow = {
  qid: string; exam_id: string; question_no: number; question_type: string;
  prompt: string; passage: string | null; explanation: string | null;
  answer: string; score: number;
  choice_id: string; option_id: string; content: string;
};

export async function getExams(): Promise<Exam[]> {
  const db = await getDb();
  const examRows = await db.select<ExamRow[]>(
    "SELECT * FROM exams ORDER BY exam_no"
  );
  const result: Exam[] = [];

  for (const row of examRows) {
    const qcRows = await db.select<QCRow[]>(
      `SELECT q.id as qid, q.exam_id, q.question_no, q.question_type,
              q.prompt, q.passage, q.explanation, q.answer, q.score,
              c.id as choice_id, c.option_id, c.content
       FROM questions q
       LEFT JOIN choices c ON c.question_id = q.id
       WHERE q.exam_id = $1
       ORDER BY q.question_no, c.option_id`,
      [row.id]
    );

    const qMap = new Map<string, Question>();
    for (const r of qcRows) {
      if (!qMap.has(r.qid)) {
        qMap.set(r.qid, {
          id: r.qid,
          examId: r.exam_id,
          questionNo: r.question_no,
          type: r.question_type,
          prompt: r.prompt,
          passage: r.passage ?? undefined,
          explanation: r.explanation ?? undefined,
          answer: r.answer as OptionId,
          score: r.score,
          choices: [],
        });
      }
      if (r.option_id) {
        qMap.get(r.qid)!.choices.push({
          id: r.option_id as OptionId,
          content: r.content,
        });
      }
    }

    result.push({
      id: row.id,
      title: row.title,
      examNo: row.exam_no,
      level: row.level as "TOPIK I" | "TOPIK II",
      skill: row.skill as "Reading" | "Listening" | "Writing",
      durationSeconds: row.duration_seconds,
      totalScore: row.total_score,
      questions: [...qMap.values()],
    });
  }
  return result;
}

// ── Save attempt after submission ───────────────────────────
export async function saveAttemptAndAnswers(
  examId: string,
  userAnswers: UserAnswers,
  questions: Question[],
  timeTakenSeconds: number
): Promise<{ attempt: Attempt; answers: AttemptAnswer[] }> {
  const db = await getDb();
  const attemptId = crypto.randomUUID();
  const submittedAt = new Date().toISOString();
  const startedAt = new Date(
    Date.now() - timeTakenSeconds * 1000
  ).toISOString();

  let score = 0;
  const answers: AttemptAnswer[] = questions.map((q) => {
    const selected = userAnswers[q.id] ?? null;
    const isCorrect = selected === q.answer;
    if (isCorrect) score += q.score;
    return {
      id: crypto.randomUUID(),
      attemptId,
      questionId: q.id,
      selectedOption: selected,
      correctOption: q.answer,
      isCorrect,
      score: isCorrect ? q.score : 0,
    };
  });

  const totalScore = questions.reduce((s, q) => s + q.score, 0);
  const percentage =
    totalScore > 0 ? Math.round((score / totalScore) * 100) : 0;

  const attempt: Attempt = {
    id: attemptId,
    examId,
    startedAt,
    submittedAt,
    score,
    totalScore,
    percentage,
  };

  await db.execute(
    `INSERT INTO attempts
     (id, exam_id, started_at, submitted_at, score, total_score, percentage)
     VALUES ($1,$2,$3,$4,$5,$6,$7)`,
    [
      attempt.id, attempt.examId, attempt.startedAt, attempt.submittedAt,
      attempt.score, attempt.totalScore, attempt.percentage,
    ]
  );

  for (const ans of answers) {
    await db.execute(
      `INSERT INTO attempt_answers
       (id, attempt_id, question_id, selected_option, correct_option, is_correct, score)
       VALUES ($1,$2,$3,$4,$5,$6,$7)`,
      [
        ans.id, ans.attemptId, ans.questionId,
        ans.selectedOption ?? null,
        ans.correctOption,
        ans.isCorrect ? 1 : 0,
        ans.score,
      ]
    );
  }

  return { attempt, answers };
}
