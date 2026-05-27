import { Exam } from '../types';

type Props = {
  exams: Exam[];
  onSelect: (exam: Exam) => void;
};

export function ExamList({ exams, onSelect }: Props) {
  return (
    <div className="exam-list">
      <header className="app-header">
        <h1>🇰🇷 TOPIK 연습</h1>
        <p className="subtitle">한국어능력시험 — Luyện thi TOPIK</p>
      </header>

      <section className="exam-section">
        <h2>📋 Chọn đề thi</h2>
        <div className="exam-cards">
          {exams.map((exam) => (
            <div key={exam.id} className="exam-card">
              <div className="exam-card-header">
                <span className={`level-badge level-${exam.level.replace(' ', '-').toLowerCase()}`}>
                  {exam.level}
                </span>
                <span className="section-badge">
                  {exam.skill === 'Reading' ? '읽기 Đọc hiểu' : exam.skill}
                </span>
              </div>
              <h3 className="exam-title">{exam.title}</h3>
              <div className="exam-meta">
                <span>📝 {exam.questions.length} câu</span>
                <span>⏱ {Math.floor(exam.durationSeconds / 60)} phút</span>
                <span>🎯 {exam.totalScore} điểm</span>
              </div>
              <button className="btn-start" onClick={() => onSelect(exam)}>
                Bắt đầu làm bài →
              </button>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
