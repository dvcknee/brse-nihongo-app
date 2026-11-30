# BrSE Nihongo 18M

Ứng dụng web theo dõi lộ trình tự học tiếng Nhật 18 tháng (N5 đến N2) dành cho sinh viên kỹ thuật, phần mềm nhúng và công nghệ ô tô chuẩn bị làm BrSE.

## Chức năng chính

- **Lộ trình 4 giai đoạn (18 tháng):** Theo dõi mốc từ vựng, Kanji, giáo trình cốt lõi (Minna no Nihongo, Shin Kanzen Master, Sou Matome) và checklist thực hành theo từng giai đoạn.
- **Lịch học 2 giờ/ngày và Focus Timer:** Chia sẵn 4 khung học (Sáng 30p WaniKani, Trưa 20p nghe Podcast/Language Reactor, Tối 30p Bunpro, Tối 40p Satori Reader), kèm đồng hồ đếm ngược và biểu đồ 7 ngày gần nhất.
- **5 nền tảng học tập cố định:** Truy cập nhanh WaniKani, Bunpro, Satori Reader, Language Reactor, Mazii và lưu lại chỉ số tiến độ cá nhân.
- **Sổ tay thuật ngữ IT / Ô tô và Flashcard:** Danh mục thuật ngữ đọc Spec (`仕様書`, `設計`, `結合テスト`, `組み込み`...), hỗ trợ ẩn phiên âm để luyện đọc Kanji trần, lật thẻ flashcard và tự thêm từ mới.
- **Mẫu câu Keigo & Horenso:** Các mẫu email báo cáo tiến độ, báo sớm rủi ro trễ hạn và Q&A xác nhận Spec có nút sao chép nhanh.

Toàn bộ tiến độ và từ vựng tự thêm được lưu cục bộ trong `LocalStorage` của trình duyệt.

## Công nghệ sử dụng

- React 18, TypeScript, Vite
- CSS thuần (không phụ thuộc framework CSS bên ngoài)

## Chạy ở máy local

```bash
npm install
npm run dev
```

## Build bản production

```bash
npm run build
npm run preview
```
