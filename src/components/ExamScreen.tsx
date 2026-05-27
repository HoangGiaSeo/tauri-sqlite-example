import { useEffect, useRef, useState } from 'react';
import { Exam, OptionId, UserAnswers } from '../types';

type Props = {
  exam: Exam;
  onSubmit: (userAnswers: UserAnswers, timeTakenSeconds: number) => void;
  onBack: () => void;
};

function formatTime(seconds: number): string {
  const m = Math.floor(seconds / 60).toString().padStart(2, '0');
  const s = (seconds % 60).toString().padStart(2, '0');
  return m + ':' + s;
}

export function ExamScreen({ exam, onSubmit, onBack }: Props) {
  const [answers, setAnswers] = useState<UserAnswers>({});
  const [timeLeft, setTimeLeft] = useState(exam.durationSeconds);
  const [currentQ, setCurrentQ] = useState(0);
  const startTimeRef = useRef(Date.now());
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    timerRef.current = setInterval(() => {
      setTimeLeft((t: number) => {
        if (t <= 1) {
          clearInterval(timerRef.current!);
          handleSubmit();
          return 0;
        }
        return t - 1;
      });
    }, 1000);
    return () => clearInterval(timerRef.current!);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function handleSelect(questionId: string, optionId: OptionId) {
    setAnswers((prev: UserAnswers) => ({ ...prev, [questionId]: optionId }));
  }

  function handleSubmit() {
    clearInterval(timerRef.current!);
    const timeTaken = Math.floor((Date.now() - startTimeRef.current) / 1000);
    onSubmit(answers, timeTaken);
  }

  const question = exam.questions[currentQ];
  const totalQ = exam.questions.length;
  const answeredCount = Object.keys(answers).length;
  const isLow = timeLeft <= 60;

  return (
    <div className="exam-screen">
      <div className="exam-topbar">
        <button className="btn-ghost" onClick={onBack}>← Quay lại</button>
        <span className="exam-topbar-title">{exam.title}</span>
        <span className={'timer' + (isLow ? ' timer-low' : '')}>
          ⏱ {formatTime(timeLeft)}
        </span>
      </div>

      <div className="progress-bar-wrap">
        <div
          className="progress-bar-fill"
          style={{ width: (answeredCount / totalQ * 100) + '%' }}
        />
      </div>
      <p className="progress-label">Đã trả lời: {answeredCount}/{totalQ}</p>

      <div className="question-card">
        <div className="question-number">Câu {currentQ + 1}/{totalQ}</div>

        {question.passage && (
          <div className="passage">
            {question.passage.split('\n').map((line, i) => (
              <p key={i}>{line}</p>
            ))}
          </div>
        )}

        <p className="question-text">{question.prompt}</p>

        <div className="options">
          {question.choices.map((choice) => {
            const selected = answers[question.id] === choice.id;
            return (
              <button
                key={choice.id}
                className={'option-btn' + (selected ? ' option-selected' : '')}
                onClick={() => handleSelect(question.id, choice.id)}
              >
                <span className="option-label">{choice.id}</span>
                <span className="option-text">{choice.content}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="question-nav">
        <button
          className="btn-nav"
          disabled={currentQ === 0}
          onClick={() => setCurrentQ((q) => q - 1)}
        >
          ← Trước
        </button>

        <div className="q-jumper">
          {exam.questions.map((q, i) => (
            <button
              key={q.id}
              className={
                'q-dot' +
                (i === currentQ ? ' q-dot-active' : '') +
                (answers[q.id] ? ' q-dot-answered' : '')
              }
              onClick={() => setCurrentQ(i)}
            >
              {i + 1}
            </button>
          ))}
        </div>

        {currentQ < totalQ - 1 ? (
          <button className="btn-nav" onClick={() => setCurrentQ((q) => q + 1)}>
            Tiếp →
          </button>
        ) : (
          <button className="btn-submit" onClick={handleSubmit}>
            Nộp bài ✓
          </button>
        )}
      </div>
    </div>
  );
}

function formatTime(seconds: number): string {
  const m = Math.floor(seconds / 60).toString().padStart(2, '0');
  const s = (seconds % 60).toString().padStart(2, '0');
  return m + ':' + s;
}

export function ExamScreen({ exam, onSubmit, onBack }: Props) {
  const [answers, setAnswers] = useState<UserAnswers>({});
  const [timeLeft, setTimeLeft] = useState(exam.timeLimitSeconds);
  const [currentQ, setCurrentQ] = useState(0);
  const startTimeRef = useRef(Date.now());
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  // Bắt đầu đếm ngược
  useEffect(() => {
    timerRef.current = setInterval(() => {
      setTimeLeft((t) => {
        if (t <= 1) {
          clearInterval(timerRef.current!);
          handleSubmit();
          return 0;
        }
        return t - 1;
      });
    }, 1000);
    return () => clearInterval(timerRef.current!);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function handleSelect(questionId: number, optionId: OptionId) {
    setAnswers((prev) => ({ ...prev, [questionId]: optionId }));
  }

  function handleSubmit() {
    clearInterval(timerRef.current!);
    const timeTaken = Math.floor((Date.now() - startTimeRef.current) / 1000);
    const score = exam.questions.reduce((acc, q) => {
      return acc + (answers[q.id] === q.answer ? 1 : 0);
    }, 0);
    onSubmit({
      exam,
      userAnswers: answers,
      score,
      total: exam.questions.length,
      timeTakenSeconds: timeTaken,
    });
  }

  const question = exam.questions[currentQ];
  const totalQ = exam.questions.length;
  const answeredCount = Object.keys(answers).length;
  const isLow = timeLeft <= 60;

  return (
    <div className="exam-screen">
      {/* ── Thanh trên ── */}
      <div className="exam-topbar">
        <button className="btn-ghost" onClick={onBack}>← Quay lại</button>
        <span className="exam-topbar-title">{exam.title}</span>
        <span className={`timer ${isLow ? 'timer-low' : ''}`}>
          ⏱ {formatTime(timeLeft)}
        </span>
      </div>

      {/* ── Thanh tiến độ ── */}
      <div className="progress-bar-wrap">
        <div
          className="progress-bar-fill"
          style={{ width: (answeredCount / totalQ * 100) + '%' }}
        />
      </div>
      <p className="progress-label">Đã trả lời: {answeredCount}/{totalQ}</p>

      {/* ── Nội dung câu hỏi ── */}
      <div className="question-card">
        <div className="question-number">Câu {currentQ + 1}/{totalQ}</div>

        {question.passage && (
          <div className="passage">
            {question.passage.split('\n').map((line, i) => (
              <p key={i}>{line}</p>
            ))}
          </div>
        )}

        <p className="question-text">{question.text}</p>

        {/* ── Options A/B/C/D ── */}
        <div className="options">
          {question.options.map((opt) => {
            const selected = answers[question.id] === opt.id;
            return (
              <button
                key={opt.id}
                className={'option-btn' + (selected ? ' option-selected' : '')}
                onClick={() => handleSelect(question.id, opt.id)}
              >
                <span className="option-label">{opt.id}</span>
                <span className="option-text">{opt.text}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* ── Điều hướng câu ── */}
      <div className="question-nav">
        <button
          className="btn-nav"
          disabled={currentQ === 0}
          onClick={() => setCurrentQ((q) => q - 1)}
        >
          ← Trước
        </button>

        {/* Ô câu hỏi nhanh */}
        <div className="q-jumper">
          {exam.questions.map((q, i) => (
            <button
              key={q.id}
              className={'q-dot' + (i === currentQ ? ' q-dot-active' : '') + (answers[q.id] ? ' q-dot-answered' : '')}
              onClick={() => setCurrentQ(i)}
            >
              {i + 1}
            </button>
          ))}
        </div>

        {currentQ < totalQ - 1 ? (
          <button className="btn-nav" onClick={() => setCurrentQ((q) => q + 1)}>
            Tiếp →
          </button>
        ) : (
          <button className="btn-submit" onClick={handleSubmit}>
            Nộp bài ✓
          </button>
        )}
      </div>
    </div>
  );
}
