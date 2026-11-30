import { useState } from 'react';
import {
  BookMarked,
  Briefcase,
  CalendarClock,
  Flame,
  Globe,
  Map,
  RotateCcw,
} from 'lucide-react';
import { useStudyStore } from './hooks/useStudyStore';
import { RoadmapView } from './components/RoadmapView';
import { DailyCockpitView } from './components/DailyCockpitView';
import { PlatformsView } from './components/PlatformsView';
import { GlossaryView } from './components/GlossaryView';
import { HorensoView } from './components/HorensoView';

type TabKey = 'roadmap' | 'daily' | 'platforms' | 'glossary' | 'horenso';

export default function App() {
  const [activeTab, setActiveTab] = useState<TabKey>('roadmap');
  const [confirmReset, setConfirmReset] = useState(false);

  const {
    state,
    allTerms,
    todayCompletedBlocks,
    todayMinutes,
    totalDailyMinutes,
    last7Days,
    streakDays,
    totalChecklistCount,
    completedChecklistCount,
    setCurrentMonth,
    toggleChecklistTask,
    toggleDailyBlock,
    updatePlatformMetric,
    toggleMasteredTerm,
    addCustomTerm,
    removeCustomTerm,
    resetAllProgress,
  } = useStudyStore();

  const handleReset = () => {
    if (!confirmReset) {
      setConfirmReset(true);
      window.setTimeout(() => setConfirmReset(false), 4000);
      return;
    }
    resetAllProgress();
    setConfirmReset(false);
  };

  return (
    <div className="app-shell">
      {/* Top Command Header */}
      <header className="top-header">
        <div className="top-header-inner">
          <div className="brand-group">
            <div className="hanko-seal" aria-hidden="true">
              橋
            </div>
            <div>
              <h1 className="brand-title">
                Kakehashi BrSE <span className="brand-jp">架け橋</span>
              </h1>
              <p className="brand-subtitle">
                Lộ trình Tiếng Nhật Thực chiến 18 Tháng • Mục tiêu N2/N3 Kỹ thuật &amp; Ô tô số
              </p>
            </div>
          </div>

          <div className="header-metrics">
            <div className="header-pill" title="Tháng hiện tại trong lộ trình 18 tháng">
              <span>Tháng</span>
              <strong>{state.currentMonth}/18</strong>
            </div>
            <div className="header-pill" title="Thời lượng học hôm nay">
              <span>Hôm nay</span>
              <strong>
                {todayMinutes}/{totalDailyMinutes}p
              </strong>
            </div>
            <div className="header-pill" title="Chuỗi ngày duy trì">
              <Flame size={14} color="#f87171" />
              <strong>{streakDays} ngày</strong>
            </div>
          </div>
        </div>
      </header>

      {/* Navigation Tabs */}
      <nav className="nav-strip" aria-label="Điều hướng chính">
        <div className="nav-inner">
          <button
            type="button"
            className={`nav-tab ${activeTab === 'roadmap' ? 'active' : ''}`}
            onClick={() => setActiveTab('roadmap')}
          >
            <Map size={16} />
            <span>Lộ trình 18 Tháng</span>
            <span className="nav-badge">
              {completedChecklistCount}/{totalChecklistCount}
            </span>
          </button>

          <button
            type="button"
            className={`nav-tab ${activeTab === 'daily' ? 'active' : ''}`}
            onClick={() => setActiveTab('daily')}
          >
            <CalendarClock size={16} />
            <span>Lịch học 2h/ngày</span>
            <span className="nav-badge">{todayCompletedBlocks.length}/4</span>
          </button>

          <button
            type="button"
            className={`nav-tab ${activeTab === 'platforms' ? 'active' : ''}`}
            onClick={() => setActiveTab('platforms')}
          >
            <Globe size={16} />
            <span>5 Nền tảng Cốt lõi</span>
            <span className="nav-badge">5</span>
          </button>

          <button
            type="button"
            className={`nav-tab ${activeTab === 'glossary' ? 'active' : ''}`}
            onClick={() => setActiveTab('glossary')}
          >
            <BookMarked size={16} />
            <span>Thuật ngữ IT &amp; Ô tô</span>
            <span className="nav-badge">
              {state.masteredTermIds.length}/{allTerms.length}
            </span>
          </button>

          <button
            type="button"
            className={`nav-tab ${activeTab === 'horenso' ? 'active' : ''}`}
            onClick={() => setActiveTab('horenso')}
          >
            <Briefcase size={16} />
            <span>Keigo &amp; Horenso</span>
            <span className="nav-badge">3 mẫu</span>
          </button>
        </div>
      </nav>

      {/* Active View */}
      <main className="main-content">
        {activeTab === 'roadmap' && (
          <RoadmapView
            currentMonth={state.currentMonth}
            checkedTasks={state.checkedTasks}
            completedChecklistCount={completedChecklistCount}
            totalChecklistCount={totalChecklistCount}
            onChangeMonth={setCurrentMonth}
            onToggleTask={toggleChecklistTask}
          />
        )}

        {activeTab === 'daily' && (
          <DailyCockpitView
            todayCompletedBlocks={todayCompletedBlocks}
            todayMinutes={todayMinutes}
            totalDailyMinutes={totalDailyMinutes}
            streakDays={streakDays}
            last7Days={last7Days}
            onToggleBlock={toggleDailyBlock}
          />
        )}

        {activeTab === 'platforms' && (
          <PlatformsView
            platformMetrics={state.platformMetrics}
            onUpdateMetric={updatePlatformMetric}
          />
        )}

        {activeTab === 'glossary' && (
          <GlossaryView
            terms={allTerms}
            masteredTermIds={state.masteredTermIds}
            onToggleMastered={toggleMasteredTerm}
            onAddTerm={addCustomTerm}
            onRemoveCustomTerm={removeCustomTerm}
          />
        )}

        {activeTab === 'horenso' && <HorensoView />}
      </main>

      {/* Footer */}
      <footer className="app-footer">
        <div className="app-footer-inner">
          <span>
            Dữ liệu tiến độ, lịch học và sổ tay thuật ngữ được lưu tự động trên trình duyệt
            (LocalStorage).
          </span>
          <button
            type="button"
            className="btn btn-danger-ghost"
            onClick={handleReset}
          >
            <RotateCcw size={14} />
            <span>{confirmReset ? 'Nhấn lần nữa để xác nhận xóa tiến độ' : 'Đặt lại tiến độ'}</span>
          </button>
        </div>
      </footer>
    </div>
  );
}
