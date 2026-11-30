import { useEffect, useState } from 'react';
import {
  CheckCircle2,
  Clock,
  ExternalLink,
  Flame,
  Pause,
  Play,
  RotateCcw,
} from 'lucide-react';
import { DAILY_BLOCKS, DailyBlock } from '../data/roadmapData';

interface DailyCockpitViewProps {
  todayCompletedBlocks: string[];
  todayMinutes: number;
  totalDailyMinutes: number;
  streakDays: number;
  last7Days: { key: string; label: string; minutes: number; isToday: boolean }[];
  onToggleBlock: (blockId: string, forceDone?: boolean) => void;
}

function formatClock(totalSeconds: number): string {
  const mins = Math.floor(totalSeconds / 60);
  const secs = totalSeconds % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export function DailyCockpitView({
  todayCompletedBlocks,
  todayMinutes,
  totalDailyMinutes,
  streakDays,
  last7Days,
  onToggleBlock,
}: DailyCockpitViewProps) {
  const [activeBlockId, setActiveBlockId] = useState<string>(DAILY_BLOCKS[0].id);
  const [secondsLeft, setSecondsLeft] = useState<number>(DAILY_BLOCKS[0].durationMinutes * 60);
  const [isRunning, setIsRunning] = useState<boolean>(false);

  const activeBlock: DailyBlock =
    DAILY_BLOCKS.find((b) => b.id === activeBlockId) ?? DAILY_BLOCKS[0];

  useEffect(() => {
    if (!isRunning) return;
    const timer = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          setIsRunning(false);
          onToggleBlock(activeBlockId, true);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(timer);
  }, [isRunning, activeBlockId, onToggleBlock]);

  const selectBlockForTimer = (block: DailyBlock) => {
    setIsRunning(false);
    setActiveBlockId(block.id);
    setSecondsLeft(block.durationMinutes * 60);
  };

  const resetTimer = () => {
    setIsRunning(false);
    setSecondsLeft(activeBlock.durationMinutes * 60);
  };

  const progressPct = Math.round((todayMinutes / totalDailyMinutes) * 100);

  return (
    <div>
      <div className="section-header">
        <div>
          <h2 className="section-title">Lịch trình Phân bổ Thời gian Mẫu (2 Giờ / Ngày)</h2>
          <p className="section-subtitle">
            Thiết kế để không xung đột với lịch học chuyên ngành trên giảng đường và thời gian lập
            trình: Sáng 30p • Trưa 20p • Tối 70p (30p Bunpro + 40p Satori).
          </p>
        </div>
        <div style={{ display: 'flex', gap: '0.6rem', alignItems: 'center' }}>
          <span
            className="material-chip"
            style={{
              background: 'var(--accent-matcha-soft)',
              color: 'var(--accent-matcha)',
              borderColor: 'rgba(31, 122, 90, 0.25)',
              fontFamily: 'var(--font-mono)',
            }}
          >
            Hôm nay: {todayMinutes} / {totalDailyMinutes} phút ({progressPct}%)
          </span>
        </div>
      </div>

      <div className="daily-grid">
        {/* Left: 4 Time Blocks */}
        <div className="block-list">
          {DAILY_BLOCKS.map((block) => {
            const isDone = todayCompletedBlocks.includes(block.id);
            const isSelected = block.id === activeBlock.id;

            return (
              <div
                key={block.id}
                className={`card block-card ${isSelected ? 'active-timer' : ''} ${
                  isDone ? 'completed' : ''
                }`}
              >
                <div className="block-top">
                  <div>
                    <span className="block-slot">{block.slot}</span>
                    <span
                      style={{
                        marginLeft: '0.5rem',
                        fontSize: '0.78rem',
                        color: 'var(--ink-muted)',
                      }}
                    >
                      • {block.timeWindow}
                    </span>
                  </div>
                  <span className="block-duration">{block.durationMinutes} phút</span>
                </div>

                <h3 className="block-title">{block.title}</h3>
                <p className="block-desc">{block.description}</p>
                <div className="block-tip">
                  <strong>Mẹo thực chiến:</strong> {block.tips}
                </div>

                <div className="block-actions">
                  <button
                    type="button"
                    className={`btn ${isDone ? 'btn-success' : 'btn-outline'}`}
                    onClick={() => onToggleBlock(block.id)}
                  >
                    <CheckCircle2 size={15} />
                    <span>{isDone ? 'Đã xong hôm nay' : 'Đánh dấu hoàn thành'}</span>
                  </button>

                  <button
                    type="button"
                    className="btn btn-primary"
                    onClick={() => selectBlockForTimer(block)}
                  >
                    <Clock size={15} />
                    <span>{isSelected ? 'Đang nạp Timer' : 'Đưa vào Timer'}</span>
                  </button>

                  <a
                    href={block.platformUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="btn btn-outline"
                  >
                    <span>Mở {block.platformName}</span>
                    <ExternalLink size={14} />
                  </a>
                </div>
              </div>
            );
          })}
        </div>

        {/* Right: Focus Timer + 7-Day Consistency */}
        <div className="card timer-card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div>
              <h3 className="section-title" style={{ fontSize: '1.08rem' }}>
                Đồng hồ Tập trung (Focus Timer)
              </h3>
              <p className="section-subtitle" style={{ fontSize: '0.8rem' }}>
                Tự động tích hoàn thành phiên khi đếm ngược về 00:00.
              </p>
            </div>
          </div>

          <div className="timer-display">
            <div className="timer-session-label">
              {activeBlock.slot} • {activeBlock.platformName} ({activeBlock.durationMinutes} phút)
            </div>
            <div className="timer-clock">{formatClock(secondsLeft)}</div>
            <div className="timer-controls">
              <button
                type="button"
                className="btn btn-primary"
                onClick={() => setIsRunning((r) => !r)}
              >
                {isRunning ? <Pause size={16} /> : <Play size={16} />}
                <span>{isRunning ? 'Tạm dừng' : 'Bắt đầu'}</span>
              </button>
              <button type="button" className="btn btn-ghost-dark" onClick={resetTimer}>
                <RotateCcw size={15} />
                <span>Đặt lại</span>
              </button>
            </div>
          </div>

          <div style={{ marginTop: '1.25rem' }}>
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                marginBottom: '0.5rem',
              }}
            >
              <span style={{ fontSize: '0.84rem', fontWeight: 700 }}>
                Nhịp độ 7 ngày gần nhất
              </span>
              <span
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.3rem',
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.78rem',
                  fontWeight: 700,
                  color: 'var(--accent-hanko)',
                }}
              >
                <Flame size={15} />
                <span>Chuỗi {streakDays} ngày</span>
              </span>
            </div>

            <div className="week-bars">
              {last7Days.map((day) => {
                const heightPct = Math.min(100, Math.round((day.minutes / totalDailyMinutes) * 100));
                const isFull = day.minutes >= totalDailyMinutes;
                return (
                  <div
                    key={day.key}
                    className="week-bar-col"
                    title={`${day.key}: ${day.minutes} phút`}
                  >
                    <span
                      style={{
                        fontFamily: 'var(--font-mono)',
                        fontSize: '0.66rem',
                        color: 'var(--ink-muted)',
                      }}
                    >
                      {day.minutes > 0 ? `${day.minutes}p` : ''}
                    </span>
                    <div className="week-bar-track">
                      <div
                        className={`week-bar-fill ${isFull ? 'full' : ''}`}
                        style={{ height: `${heightPct}%` }}
                      />
                    </div>
                    <span className={`week-bar-label ${day.isToday ? 'today' : ''}`}>
                      {day.label}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
