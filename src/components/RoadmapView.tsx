import { useState } from 'react';
import { BookOpen, Check, Target } from 'lucide-react';
import { PhaseId, ROADMAP_PHASES, RoadmapPhase } from '../data/roadmapData';

interface RoadmapViewProps {
  currentMonth: number;
  checkedTasks: Record<string, boolean>;
  completedChecklistCount: number;
  totalChecklistCount: number;
  onChangeMonth: (month: number) => void;
  onToggleTask: (taskId: string) => void;
}

function getPhaseForMonth(month: number): PhaseId {
  const found = ROADMAP_PHASES.find((p) => month >= p.startMonth && month <= p.endMonth);
  return found ? found.id : 'phase-1';
}

export function RoadmapView({
  currentMonth,
  checkedTasks,
  completedChecklistCount,
  totalChecklistCount,
  onChangeMonth,
  onToggleTask,
}: RoadmapViewProps) {
  const activePhaseByMonth = getPhaseForMonth(currentMonth);
  const [selectedPhaseId, setSelectedPhaseId] = useState<PhaseId>(activePhaseByMonth);

  const selectedPhase: RoadmapPhase =
    ROADMAP_PHASES.find((p) => p.id === selectedPhaseId) ?? ROADMAP_PHASES[0];

  const handleSliderChange = (month: number) => {
    onChangeMonth(month);
    setSelectedPhaseId(getPhaseForMonth(month));
  };

  const overallPercent = Math.round((completedChecklistCount / totalChecklistCount) * 100);

  return (
    <div>
      {/* Overview Panel */}
      <section className="overview-panel">
        <div>
          <h2 className="overview-title">
            Lộ trình N5 đến N2 trong 18 tháng: Đọc Spec, Horenso &amp; Phỏng vấn Kỹ thuật
          </h2>
          <p className="overview-desc">
            Dành cho sinh viên Công nghệ Ô tô số và phần mềm nhúng hướng tới vị trí Kỹ sư Cầu nối
            (BrSE). Trọng tâm là đọc tài liệu đặc tả (仕様書) và giao tiếp công việc thực tế.
          </p>
        </div>

        <div className="overview-control">
          <div className="month-slider-header">
            <span className="month-slider-label">Tiến độ hiện tại</span>
            <span className="month-slider-value">Tháng {currentMonth} / 18</span>
          </div>
          <input
            type="range"
            min={1}
            max={18}
            value={currentMonth}
            onChange={(e) => handleSliderChange(Number(e.target.value))}
            className="month-slider"
            aria-label="Chọn tháng học hiện tại trong lộ trình 18 tháng"
          />
          <div className="month-ticks">
            <span>T1 (N5)</span>
            <span>T3 (N4)</span>
            <span>T6 (N3)</span>
            <span>T12 (N2)</span>
            <span>T18</span>
          </div>

          <div className="overview-kpi-strip">
            <div className="overview-kpi-item">
              <span className="overview-kpi-num">{selectedPhase.jlptTarget}</span>
              <span className="overview-kpi-label">Mục tiêu giai đoạn</span>
            </div>
            <div className="overview-kpi-item">
              <span className="overview-kpi-num">{selectedPhase.kpiKanji}</span>
              <span className="overview-kpi-label">Mốc Kanji</span>
            </div>
            <div className="overview-kpi-item">
              <span className="overview-kpi-num">{overallPercent}%</span>
              <span className="overview-kpi-label">
                Checklist ({completedChecklistCount}/{totalChecklistCount})
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* 4-Phase Ribbon */}
      <div className="section-header">
        <div>
          <h3 className="section-title">1. Tổng quan 4 Giai đoạn (Milestones)</h3>
          <p className="section-subtitle">
            Chọn từng giai đoạn để xem KPI đầu ra, tài liệu cốt lõi và đánh dấu tiến độ thực thi.
          </p>
        </div>
      </div>

      <div className="phase-ribbon">
        {ROADMAP_PHASES.map((phase) => {
          const doneCount = phase.checklist.filter((c) => checkedTasks[c.id]).length;
          const pct = Math.round((doneCount / phase.checklist.length) * 100);
          const isSelected = phase.id === selectedPhase.id;
          const isCurrent = phase.id === activePhaseByMonth;
          const isCompleted = doneCount === phase.checklist.length;

          return (
            <button
              key={phase.id}
              type="button"
              onClick={() => setSelectedPhaseId(phase.id)}
              className={`phase-node ${isSelected ? 'selected' : ''} ${
                isCompleted ? 'completed' : ''
              }`}
            >
              <div className="phase-node-top">
                <span className="phase-code">
                  {phase.code} {isCurrent ? '(Đang học)' : ''}
                </span>
                <span className="jlpt-pill">{phase.jlptTarget}</span>
              </div>
              <h4 className="phase-node-title">{phase.title}</h4>
              <div className="phase-node-meta">
                ~{phase.kpiVocab.toLocaleString('vi-VN')} từ / {phase.kpiKanji} Kanji /{' '}
                {phase.dailyHours}
              </div>
              <div className="progress-track" aria-hidden="true">
                <div
                  className={`progress-fill ${isCompleted ? 'done' : ''}`}
                  style={{ width: `${pct}%` }}
                />
              </div>
            </button>
          );
        })}
      </div>

      {/* Phase Detail Split */}
      <div className="phase-detail-grid">
        <div className="card phase-summary-card">
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', marginBottom: '0.3rem' }}>
              <Target size={15} color="var(--accent-primary)" />
              <span className="phase-code">
                {selectedPhase.monthRange} ({selectedPhase.jlptTarget})
              </span>
            </div>
            <h3 className="section-title">{selectedPhase.title}</h3>
            <p className="section-subtitle">{selectedPhase.subtitle}</p>
          </div>

          <div className="phase-kpi-grid">
            <div className="kpi-box">
              <div className="kpi-box-val">~{selectedPhase.kpiVocab.toLocaleString('vi-VN')}</div>
              <div className="kpi-box-lbl">Từ vựng mục tiêu</div>
            </div>
            <div className="kpi-box">
              <div className="kpi-box-val">{selectedPhase.kpiKanji}</div>
              <div className="kpi-box-lbl">Kanji mục tiêu</div>
            </div>
            <div className="kpi-box">
              <div className="kpi-box-val">{selectedPhase.dailyHours.replace(' / ngày', '')}</div>
              <div className="kpi-box-lbl">Thời lượng / ngày</div>
            </div>
          </div>

          <div>
            <div
              style={{
                fontSize: '0.8rem',
                fontWeight: 700,
                color: 'var(--ink-secondary)',
                marginBottom: '0.35rem',
              }}
            >
              Mục tiêu đầu ra (KPI)
            </div>
            <p style={{ margin: 0, fontSize: '0.88rem', color: 'var(--ink-primary)' }}>
              {selectedPhase.kpiSummary}
            </p>
          </div>

          <div>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.4rem',
                fontSize: '0.8rem',
                fontWeight: 700,
                color: 'var(--ink-secondary)',
                marginBottom: '0.45rem',
              }}
            >
              <BookOpen size={14} />
              <span>Tài liệu &amp; Công cụ Cốt lõi</span>
            </div>
            <div className="chip-list">
              {selectedPhase.coreMaterials.map((mat) => (
                <span key={mat} className="material-chip">
                  {mat}
                </span>
              ))}
            </div>
          </div>

          <div className="method-callout">
            <h4 className="method-callout-title">{selectedPhase.methodTitle}</h4>
            <p className="method-callout-text">{selectedPhase.methodFocus}</p>
          </div>
        </div>

        <div className="card checklist-card">
          <div className="section-header" style={{ marginBottom: '0.5rem' }}>
            <div>
              <h3 className="section-title">Checklist Thực thi Giai đoạn {selectedPhase.order}</h3>
              <p className="section-subtitle">
                Nhấn vào từng mục để đánh dấu hoàn thành (tự động lưu trong trình duyệt).
              </p>
            </div>
          </div>

          <div className="checklist-list">
            {selectedPhase.checklist.map((item) => {
              const isChecked = Boolean(checkedTasks[item.id]);
              return (
                <div
                  key={item.id}
                  role="checkbox"
                  aria-checked={isChecked}
                  tabIndex={0}
                  className={`checklist-item ${isChecked ? 'checked' : ''}`}
                  onClick={() => onToggleTask(item.id)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      onToggleTask(item.id);
                    }
                  }}
                >
                  <div className="check-box" aria-hidden="true">
                    {isChecked && <Check size={13} strokeWidth={3} />}
                  </div>
                  <div className="checklist-body">
                    <div className="checklist-top">
                      <span className="checklist-title">{item.title}</span>
                      <span className="category-tag">{item.category}</span>
                    </div>
                    <p className="checklist-detail">{item.detail}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
