import { FormEvent, useMemo, useState } from 'react';
import {
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Eye,
  EyeOff,
  Layers,
  Plus,
  RotateCw,
  Trash2,
  Volume2,
} from 'lucide-react';
import { TechTerm } from '../data/roadmapData';
import { isSpeechSupported, speakJapanese } from '../utils/speech';

interface GlossaryViewProps {
  terms: TechTerm[];
  masteredTermIds: string[];
  onToggleMastered: (termId: string) => void;
  onAddTerm: (term: Omit<TechTerm, 'id'>) => void;
  onRemoveCustomTerm: (termId: string) => void;
}

type CategoryFilter = 'Tất cả' | TechTerm['category'] | 'Chưa thuộc';

const CATEGORIES: CategoryFilter[] = [
  'Tất cả',
  'Chưa thuộc',
  'Spec & Thiết kế',
  'Embedded & Ô tô',
  'Kiểm thử & QA',
  'Giao tiếp BrSE',
];

export function GlossaryView({
  terms,
  masteredTermIds,
  onToggleMastered,
  onAddTerm,
  onRemoveCustomTerm,
}: GlossaryViewProps) {
  const [category, setCategory] = useState<CategoryFilter>('Tất cả');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [showReading, setShowReading] = useState<boolean>(true);
  const [flashcardMode, setFlashcardMode] = useState<boolean>(false);
  const [cardIndex, setCardIndex] = useState<number>(0);
  const [isFlipped, setIsFlipped] = useState<boolean>(false);
  const [showAddForm, setShowAddForm] = useState<boolean>(false);

  // Add Term Form State
  const [kanji, setKanji] = useState('');
  const [kana, setKana] = useState('');
  const [romaji, setRomaji] = useState('');
  const [meaningVi, setMeaningVi] = useState('');
  const [termCategory, setTermCategory] = useState<TechTerm['category']>('Embedded & Ô tô');
  const [exampleJp, setExampleJp] = useState('');
  const [exampleVi, setExampleVi] = useState('');

  const filteredTerms = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return terms.filter((t) => {
      const matchesCat =
        category === 'Tất cả'
          ? true
          : category === 'Chưa thuộc'
            ? !masteredTermIds.includes(t.id)
            : t.category === category;
      if (!matchesCat) return false;
      if (!q) return true;
      return (
        t.kanji.toLowerCase().includes(q) ||
        t.kana.toLowerCase().includes(q) ||
        t.romaji.toLowerCase().includes(q) ||
        t.meaningVi.toLowerCase().includes(q) ||
        (t.hanViet ?? '').toLowerCase().includes(q)
      );
    });
  }, [terms, category, masteredTermIds, searchQuery]);

  const safeIndex = filteredTerms.length > 0 ? cardIndex % filteredTerms.length : 0;
  const activeCard = filteredTerms[safeIndex];

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!kanji.trim() || !meaningVi.trim()) return;
    onAddTerm({
      kanji: kanji.trim(),
      kana: kana.trim() || kanji.trim(),
      romaji: romaji.trim() || '-',
      meaningVi: meaningVi.trim(),
      meaningEn: '',
      category: termCategory,
      exampleJp: exampleJp.trim() || `${kanji.trim()}を確認します。`,
      exampleVi: exampleVi.trim() || `Xác nhận ${meaningVi.trim().toLowerCase()}.`,
    });
    setKanji('');
    setKana('');
    setRomaji('');
    setMeaningVi('');
    setExampleJp('');
    setExampleVi('');
    setShowAddForm(false);
  };

  const speechReady = isSpeechSupported();

  const masteredCount = masteredTermIds.length;

  return (
    <div>
      <div className="section-header">
        <div>
          <h2 className="section-title">Sổ tay Thuật ngữ IT / Embedded &amp; Ô tô (Giai đoạn 4)</h2>
          <p className="section-subtitle">
            Tổng hợp Katakana &amp; Hán tự chuyên ngành đọc Spec (仕様書, 設計, 結合テスト, 組み込み…)
            kèm chế độ Flashcard lật thẻ và thêm thuật ngữ cá nhân.
          </p>
        </div>

        <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
          <button
            type="button"
            className="btn btn-outline"
            onClick={() => setShowReading((v) => !v)}
          >
            {showReading ? <EyeOff size={15} /> : <Eye size={15} />}
            <span>{showReading ? 'Ẩn phiên âm (Luyện đọc trần)' : 'Hiện phiên âm'}</span>
          </button>

          <button
            type="button"
            className={`btn ${flashcardMode ? 'btn-primary' : 'btn-outline'}`}
            onClick={() => {
              setFlashcardMode((v) => !v);
              setIsFlipped(false);
              setCardIndex(0);
            }}
          >
            <Layers size={15} />
            <span>{flashcardMode ? 'Xem dạng Danh sách' : 'Chế độ Flashcard'}</span>
          </button>

          <button
            type="button"
            className="btn btn-primary"
            onClick={() => setShowAddForm((v) => !v)}
          >
            <Plus size={15} />
            <span>Thêm thuật ngữ</span>
          </button>
        </div>
      </div>

      {/* Add Term Form (Explicit Labels Above Every Input) */}
      {showAddForm && (
        <form className="card add-term-form" onSubmit={handleSubmit}>
          <div className="field-group">
            <label htmlFor="term-kanji" className="field-label">
              Chữ Nhật / Kanji *
            </label>
            <input
              id="term-kanji"
              type="text"
              className="text-input"
              placeholder="VD: 障害対応"
              value={kanji}
              onChange={(e) => setKanji(e.target.value)}
              required
            />
          </div>

          <div className="field-group">
            <label htmlFor="term-kana" className="field-label">
              Hiragana / Katakana
            </label>
            <input
              id="term-kana"
              type="text"
              className="text-input"
              placeholder="VD: しょうがいたいおう"
              value={kana}
              onChange={(e) => setKana(e.target.value)}
            />
          </div>

          <div className="field-group">
            <label htmlFor="term-romaji" className="field-label">
              Romaji
            </label>
            <input
              id="term-romaji"
              type="text"
              className="text-input"
              placeholder="VD: Shougai Taiou"
              value={romaji}
              onChange={(e) => setRomaji(e.target.value)}
            />
          </div>

          <div className="field-group">
            <label htmlFor="term-meaning" className="field-label">
              Nghĩa tiếng Việt *
            </label>
            <input
              id="term-meaning"
              type="text"
              className="text-input"
              placeholder="VD: Xử lý sự cố"
              value={meaningVi}
              onChange={(e) => setMeaningVi(e.target.value)}
              required
            />
          </div>

          <div className="field-group">
            <label htmlFor="term-category" className="field-label">
              Nhóm thuật ngữ
            </label>
            <select
              id="term-category"
              className="text-input"
              value={termCategory}
              onChange={(e) => setTermCategory(e.target.value as TechTerm['category'])}
            >
              <option value="Spec & Thiết kế">Spec &amp; Thiết kế</option>
              <option value="Embedded & Ô tô">Embedded &amp; Ô tô</option>
              <option value="Kiểm thử & QA">Kiểm thử &amp; QA</option>
              <option value="Giao tiếp BrSE">Giao tiếp BrSE</option>
            </select>
          </div>

          <div className="field-group">
            <label htmlFor="term-example-jp" className="field-label">
              Câu ví dụ (Tiếng Nhật)
            </label>
            <input
              id="term-example-jp"
              type="text"
              className="text-input"
              placeholder="Tùy chọn"
              value={exampleJp}
              onChange={(e) => setExampleJp(e.target.value)}
            />
          </div>

          <div className="field-group">
            <label htmlFor="term-example-vi" className="field-label">
              Dịch ví dụ (Tiếng Việt)
            </label>
            <input
              id="term-example-vi"
              type="text"
              className="text-input"
              placeholder="Tùy chọn"
              value={exampleVi}
              onChange={(e) => setExampleVi(e.target.value)}
            />
          </div>

          <div style={{ display: 'flex', gap: '0.5rem' }}>
            <button type="submit" className="btn btn-primary" style={{ flex: 1 }}>
              Lưu vào sổ tay
            </button>
            <button
              type="button"
              className="btn btn-outline"
              onClick={() => setShowAddForm(false)}
            >
              Hủy
            </button>
          </div>
        </form>
      )}

      {/* Filter & Search Bar */}
      <div className="filter-bar">
        <div className="filter-pills">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              className={`filter-pill ${category === cat ? 'active' : ''}`}
              onClick={() => {
                setCategory(cat);
                setCardIndex(0);
                setIsFlipped(false);
              }}
            >
              {cat}
            </button>
          ))}
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', flexWrap: 'wrap' }}>
          <div className="field-group" style={{ minWidth: '220px' }}>
            <label htmlFor="glossary-search" className="field-label" style={{ fontSize: '0.72rem' }}>
              Tìm kiếm thuật ngữ
            </label>
            <input
              id="glossary-search"
              type="search"
              className="text-input"
              placeholder="Kanji, Kana, Romaji hoặc nghĩa..."
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setCardIndex(0);
              }}
            />
          </div>
          <span
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '0.78rem',
              color: 'var(--ink-secondary)',
              alignSelf: 'flex-end',
              paddingBottom: '0.45rem',
            }}
          >
            Đã thuộc: <strong>{masteredCount}</strong>/{terms.length}
          </span>
        </div>
      </div>

      {/* Flashcard Mode */}
      {flashcardMode ? (
        filteredTerms.length === 0 ? (
          <div className="card flashcard-stage">
            <p style={{ margin: 0, color: 'var(--ink-secondary)' }}>
              Không có thuật ngữ nào trong bộ lọc này. Hãy chuyển sang &ldquo;Tất cả&rdquo; để ôn tập!
            </p>
          </div>
        ) : (
          <div className="card flashcard-stage">
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                fontFamily: 'var(--font-mono)',
                fontSize: '0.78rem',
                color: 'var(--ink-muted)',
              }}
            >
              <span>{activeCard.category}</span>
              <span>
                Thẻ {safeIndex + 1} / {filteredTerms.length}
              </span>
            </div>

            <div
              className="flashcard-face"
              role="button"
              tabIndex={0}
              onClick={() => setIsFlipped((f) => !f)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setIsFlipped((f) => !f);
                }
              }}
            >
              {!isFlipped ? (
                <>
                  <div className="flashcard-kanji-big">{activeCard.kanji}</div>
                  {showReading && (
                    <div className="term-reading">
                      {activeCard.kana} • {activeCard.romaji}
                    </div>
                  )}
                  <span style={{ fontSize: '0.78rem', color: 'var(--ink-muted)', marginTop: '0.5rem' }}>
                    Nhấn vào thẻ để xem nghĩa &amp; câu ví dụ
                  </span>
                </>
              ) : (
                <>
                  <div className="term-reading">
                    {activeCard.kanji} ({activeCard.kana})
                    {activeCard.hanViet ? ` • Hán Việt: ${activeCard.hanViet}` : ''}
                  </div>
                  <div style={{ fontSize: '1.3rem', fontWeight: 700, color: 'var(--ink-primary)' }}>
                    {activeCard.meaningVi}
                  </div>
                  {activeCard.meaningEn && (
                    <div style={{ fontSize: '0.84rem', color: 'var(--ink-muted)' }}>
                      {activeCard.meaningEn}
                    </div>
                  )}
                  <div className="term-example" style={{ width: '100%', textAlign: 'left', marginTop: '0.5rem' }}>
                    <div className="term-example-jp">{activeCard.exampleJp}</div>
                    <div className="term-example-vi">{activeCard.exampleVi}</div>
                  </div>
                </>
              )}
            </div>

            <div style={{ display: 'flex', justifyContent: 'center', gap: '0.65rem', flexWrap: 'wrap' }}>
              <button
                type="button"
                className="btn btn-outline"
                onClick={() => {
                  setIsFlipped(false);
                  setCardIndex((i) => (i - 1 + filteredTerms.length) % filteredTerms.length);
                }}
              >
                <ChevronLeft size={16} />
                <span>Thẻ trước</span>
              </button>

              <button
                type="button"
                className="btn btn-outline"
                onClick={() => setIsFlipped((f) => !f)}
              >
                <RotateCw size={15} />
                <span>Lật thẻ</span>
              </button>

              {speechReady && (
                <button
                  type="button"
                  className="btn btn-outline"
                  onClick={() => speakJapanese(isFlipped ? activeCard.exampleJp : activeCard.kanji)}
                  title={isFlipped ? 'Nghe phát âm câu ví dụ' : 'Nghe phát âm thuật ngữ'}
                >
                  <Volume2 size={15} />
                  <span>{isFlipped ? 'Nghe ví dụ' : 'Phát âm'}</span>
                </button>
              )}

              <button
                type="button"
                className={`btn ${
                  masteredTermIds.includes(activeCard.id) ? 'btn-success' : 'btn-primary'
                }`}
                onClick={() => onToggleMastered(activeCard.id)}
              >
                <CheckCircle2 size={15} />
                <span>
                  {masteredTermIds.includes(activeCard.id) ? 'Đã thuộc' : 'Đánh dấu đã thuộc'}
                </span>
              </button>

              <button
                type="button"
                className="btn btn-outline"
                onClick={() => {
                  setIsFlipped(false);
                  setCardIndex((i) => (i + 1) % filteredTerms.length);
                }}
              >
                <span>Thẻ sau</span>
                <ChevronRight size={16} />
              </button>
            </div>
          </div>
        )
      ) : (
        /* Grid List Mode */
        <div className="glossary-grid">
          {filteredTerms.map((term) => {
            const isMastered = masteredTermIds.includes(term.id);
            const isCustom = term.id.startsWith('custom-');

            return (
              <article key={term.id} className={`card term-card ${isMastered ? 'mastered' : ''}`}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.4rem' }}>
                  <span className="category-tag">{term.category}</span>
                  <div style={{ display: 'flex', gap: '0.35rem', alignItems: 'center' }}>
                    {term.fromRoadmap && (
                      <span
                        className="category-tag"
                        style={{
                          background: 'var(--accent-primary-soft)',
                          color: 'var(--accent-primary)',
                          fontWeight: 700,
                        }}
                      >
                        Trong lộ trình
                      </span>
                    )}
                    {isCustom && (
                      <button
                        type="button"
                        onClick={() => onRemoveCustomTerm(term.id)}
                        title="Xóa thuật ngữ tự thêm"
                        style={{
                          border: 'none',
                          background: 'transparent',
                          color: 'var(--ink-muted)',
                          cursor: 'pointer',
                          padding: '2px',
                        }}
                      >
                        <Trash2 size={14} />
                      </button>
                    )}
                  </div>
                </div>

                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '0.5rem' }}>
                  <div>
                    <div className="term-kanji">{term.kanji}</div>
                    {showReading && (
                      <div className="term-reading">
                        {term.kana} • {term.romaji}
                      </div>
                    )}
                    {term.hanViet && <div className="term-hanviet">Hán Việt: {term.hanViet}</div>}
                  </div>
                  {speechReady && (
                    <button
                      type="button"
                      className="btn btn-outline"
                      style={{ padding: '0.35rem 0.5rem' }}
                      onClick={() => speakJapanese(term.kanji)}
                      aria-label={`Nghe phát âm ${term.kanji}`}
                      title="Nghe phát âm tiếng Nhật (ja-JP)"
                    >
                      <Volume2 size={15} />
                    </button>
                  )}
                </div>

                <div className="term-meaning">{term.meaningVi}</div>

                <div className="term-example">
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '0.4rem' }}>
                    <div className="term-example-jp">{term.exampleJp}</div>
                    {speechReady && (
                      <button
                        type="button"
                        onClick={() => speakJapanese(term.exampleJp)}
                        aria-label="Nghe câu ví dụ tiếng Nhật"
                        title="Nghe câu ví dụ"
                        style={{
                          border: 'none',
                          background: 'transparent',
                          color: 'var(--accent-primary)',
                          cursor: 'pointer',
                          padding: '2px',
                          flexShrink: 0,
                        }}
                      >
                        <Volume2 size={14} />
                      </button>
                    )}
                  </div>
                  <div className="term-example-vi">{term.exampleVi}</div>
                </div>

                <div style={{ marginTop: 'auto', paddingTop: '0.35rem' }}>
                  <button
                    type="button"
                    className={`btn ${isMastered ? 'btn-success' : 'btn-outline'}`}
                    style={{ width: '100%' }}
                    onClick={() => onToggleMastered(term.id)}
                  >
                    <CheckCircle2 size={15} />
                    <span>{isMastered ? 'Đã thuộc từ này' : 'Đánh dấu đã thuộc'}</span>
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
