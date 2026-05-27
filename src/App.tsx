import { useEffect, useState } from 'react';
import { ALL_EXAMS } from './data/exams';
import { initDb } from './data/db';
import { saveAttemptAndAnswers, getExams } from './data/db';
import { seedSampleExams } from './data/seed';
import { ExamList } from './components/ExamList';
import { ExamScreen } from './components/ExamScreen';
import { ReviewScreen } from './components/ReviewScreen';
import { Exam, ExamResult, UserAnswers, View } from './types';
import './App.css';

export default function App() {
  const [view, setView] = useState<View>('list');
  const [selectedExam, setSelectedExam] = useState<Exam | null>(null);
  const [result, setResult] = useState<ExamResult | null>(null);
  const [exams, setExams] = useState<Exam[]>(ALL_EXAMS); // fallback in-memory
  const [dbReady, setDbReady] = useState(false);

  // ── Khởi tạo DB khi app mở ──────────────────────────────
  useEffect(() => {
    async function setup() {
      await initDb();
      await seedSampleExams();
      const loaded = await getExams();
      if (loaded.length > 0) setExams(loaded);
      setDbReady(true);
    }
    setup().catch((err) => {
      console.error('[DB] setup failed, using in-memory data:', err);
      setDbReady(true); // vẫn cho chạy với fallback
    });
  }, []);

  function handleSelectExam(exam: Exam) {
    setSelectedExam(exam);
    setResult(null);
    setView('exam');
  }

  async function handleSubmit(userAnswers: UserAnswers, timeTakenSeconds: number) {
    if (!selectedExam) return;
    try {
      const { attempt, answers } = await saveAttemptAndAnswers(
        selectedExam.id,
        userAnswers,
        selectedExam.questions,
        timeTakenSeconds
      );
      setResult({ exam: selectedExam, attempt, answers });
    } catch (err) {
      console.error('[DB] saveAttempt failed, building result in-memory:', err);
      // Fallback: build result without SQLite
      const now = new Date().toISOString();
      let score = 0;
      const answers = selectedExam.questions.map((q) => {
        const selected = userAnswers[q.id] ?? null;
        const isCorrect = selected === q.answer;
        if (isCorrect) score += q.score;
        return {
          id: `local-${q.id}`,
          attemptId: 'local',
          questionId: q.id,
          selectedOption: selected,
          correctOption: q.answer,
          isCorrect,
          score: isCorrect ? q.score : 0,
        };
      });
      const totalScore = selectedExam.questions.reduce((s, q) => s + q.score, 0);
      setResult({
        exam: selectedExam,
        attempt: {
          id: 'local', examId: selectedExam.id,
          startedAt: new Date(Date.now() - timeTakenSeconds * 1000).toISOString(),
          submittedAt: now,
          score, totalScore,
          percentage: totalScore > 0 ? Math.round((score / totalScore) * 100) : 0,
        },
        answers,
      });
    }
    setView('review');
  }

  function handleRetry() {
    if (selectedExam) {
      setResult(null);
      setView('exam');
    }
  }

  function handleHome() {
    setSelectedExam(null);
    setResult(null);
    setView('list');
  }

  if (!dbReady) {
    return (
      <div className="app-root" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '100vh' }}>
        <p style={{ color: 'var(--text-muted)' }}>Đang khởi động…</p>
      </div>
    );
  }

  return (
    <div className="app-root">
      {view === 'list' && (
        <ExamList exams={exams} onSelect={handleSelectExam} />
      )}
      {view === 'exam' && selectedExam && (
        <ExamScreen
          key={selectedExam.id}
          exam={selectedExam}
          onSubmit={handleSubmit}
          onBack={handleHome}
        />
      )}
      {view === 'review' && result && (
        <ReviewScreen
          result={result}
          onRetry={handleRetry}
          onHome={handleHome}
        />
      )}
    </div>
  );
}
