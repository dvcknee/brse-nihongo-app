import { ExternalLink } from 'lucide-react';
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
            Mỗi kỹ năng dùng đúng một nền tảng cố định. Bạn có thể ghi chú chỉ số cá nhân để theo
            dõi tiến độ ngay trên trang.
          </p>
        </div>
      </div>

      <div className="platform-grid">
        {CORE_PLATFORMS.map((platform) => (
          <article key={platform.id} className="card platform-card">
            <div className="platform-head">
              <div>
                <div className="platform-goal">
                  {platform.order}. {platform.goal}
                </div>
                <h3 className="platform-name">{platform.name}</h3>
                <div className="platform-domain">{platform.domain}</div>
              </div>
              <span className="category-tag">{platform.tag}</span>
            </div>

            <p className="platform-rationale">{platform.rationale}</p>

            <div className="field-group">
              <label htmlFor={`metric-${platform.id}`} className="field-label">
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
                paddingTop: '0.45rem',
                borderTop: '1px solid var(--border-subtle)',
              }}
            >
              <span
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.74rem',
                  color: 'var(--ink-muted)',
                }}
              >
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
