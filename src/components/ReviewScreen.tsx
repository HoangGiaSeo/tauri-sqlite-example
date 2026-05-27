import { ExamResult, OptionId } from '../types';

type Props = {
  result: ExamResult;
  onRetry: () => void;
  onHome: () => void;
};

function formatTime(seconds: number): string {
  const m = Math.floor(seconds / 60).toString().padStart(2, '0');
  const s = (seconds % 60).toString().padStart(2, '0');
  return m + ':' + s;
}

const OPTION_LABEL: Record<OptionId, string> = { A: 'A', B: 'B', C: 'C', D: 'D' };

export function ReviewScreen({ result, onRetry, onHome }: Props) {
  const { exam, attempt, answers } = result;
  const { score, totalScore, percentage } = attempt;

  const timeTaken = Math.floor(
    (new Date(attempt.submittedAt).getTime() - new Date(attempt.startedAt).getTime()) / 1000
  );

  const grade =
    percentage >= 80 ? { label: '합격 🎉', cls: 'grade-pass' }
    : percentage >= 60 ? { label: '보통 👍', cls: 'grade-ok' }
    : { label: '불합격 😢', cls: 'grade-fail' };

  return (
    <div className="review-screen">
      {/* ── Tóm tắt kết quả ── */}
      <div className={`result-summary ${grade.cls}`}>
        <h2>Kết quả</h2>
        <div className="score-big">
          {score}<span className="score-total">/{totalScore}</span>
        </div>
        <div className="score-pct">{percentage}%</div>
        <div className="grade-label">{grade.label}</div>
        <div className="time-taken">Thời gian: {formatTime(timeTaken)}</div>
      </div>

      {/* ── Chi tiết từng câu ── */}
      <div className="review-questions">
        <h3>Xem lại từng câu</h3>
        {exam.questions.map((q, idx) => {
          const ans = answers.find((a) => a.questionId === q.id);
          const isCorrect = ans?.isCorrect ?? false;
          const userAns = ans?.selectedOption ?? null;

          return (
            <div key={q.id} className={'review-card' + (isCorrect ? ' review-correct' : ' review-wrong')}>
              <div className="review-card-header">
                <span className="q-num">Câu {idx + 1}</span>
                <span className={'verdict ' + (isCorrect ? 'verdict-ok' : 'verdict-fail')}>
                  {isCorrect ? '✓ Đúng' : '✗ Sai'}
                </span>
              </div>

              {q.passage && (
                <div className="review-passage">
                  {q.passage.split('\n').map((line, i) => (
                    <p key={i}>{line}</p>
                  ))}
                </div>
              )}

              <p className="review-q-text">{q.prompt}</p>

              <div className="review-options">
                {q.choices.map((choice) => {
                  const isAnswer = choice.id === q.answer;
                  const isUser = choice.id === userAns;
                  let cls = 'review-opt';
                  if (isAnswer) cls += ' review-opt-correct';
                  else if (isUser && !isCorrect) cls += ' review-opt-wrong';

                  return (
                    <div key={choice.id} className={cls}>
                      <span className="option-label">{OPTION_LABEL[choice.id]}</span>
                      <span>{choice.content}</span>
                      {isAnswer && <span className="tag-correct">Đáp án đúng</span>}
                      {isUser && !isCorrect && <span className="tag-wrong">Bạn chọn</span>}
                    </div>
                  );
                })}
              </div>

              {q.explanation && (
                <div className="explanation">
                  💡 {q.explanation}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* ── Nút hành động ── */}
      <div className="review-actions">
        <button className="btn-retry" onClick={onRetry}>🔄 Làm lại</button>
        <button className="btn-home" onClick={onHome}>🏠 Về trang chủ</button>
      </div>
    </div>
  );
}
