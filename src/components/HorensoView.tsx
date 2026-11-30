import { useState } from 'react';
import { Check, Copy, FileText } from 'lucide-react';
import { HORENSO_TEMPLATES } from '../data/roadmapData';

export function HorensoView() {
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const handleCopy = async (id: string, subject: string, bodyJp: string) => {
    const fullText = `件名: ${subject}\n\n${bodyJp}`;
    try {
      await navigator.clipboard.writeText(fullText);
      setCopiedId(id);
      window.setTimeout(() => setCopiedId((curr) => (curr === id ? null : curr)), 2000);
    } catch {
      // Fallback ignored if clipboard unavailable
    }
  };

  return (
    <div>
      <div className="section-header">
        <div>
          <h2 className="section-title">Business Japanese: Keigo &amp; Horenso (報告・連絡・相談)</h2>
          <p className="section-subtitle">
            Bộ mẫu giao tiếp thực chiến Giai đoạn 4 cho kỹ sư BrSE: báo cáo tiến độ, cảnh báo sớm
            trễ deadline và đặt câu hỏi xác nhận Spec (Q&amp;A Sheet) với khách hàng Nhật.
          </p>
        </div>
        <span className="material-chip" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem' }}>
          <FileText size={14} />
          <span>3 Mẫu cốt lõi BrSE</span>
        </span>
      </div>

      <div className="template-grid">
        {HORENSO_TEMPLATES.map((tpl) => {
          const isCopied = copiedId === tpl.id;
          return (
            <section key={tpl.id} className="card template-card">
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'flex-start',
                  gap: '1rem',
                  flexWrap: 'wrap',
                }}
              >
                <div>
                  <span
                    className="category-tag"
                    style={{
                      background: 'var(--accent-hanko-soft)',
                      color: 'var(--accent-hanko)',
                      fontWeight: 700,
                    }}
                  >
                    {tpl.badge}
                  </span>
                  <h3 className="section-title" style={{ marginTop: '0.4rem', fontSize: '1.1rem' }}>
                    {tpl.title}
                  </h3>
                  <p className="section-subtitle">{tpl.scenario}</p>
                </div>

                <button
                  type="button"
                  className={`btn ${isCopied ? 'btn-success' : 'btn-primary'}`}
                  onClick={() => handleCopy(tpl.id, tpl.subject, tpl.bodyJp)}
                >
                  {isCopied ? <Check size={15} /> : <Copy size={15} />}
                  <span>{isCopied ? 'Đã sao chép mẫu JP' : 'Sao chép bản tiếng Nhật'}</span>
                </button>
              </div>

              <div className="template-columns">
                <div className="template-box jp">
                  <div
                    style={{
                      fontFamily: 'var(--font-mono)',
                      fontSize: '0.74rem',
                      fontWeight: 700,
                      color: 'var(--accent-blueprint)',
                    }}
                  >
                    BẢN TIẾNG NHẬT • 件名: {tpl.subject}
                  </div>
                  <pre>{tpl.bodyJp}</pre>
                </div>

                <div className="template-box">
                  <div
                    style={{
                      fontFamily: 'var(--font-mono)',
                      fontSize: '0.74rem',
                      fontWeight: 700,
                      color: 'var(--ink-secondary)',
                    }}
                  >
                    BẢN DỊCH NGHĨA TIẾNG VIỆT
                  </div>
                  <pre>{tpl.bodyVi}</pre>
                </div>
              </div>

              <div className="phrase-grid">
                {tpl.keyPhrases.map((kp) => (
                  <div key={kp.jp} className="phrase-pill">
                    <strong>{kp.jp}</strong>
                    <span>{kp.vi}</span>
                  </div>
                ))}
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
}
