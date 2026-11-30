import { ExternalLink, Layers } from 'lucide-react';
import { CORE_PLATFORMS } from '../data/roadmapData';

interface PlatformsViewProps {
  platformMetrics: Record<string, string>;
  onUpdateMetric: (platformId: string, value: string) => void;
}

export function PlatformsView({ platformMetrics, onUpdateMetric }: PlatformsViewProps) {
  return (
    <div>
      <div className="section-header">
        <div>
          <h2 className="section-title">Bộ 5 Trang web Học tập Tinh gọn (1 Mục = 1 Nền tảng)</h2>
          <p className="section-subtitle">
            Tránh phân tâm và tối ưu thời gian ngồi máy tính của dân kỹ thuật: chỉ dùng đúng 5 nền
            tảng cốt lõi và ghi chú chỉ số cá nhân trực tiếp bên dưới.
          </p>
        </div>
        <span className="material-chip" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem' }}>
          <Layers size={14} />
          <span>5 Nền tảng duy nhất</span>
        </span>
      </div>

      <div className="platform-grid">
        {CORE_PLATFORMS.map((platform) => (
          <article key={platform.id} className="card platform-card">
            <div className="platform-head">
              <div>
                <div className="platform-order">
                  0{platform.order} • {platform.goal}
                </div>
                <h3 className="platform-name">{platform.name}</h3>
                <div className="platform-domain">{platform.domain}</div>
              </div>
              <span className="platform-tag">{platform.tag}</span>
            </div>

            <p className="platform-rationale">{platform.rationale}</p>

            <div className="metric-input-group">
              <label
                htmlFor={`metric-${platform.id}`}
                className="metric-input-label"
              >
                Ghi chú tiến độ ({platform.metricLabel})
              </label>
              <input
                id={`metric-${platform.id}`}
                type="text"
                className="text-input"
                placeholder={platform.metricPlaceholder}
                value={platformMetrics[platform.id] ?? ''}
                onChange={(e) => onUpdateMetric(platform.id, e.target.value)}
              />
            </div>

            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                paddingTop: '0.4rem',
                borderTop: '1px solid var(--border-subtle)',
              }}
            >
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.74rem', color: 'var(--ink-muted)' }}>
                Áp dụng: {platform.bestPhases}
              </span>
              <a
                href={platform.url}
                target="_blank"
                rel="noreferrer"
                className="btn btn-primary"
              >
                <span>Mở {platform.name}</span>
                <ExternalLink size={14} />
              </a>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
