# HƯỚNG DẪN ĐÓNG GÓP & QUY TRÌNH PHÁT TRIỂN — NORI VEHICLE RENTAL

Tài liệu này quy định quy trình làm việc chuẩn trên Git/GitHub cho đội ngũ phát triển **NORI Vehicle Rental** gồm 02 thành viên:

- **Nguyễn Quốc Thịnh** — Project Lead & Backend Developer (`nquocthinh06`)
- **Nguyễn Thị Thanh Trúc** — Frontend Developer & UI/UX Developer

Xem bảng phân công chi tiết theo từng module tại [docs/TASK_ASSIGNMENT.md](docs/TASK_ASSIGNMENT.md) và phạm vi trách nhiệm tại [TEAM_CONTRIBUTIONS.md](TEAM_CONTRIBUTIONS.md).

---

## 1. Quy ước Nhánh Git (Git Branching Standard)

Nhánh `main` luôn duy trì trạng thái ổn định và vượt qua toàn bộ cổng kiểm tra CI. Mọi thay đổi phải phát triển trên nhánh riêng và hợp nhất vào `main` thông qua **Pull Request**:

| Mẫu tên nhánh             | Mục đích                                                                          | Phụ trách chính               |
| :------------------------ | :-------------------------------------------------------------------------------- | :---------------------------- |
| `main`                    | Phiên bản ổn định của dự án (protected, không push trực tiếp khi có thay đổi lớn) | Project Lead review & merge   |
| `feat/be/<task>`          | Phát triển chức năng Backend mới                                                  | Nguyễn Quốc Thịnh             |
| `feat/fe/<task>`          | Phát triển chức năng Frontend / UI mới                                            | Nguyễn Thị Thanh Trúc         |
| `fix/be/<task>`           | Sửa lỗi Backend, Database, API, bảo mật                                           | Nguyễn Quốc Thịnh             |
| `fix/fe/<task>`           | Sửa lỗi giao diện, responsive, hydration, PWA                                     | Nguyễn Thị Thanh Trúc         |
| `test/be/<task>`          | Bổ sung hoặc cập nhật kiểm thử Backend / API                                      | Nguyễn Quốc Thịnh             |
| `test/fe/<task>`          | Bổ sung hoặc cập nhật kiểm thử UI / Responsive / E2E                              | Nguyễn Thị Thanh Trúc         |
| `feat/integration/<task>` | Tích hợp luồng nghiệp vụ đầu-cuối FE ↔ BE                                         | Hai thành viên phối hợp       |
| `docs/team-contributions` | Tài liệu phân công, quy trình và template quản lý nhóm                            | Hai thành viên / Project Lead |

---

## 2. Quy ước Git Commit (Conventional Commits)

Mỗi commit phải đại diện cho **một thay đổi độc lập, có phạm vi rõ ràng**. Không gộp nhiều thay đổi không liên quan (ví dụ vừa sửa schema CSDL vừa chỉnh CSS giao diện) vào cùng một commit, không tạo commit rỗng hoặc commit giả.

### 2.1. Danh mục Commit Backend — Nguyễn Quốc Thịnh

- `feat(be): implement backend system architecture`
- `feat(be): configure Payload CMS and SQLite database`
- `feat(be): implement authentication and authorization`
- `feat(be): implement RBAC access control`
- `feat(be): implement vehicle management APIs`
- `feat(be): implement rental booking workflow`
- `feat(be): implement vehicle availability and rental locking`
- `feat(be): implement rental pricing engine`
- `feat(be): implement promotion and voucher validation`
- `feat(be): implement payment and deposit workflows`
- `feat(be): implement admin management APIs`
- `feat(be): implement CMS and media management`
- `feat(be): implement database synchronization`
- `feat(be): implement database backup and recovery`
- `fix(be): improve security and data integrity`
- `test(be): verify business rules and RBAC`
- `test(be): add API and integration tests`
- `perf(be): optimize database queries and server caching`
- `docs(be): document API and database architecture`
- `chore(be): configure deployment environment`

### 2.2. Danh mục Commit Frontend — Nguyễn Thị Thanh Trúc

- `feat(fe): implement NORI design system`
- `feat(fe): develop homepage and hero carousel`
- `feat(fe): implement header footer and navigation`
- `feat(fe): develop reusable UI components`
- `feat(fe): implement vehicle catalogue and filters`
- `feat(fe): develop vehicle details and image gallery`
- `feat(fe): implement login and registration interfaces`
- `feat(fe): develop customer account interface`
- `feat(fe): implement rental checkout interface`
- `feat(fe): develop booking management interface`
- `feat(fe): develop admin dashboard interfaces`
- `feat(fe): implement promotion and payment interfaces`
- `feat(fe): implement notification and popup components`
- `feat(fe): develop posts and promotional banners`
- `feat(fe): implement responsive web design`
- `feat(fe): implement mobile-first navigation`
- `feat(fe): enhance PWA user experience`
- `perf(fe): optimize images and rendering performance`
- `fix(fe): resolve UI and hydration issues`
- `test(fe): add UI and responsive regression tests`
- `test(fe): verify mobile and browser compatibility`
- `docs(fe): document frontend and design system`

