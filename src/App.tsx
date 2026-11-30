import { ChangeEvent, useRef, useState } from 'react';
import {
  BookMarked,
  Briefcase,
  CalendarClock,
  Download,
  Flame,
  Globe,
  Map,
  RotateCcw,
  Upload,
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
  const [backupNotice, setBackupNotice] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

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
    exportProgressJson,
    importProgressJson,
  } = useStudyStore();

  const showNotice = (msg: string) => {
    setBackupNotice(msg);
    window.setTimeout(() => setBackupNotice((curr) => (curr === msg ? null : curr)), 3500);
  };

  const handleExport = () => {
    const json = exportProgressJson();
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `brse-nihongo-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    showNotice('Đã tải xuống file sao lưu JSON.');
  };

  const handleImportFile = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const content = typeof reader.result === 'string' ? reader.result : '';
      const res = importProgressJson(content);
      showNotice(res.ok ? 'Đã khôi phục tiến độ thành công.' : (res.error ?? 'Lỗi khôi phục.'));
    };
    reader.readAsText(file);
    e.target.value = '';
  };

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
      {/* Top Header */}
      <header className="top-header">
        <div className="top-header-inner">
          <div className="brand-group">
            <div className="brand-mark" aria-hidden="true">
              日
            </div>
            <div>
              <h1 className="brand-title">BrSE Nihongo 18M</h1>
              <p className="brand-subtitle">
                Lộ trình Tiếng Nhật 18 Tháng (N5 đến N2 Kỹ thuật &amp; Ô tô số)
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
              <Flame size={14} color="var(--accent-primary)" />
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
            {backupNotice ??
              'Dữ liệu tiến độ, lịch học và sổ tay thuật ngữ được lưu tự động trong trình duyệt (LocalStorage).'}
          </span>
          <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', alignItems: 'center' }}>
            <input
              ref={fileInputRef}
              type="file"
              accept="application/json"
              style={{ display: 'none' }}
              onChange={handleImportFile}
            />
            <button type="button" className="btn btn-outline" onClick={handleExport}>
              <Download size={14} />
              <span>Xuất JSON</span>
            </button>
            <button
              type="button"
              className="btn btn-outline"
              onClick={() => fileInputRef.current?.click()}
            >
              <Upload size={14} />
              <span>Nhập JSON</span>
            </button>
            <button
              type="button"
              className="btn btn-danger-ghost"
              onClick={handleReset}
            >
              <RotateCcw size={14} />
              <span>
                {confirmReset ? 'Nhấn lần nữa để xác nhận xóa' : 'Đặt lại tiến độ'}
              </span>
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}
