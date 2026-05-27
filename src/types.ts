// ── Primitive types ──────────────────────────────────────────
export type OptionId = 'A' | 'B' | 'C' | 'D';

// ── Core data models ─────────────────────────────────────────
export type Choice = {
  id: OptionId;
  content: string;
};

export type Question = {
  id: string;
  examId?: string;
  questionNo: number;
  type: string;               // 'blank' | 'grammar' | 'reading' | ...
  prompt: string;             // câu hỏi
  passage?: string;           // đoạn văn đọc (nếu có)
  explanation?: string;
  answer: OptionId;           // đáp án đúng
  score: number;              // điểm mỗi câu
  choices: Choice[];
};

export type Exam = {
  id: string;
  title: string;
  examNo: string;
  level: 'TOPIK I' | 'TOPIK II';
  skill: 'Reading' | 'Listening' | 'Writing';
  durationSeconds: number;
  totalScore: number;
  questions: Question[];
};

// ── User interaction ─────────────────────────────────────────
export type UserAnswers = Record<string, OptionId | null>;

// ── SQLite result models ──────────────────────────────────────
export type AttemptAnswer = {
  id: string;
  attemptId: string;
  questionId: string;
  selectedOption: OptionId | null;
  correctOption: OptionId;
  isCorrect: boolean;
  score: number;
};

export type Attempt = {
  id: string;
  examId: string;
  startedAt: string;      // ISO string
  submittedAt: string;    // ISO string
  score: number;
  totalScore: number;
  percentage: number;
};

// ── Kết quả tổng hợp hiển thị ở ReviewScreen ───────────────
export type ExamResult = {
  exam: Exam;
  attempt: Attempt;
  answers: AttemptAnswer[];
};

// ── View state machine ───────────────────────────────────────
export type View = 'list' | 'exam' | 'review';
