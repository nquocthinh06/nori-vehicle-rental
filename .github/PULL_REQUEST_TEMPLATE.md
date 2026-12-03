## Tóm tắt thay đổi

<!-- Mô tả ngắn gọn mục tiêu, phạm vi và lý do của Pull Request -->

## Liên kết Issue

- Liên quan / Đóng Issue: `Refs #` (hoặc `Closes #`)

## Phân loại phạm vi

- [ ] Backend (`feat(be)` / `fix(be)` / `perf(be)` / `test(be)`) — Nguyễn Quốc Thịnh
- [ ] Frontend & UI/UX (`feat(fe)` / `fix(fe)` / `perf(fe)` / `test(fe)`) — Nguyễn Thị Thanh Trúc
- [ ] Shared / Integration (`feat(integration)` / `fix(integration)` / `test(integration)`)
- [ ] Tài liệu / Quy trình nhóm (`docs(team)` / `docs(readme)` / `chore(github)`)

## Danh sách file chính thay đổi

- ``

## Bảo toàn dữ liệu, Bảo mật & Phạm vi hệ thống

- [ ] Không chứa `.env`, mật khẩu, token, secret hoặc `nori.db` runtime trong diff
- [ ] Không sửa trực tiếp thư mục `src/app/(payload)/`
- [ ] Nếu có thay đổi schema/collection: đã kèm migration SQLite + PostgreSQL và chạy `pnpm db:check`
- [ ] Không làm mất hoặc ghi đè dữ liệu mẫu/hình ảnh hiện có

## Kết quả kiểm thử trước khi mở PR

- [ ] `git diff --check`
- [ ] `pnpm env:check`
- [ ] `pnpm format:check`
- [ ] `pnpm lint`
- [ ] `pnpm typecheck`
- [ ] `pnpm test` (bắt buộc khi thay đổi logic/BE/shared)
- [ ] `pnpm test:admin` (bắt buộc khi thay đổi Auth/RBAC/Admin)
- [ ] `pnpm build` & `pnpm test:e2e:isolated` (bắt buộc khi thay đổi UI/FE/Integration)

## Ghi chú cho Reviewer

<!-- Nêu các điểm cần lưu ý khi review hoặc kết quả kiểm thử đặc biệt -->
