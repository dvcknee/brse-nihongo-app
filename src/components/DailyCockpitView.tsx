import { useEffect, useRef, useState } from 'react';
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

function playCompletionBeep() {
  try {
    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(880, ctx.currentTime);
    gain.gain.setValueAtTime(0.08, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.45);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 0.45);
  } catch {
    // Ignore audio context restrictions
  }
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
  const endTimeRef = useRef<number | null>(null);

  const activeBlock: DailyBlock =
    DAILY_BLOCKS.find((b) => b.id === activeBlockId) ?? DAILY_BLOCKS[0];

  // Timestamp-based countdown so switching to WaniKani/Bunpro tabs never drifts
  useEffect(() => {
    if (!isRunning) {
      endTimeRef.current = null;
      return;
    }

    if (endTimeRef.current === null) {
      endTimeRef.current = Date.now() + secondsLeft * 1000;
    }

    const syncClock = () => {
      if (endTimeRef.current === null) return;
      const remaining = Math.max(0, Math.ceil((endTimeRef.current - Date.now()) / 1000));
      setSecondsLeft(remaining);
      if (remaining === 0) {
        endTimeRef.current = null;
        setIsRunning(false);
        onToggleBlock(activeBlockId, true);
        playCompletionBeep();
      }
    };

    const interval = window.setInterval(syncClock, 250);
    document.addEventListener('visibilitychange', syncClock);
    return () => {
      window.clearInterval(interval);
      document.removeEventListener('visibilitychange', syncClock);
    };
  }, [isRunning, activeBlockId, onToggleBlock]);

  const toggleRunning = () => {
    if (isRunning) {
      if (endTimeRef.current !== null) {
        const remaining = Math.max(0, Math.ceil((endTimeRef.current - Date.now()) / 1000));
        setSecondsLeft(remaining);
      }
      endTimeRef.current = null;
      setIsRunning(false);
    } else {
      const startSeconds = secondsLeft > 0 ? secondsLeft : activeBlock.durationMinutes * 60;
      setSecondsLeft(startSeconds);
      endTimeRef.current = Date.now() + startSeconds * 1000;
      setIsRunning(true);
    }
  };

  const selectBlockForTimer = (block: DailyBlock) => {
    endTimeRef.current = null;
    setIsRunning(false);
    setActiveBlockId(block.id);
    setSecondsLeft(block.durationMinutes * 60);
  };

  const resetTimer = () => {
    endTimeRef.current = null;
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
            Phân bổ 2 giờ/ngày (Sáng 30p, Trưa 20p, Tối 30p Bunpro + 40p Satori) để không trùng
            lịch học chuyên ngành và lập trình.
          </p>
        </div>
        <span
          className="material-chip"
          style={{
            background: 'var(--accent-success-soft)',
            color: 'var(--accent-success)',
            borderColor: 'rgba(21, 115, 71, 0.25)',
            fontFamily: 'var(--font-mono)',
          }}
        >
          Hôm nay: {todayMinutes}/{totalDailyMinutes} phút ({progressPct}%)
        </span>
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
                    <span className="block-window">{block.timeWindow}</span>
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
          <div>
            <h3 className="section-title" style={{ fontSize: '1.08rem' }}>
              Đồng hồ Tập trung (Focus Timer)
            </h3>
            <p className="section-subtitle" style={{ fontSize: '0.8rem' }}>
              Đếm theo mốc thời gian thực, không bị chậm khi bạn chuyển sang tab WaniKani hay
              Bunpro.
            </p>
          </div>

          <div className="timer-display">
            <div className="timer-session-label">
              {activeBlock.slot}: {activeBlock.platformName} ({activeBlock.durationMinutes} phút)
            </div>
            <div className="timer-clock">{formatClock(secondsLeft)}</div>
            <div className="timer-controls">
              <button type="button" className="btn btn-primary" onClick={toggleRunning}>
                {isRunning ? <Pause size={16} /> : <Play size={16} />}
                <span>{isRunning ? 'Tạm dừng' : 'Bắt đầu'}</span>
              </button>
              <button type="button" className="btn btn-outline" onClick={resetTimer}>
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
                  color: 'var(--accent-primary)',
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