### 2.3. Danh mục Commit Phối hợp (Integration & Team)

- `feat(integration): integrate frontend and backend services`
- `fix(integration): resolve business workflow inconsistencies`
- `test(integration): verify end-to-end rental workflows`
- `test(integration): perform system regression testing`
- `docs(team): define team responsibilities`
- `docs(team): update project documentation`

### 2.4. Quy tắc Danh tính Tác giả Commit

- Mỗi thành viên phải cấu hình đúng `git config user.name` và `git config user.email` gắn với tài khoản GitHub cá nhân đã xác thực trước khi commit.
- Chỉ thêm trailer `Co-authored-by: Tên Thành Viên <email-đã-xác-thực>` khi cả hai thành viên thực sự cùng đóng góp vào nội dung của commit đó.
- Không sửa đổi tác giả, ngày giờ hoặc lịch sử commit đã push trên `main`.

---

## 3. Quy tắc Bảo toàn Dữ liệu, Bảo mật & Chống Xung đột

1. **Tuyệt đối không commit dữ liệu nhạy cảm hoặc database runtime**:
   - Không đưa `.env`, `.env.local`, khóa bí mật, token, mật khẩu hoặc `nori.db` / `*.db-wal` / `*.db-shm` (dữ liệu runtime) lên GitHub.
   - Không chỉnh sửa `.gitignore` để ép Git theo dõi tệp bí mật hoặc dữ liệu khách hàng thật.
   - Không xóa, reset hoặc chạy kiểm thử trực tiếp lên `nori.db` đang sử dụng; mọi kiểm thử E2E/Admin phải chạy qua cơ chế DB cô lập (`pnpm test:e2e:isolated`, `pnpm test:admin`).
2. **Bảo toàn hình ảnh & dữ liệu DEMO giữa hai máy**:
   - Khi thay đổi nội dung mẫu chia sẻ (banner, bài viết, mẫu xe), sử dụng quy trình `pnpm dev:sync:export` / `pnpm data:export` và kiểm toán bằng `pnpm media:audit` (xem chi tiết tại [docs/TEAM-WORKFLOW.md](docs/TEAM-WORKFLOW.md)).
3. **Không chỉnh sửa thư mục hệ thống do Payload quản lý**:
   - Không sửa trực tiếp các tệp dưới `src/app/(payload)/`.
   - Khi thay đổi collection hoặc trường dữ liệu mới, tuân thủ đủ quy trình migration SQLite + PostgreSQL (`pnpm db:check`, `pnpm db:migrate:safe`, `pnpm db:pg:audit`).
4. **Cấm thao tác Git phá hủy lịch sử**:
   - Không sử dụng `git push --force` lên `main` hoặc nhánh dùng chung.
   - Không sử dụng `git reset --hard` khi xử lý xung đột khi chưa sao lưu/stash thay đổi.

---

## 4. Quy trình Kiểm thử Bắt buộc Trước khi Tạo Pull Request

Tùy theo phạm vi thay đổi, chạy bộ lệnh kiểm tra tương ứng trước khi commit và push:

```bash
# Kiểm tra sạch sẽ diff & trạng thái tệp
git status
git diff --check

# Kiểm tra cấu hình, định dạng, linter và TypeScript
pnpm env:check
pnpm format:check
pnpm lint
pnpm typecheck

# Khi thay đổi Backend / Database / Nghiệp vụ
pnpm db:check
pnpm test
pnpm test:admin

# Khi thay đổi Frontend / UI / Luồng tích hợp E2E
pnpm build
pnpm test:e2e:isolated
```

---

## 5. Quy trình Tạo & Review Pull Request

1. Cập nhật `main` mới nhất (`git pull origin main`) và tách nhánh đúng quy ước.
2. Thực hiện công việc theo đúng phạm vi Issue đã phân công.
3. Kiểm tra `git diff` để đảm bảo chỉ stage các tệp liên quan.
4. Push nhánh lên GitHub (`git push -u origin <tên-nhánh>`) và mở Pull Request theo mẫu [.github/PULL_REQUEST_TEMPLATE.md](.github/PULL_REQUEST_TEMPLATE.md).
5. Liên kết Issue tương ứng (ví dụ `Refs #12` hoặc `Closes #12`).
6. Project Lead (Nguyễn Quốc Thịnh) review code, kiểm tra kết quả CI trên `.github/workflows/ci.yml` và chỉ merge khi tất cả kiểm tra đạt yêu cầu.
