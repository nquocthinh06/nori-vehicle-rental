<div align="center">

<img src="public/nori-mark.svg" alt="NORI Vehicle Rental Logo" width="56" height="56" />

# NORI Vehicle Rental

**Thuê xe linh hoạt · Tự tin trên mọi hành trình**

Nền tảng cho thuê xe tự lái và hỗ trợ tư vấn mua phương tiện tại Việt Nam.

![Next.js](https://img.shields.io/badge/Next.js-16.4.6-192a2c?style=flat-square&logo=nextdotjs&logoColor=white)
![React](https://img.shields.io/badge/React-19.3.1-087568?style=flat-square&logo=react&logoColor=white)
![Payload CMS](https://img.shields.io/badge/Payload_CMS-4.0.0--beta.8-192a2c?style=flat-square)
![TypeScript](https://img.shields.io/badge/TypeScript-6.0.3-087568?style=flat-square&logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4.0.0-087568?style=flat-square&logo=tailwindcss&logoColor=white)
![SQLite & PostgreSQL](https://img.shields.io/badge/Database-SQLite_%2B_PostgreSQL-192a2c?style=flat-square)

[Giới thiệu](#giới-thiệu) · [Công nghệ](#technology-stack) · [Chức năng](#chức-năng) · [Thành viên](#thành-viên-và-phân-công) · [Kiến trúc](#kiến-trúc-hệ-thống) · [Cài đặt](#cài-đặt-và-khởi-chạy) · [Kiểm thử](#kiểm-thử-và-triển-khai) · [Đóng góp](#quy-trình-đóng-góp) · [Tài liệu](#tài-liệu-kỹ-thuật) · [Giới hạn](#giới-hạn-hiện-tại)

</div>

---

## Giới thiệu

**NORI Vehicle Rental** số hóa quy trình tìm kiếm, kiểm tra lịch trống, đặt thuê và quản lý phương tiện (ô tô, xe máy, xe bán tải), đồng thời hỗ trợ tư vấn mua xe và đặt lịch lái thử tại Việt Nam. Hệ thống kết hợp cổng trải nghiệm khách hàng và trung tâm quản trị vận hành trên cùng nền tảng Next.js Full-stack và Payload CMS.

| Trải nghiệm khách hàng                | Vận hành quản trị                      | Nền tảng kỹ thuật                     |
| ------------------------------------- | -------------------------------------- | ------------------------------------- |
| Tìm xe, kiểm tra lịch trống, đặt thuê | Quản lý kho xe, đơn thuê, đa chi nhánh | Payload CMS, SQLite WAL & PostgreSQL  |
| Trợ lý AI tư vấn, Mobile-first, PWA   | Thanh toán, khuyến mãi, báo cáo, CMS   | Transaction, RBAC, cache revalidation |

## Technology Stack

| Lớp kiến trúc             | Công nghệ chính                                                           | Phiên bản / Cấu hình                      | Vai trò trong hệ thống                                                  |
| ------------------------- | ------------------------------------------------------------------------- | ----------------------------------------- | ----------------------------------------------------------------------- |
| **Frontend**              | Next.js (App Router), React, Tailwind CSS, TypeScript                     | `16.4.6` / `19.3.1` / `4.0.0` / `6.0.3`   | Giao diện khách hàng, Admin Dashboard, SSG/ISR, Responsive & PWA        |
| **Backend & CMS**         | Payload CMS, API Route Handlers, Server Actions                           | `4.0.0-beta.8`                            | Quản trị 33 Collections + 2 Globals, RBAC, nghiệp vụ thuê xe            |
| **Database**              | SQLite (`@payloadcms/db-sqlite`) & PostgreSQL (`@payloadcms/db-postgres`) | WAL (Dev/Standalone) + PG/Neon            | Lưu trữ dữ liệu, `rental_days` unique lock, Drizzle ORM (`push: false`) |
| **AI & Media**            | `@google/genai`, `sharp`, `@vercel/blob`                                  | `3.6.1` / `0.35.4`                        | Trợ lý AI Gemini Free Tier + Rule-based Fallback, tối ưu hình ảnh       |
| **Kiểm thử & Chất lượng** | Node Test Runner, Playwright, Axe Core, oxfmt                             | Built-in / `1.65.1` / `4.14.0` / `0.73.0` | Unit/Integration tests, E2E cô lập DB, WCAG 2.2 AA, formatting          |
| **Toolchain**             | Node.js, pnpm                                                             | `>= 24.22.1 < 25.0.0` / `pnpm 10`         | Môi trường thực thi và quản lý gói phụ thuộc                            |

## Chức năng

| Khách hàng                                                                      | Quản trị viên                                                                                    |
| ------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------ |
| Đăng ký, đăng nhập, quản lý tài khoản và hồ sơ cá nhân                          | Quản lý khách hàng, nhân sự và phân quyền RBAC                                                   |
| Tìm kiếm tiếng Việt không dấu, lọc xe đa tiêu chí, xem thông số và thư viện ảnh | Quản lý dòng xe, kho phương tiện, bảo dưỡng và Smart Vehicle Import                              |
| Kiểm tra lịch trống thời gian thực, tính giá tự động và áp dụng voucher         | Quản lý đơn thuê: duyệt, bàn giao, theo dõi hành trình, trả xe                                   |
| Đặt xe, chỉnh sửa đơn chờ duyệt, theo dõi trạng thái và thanh toán đặt cọc      | Quản lý tiền cọc, thanh toán, đối soát, hoàn tiền và khuyến mãi                                  |
| Yêu thích, thông báo duyệt đơn, đánh giá đã xác minh, tư vấn mua xe / lái thử   | Quản lý đa chi nhánh, kho xe, điểm giao nhận, điều chuyển và giao nhận tận nơi                   |
| Trợ lý AI NORI, giao diện đa thiết bị, PWA và trang ngoại tuyến (`/offline`)    | Quản lý đánh giá, Hero Slider, banner, bài viết, AI (`/dashboard/ai`), báo cáo CSV và audit logs |

<details>
<summary><strong>Xem chi tiết cấu trúc phân hệ khách hàng và 22 phân hệ quản trị</strong></summary>

- **Cổng khách hàng & Public Web**: Trang chủ CMS (`/`), danh mục xe (`/vehicles`), chi tiết xe 8 tab (`/vehicles/[slug]`), đặt thuê (`/checkout`), quản lý đơn (`/my-bookings`), tài khoản (`/account`), yêu thích (`/favorites`), bài viết (`/posts`), giới thiệu & hỗ trợ (`/about`, `/support`), chế độ ngoại tuyến (`/offline`).
- **Trung tâm quản trị (`/dashboard/*` & `/admin`)**:
  - **Vận hành & Danh mục**: Tổng quan (`/dashboard`), Đơn thuê (`/dashboard/bookings`), Xe thực tế (`/dashboard/vehicles`), Dòng xe & Smart Import (`/dashboard/models`), Yêu cầu mua xe (`/dashboard/inquiries`), Khách hàng & Đánh giá (`/dashboard/customers`), Bảo dưỡng (`/dashboard/maintenance`), Khuyến mãi (`/dashboard/promotions`).
  - **Tài chính & Thanh toán**: Giao dịch, xác nhận thu chi, đối soát webhook và hoàn tiền (`/dashboard/payments`).
  - **Đa chi nhánh & Logistics**: Chi nhánh (`/dashboard/branches`), Kho xe (`/dashboard/warehouses`), Điểm giao nhận (`/dashboard/locations`), Nhân sự & RBAC (`/dashboard/staff`), Điều chuyển xe (`/dashboard/transfers`), Giao nhận tận nơi (`/dashboard/deliveries`), Định giá địa điểm & thuê một chiều (`/dashboard/location-pricing`), Báo cáo chi nhánh & xuất CSV (`/dashboard/branch-reports`).
  - **CMS, AI & Hệ thống**: Nội dung trang chủ (`/dashboard/content`), Bài viết (`/dashboard/posts`), Báo cáo tổng hợp (`/dashboard/reports`), Quản trị viên & Audit Logs (`/dashboard/admins`), Đồng bộ & Sao lưu (`/dashboard/system`), Trợ lý AI (`/dashboard/ai`), Payload CMS (`/admin`).

</details>

## Thành viên và phân công

| Thành viên                | Vai trò                                   | GitHub / Danh tính                                         | Trách nhiệm chính                                                                                                                     |
| ------------------------- | ----------------------------------------- | ---------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------- |
| **Nguyễn Quốc Thịnh**     | Backend Developer (BE) & Project Lead     | [`@nquocthinh06`](https://github.com/nquocthinh06)         | Kiến trúc hệ thống, Payload CMS, Database, API, nghiệp vụ, bảo mật, kiểm thử BE, triển khai và tài liệu BE                            |
| **Nguyễn Thị Thanh Trúc** | Frontend Developer (FE) & UI/UX Developer | [`@nguyentruc241006`](https://github.com/nguyentruc241006) | Thiết kế UI/UX, Design System NORI, giao diện khách hàng & Admin Dashboard, Responsive, PWA, tích hợp API, kiểm thử FE và tài liệu FE |

<details>
<summary><strong>Xem bảng phân công chi tiết theo module và hạng mục công việc</strong></summary>

| Module / Lĩnh vực                 | Nguyễn Quốc Thịnh — Backend Developer (BE)                                                                  | Nguyễn Thị Thanh Trúc — Frontend Developer (FE)                                                                                                      |
| --------------------------------- | ----------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Kiến trúc & Thiết kế**          | Kiến trúc hệ thống tổng thể; thiết kế ERD; Payload CMS, SQLite và Database (`33` Collections, `2` Globals)  | Thiết kế UI/UX; Design System NORI; cấu trúc giao diện React, Next.js Frontend và Tailwind CSS                                                       |
| **Xác thực & Phân quyền**         | Authentication, Authorization và RBAC (tách biệt `users`/`admins`, phân quyền chi nhánh, bảo vệ API)        | Giao diện đăng ký và đăng nhập; quản lý trạng thái giao diện theo phiên và quyền người dùng                                                          |
| **Danh mục & Phương tiện**        | Nghiệp vụ quản lý dòng xe, phương tiện thực tế, bảo dưỡng, đa chi nhánh và Smart Import                     | Xây dựng component tái sử dụng; Header, Footer, Navigation; Hero Carousel, Banner; Catalogue, tìm kiếm, bộ lọc xe; trang chi tiết xe và thư viện ảnh |
| **Đặt thuê & Lịch trình**         | Nghiệp vụ đặt thuê, lịch thuê, khóa ngày (`rental_days`), tính giá thuê và máy trạng thái đơn               | Giao diện đặt thuê, chọn lịch trống, checkout và quản lý đơn thuê của khách hàng                                                                     |
| **Khuyến mãi & Thanh toán**       | Nghiệp vụ khuyến mãi, xác thực voucher, thanh toán, đặt cọc, đối soát và hoàn tiền                          | Giao diện khuyến mãi, nhập mã ưu đãi, hiển thị chi tiết giá, thanh toán và thông báo                                                                 |
| **Quản trị & Nội dung**           | Nghiệp vụ quản trị viên; lưu trữ hình ảnh và dữ liệu CMS; đồng bộ dữ liệu và cache invalidation             | Giao diện Admin Dashboard (`/dashboard/*`), bài viết, tin tức và giao diện cập nhật nội dung                                                         |
| **Mobile, PWA & Tối ưu**          | Bảo mật hệ thống, API cache policy, hiệu năng truy vấn, transaction và khóa đồng thời                       | Responsive Design; Mobile First và PWA; tối ưu hiệu năng giao diện và hình ảnh                                                                       |
| **Kiểm thử, Vận hành & Tài liệu** | Unit Test, API Test và Integration Test; sao lưu và phục hồi; quản lý triển khai; tài liệu kỹ thuật Backend | Kiểm thử UI/UX, Accessibility và Responsive; kiểm tra giao diện sau tích hợp; tài liệu kỹ thuật Frontend                                             |

**Công việc phối hợp giữa hai thành viên:**

- Phân tích và thống nhất nghiệp vụ, API contract và luồng dữ liệu.
- Tích hợp Backend và Frontend cho các luồng khách hàng và quản trị viên.
- Kiểm thử Playwright E2E và kiểm thử hồi quy toàn hệ thống.
- Review code, rà soát Pull Request và nghiệm thu hệ thống.
- Hoàn thiện tài liệu và báo cáo dự án.

> **Lưu ý:** Bảng trên thể hiện phạm vi trách nhiệm được phân công trong nhóm và không thay thế lịch sử đóng góp thực tế trên GitHub.

</details>

### Project Management

- **Tổng quan phân công:** [Issue #7 — Phân công công việc BE / FE](https://github.com/nquocthinh06/nori-vehicle-rental/issues/7)
- **Backend Tasks (`@nquocthinh06`):** [Danh sách Issues Backend](https://github.com/nquocthinh06/nori-vehicle-rental/issues?q=is%3Aissue+assignee%3Anquocthinh06+label%3Abackend) · [Backend Epic #14](https://github.com/nquocthinh06/nori-vehicle-rental/issues/14)
- **Frontend Tasks (`@nguyentruc241006`):** [Danh sách Issues Frontend](https://github.com/nquocthinh06/nori-vehicle-rental/issues?q=is%3Aissue+assignee%3Anguyentruc241006+label%3Afrontend) · [Frontend Epics #8–#13](https://github.com/nquocthinh06/nori-vehicle-rental/issues?q=is%3Aissue+assignee%3Anguyentruc241006+label%3Aepic)
- **Integration Tasks:** [Label `integration`](https://github.com/nquocthinh06/nori-vehicle-rental/issues?q=is%3Aissue+label%3Aintegration)
- **Milestones:** [NORI GitHub Milestones](https://github.com/nquocthinh06/nori-vehicle-rental/milestones)
- **GitHub Projects:** [Repository Projects](https://github.com/nquocthinh06/nori-vehicle-rental/projects) *(cần cấp scope `project` / `read:project` để khởi tạo và đồng bộ board tự động)*

## Kiến trúc hệ thống

```mermaid
flowchart TD
    U["Client (Desktop / Mobile / PWA)"] --> N["Next.js App Router"]
    N --> F["React UI & Tailwind CSS"]
    N --> B["API Routes / Server Actions / Business Rules"]
    B --> P["Payload CMS Core & RBAC"]
    B --> AI["NORI AI / Payment Adapters"]
    P --> D[("SQLite WAL / PostgreSQL")]
    P --> C["Cache Revalidation"]
    C --> N
```

- **Frontend:** Next.js App Router, React 19, Tailwind CSS v4, kết hợp Server Components (SSG/ISR) và Client Components, hỗ trợ Mobile-First và PWA.
- **Backend:** Payload CMS 4 Beta, Route Handlers (`/nori-api/*`), Server Actions, TypeScript, quy tắc định giá/khuyến mãi/thanh toán và RBAC đa chi nhánh.
- **Database:** Dual-Adapter với SQLite WAL (`nori.db` cho dev/standalone) và PostgreSQL (Neon cho production); dùng transaction và `rental_days` unique lock để ngăn đặt trùng xe.
- **Chất lượng:** Node Test Runner, Playwright E2E trên DB cô lập, Axe Core (WCAG 2.2 AA), `oxfmt` và static security lint.

<details>
<summary><strong>Phạm vi mã nguồn BE / FE / Shared</strong></summary>

| Phạm vi              | Đường dẫn tham chiếu                                                                                                                                                                                 |
| -------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Backend (BE)**     | `src/collections/`, `src/globals/`, `src/payload.config.ts`, `src/access/`, `src/migrations/`, `src/migrations-postgres/`, `src/app/(frontend)/nori-api/`, logic máy chủ và dịch vụ trong `src/lib/` |
| **Frontend (FE)**    | `src/app/(frontend)/**/page.tsx`, `src/app/(frontend)/styles.css`, `src/components/`, tài nguyên UI & PWA trong `public/`                                                                            |
| **Shared & Quality** | `src/payload-types.ts`, `src/lib/domain-types.ts`, `tests/`, `scripts/`, `docs/`, cấu hình dự án (`next.config.ts`, `package.json`, `.github/`)                                                      |

Không chỉnh sửa trực tiếp các route quản lý bởi framework tại `src/app/(payload)/` hoặc các script vòng đời tại `.figma/make/`.

</details>

## Cài đặt và khởi chạy

### Yêu cầu môi trường

- **Node.js:** `>= 24.22.1 < 25.0.0` (khuyến nghị Node 24 LTS)
- **Package Manager:** `pnpm` 10 (hỗ trợ `^9 || ^10 || ^11`)
- **Git & Git LFS:** Nên clone với `-c core.autocrlf=false` trên Windows để giữ chuẩn xuống dòng LF theo `oxfmt`

### Các bước cài đặt

```bash
git clone -c core.autocrlf=false https://github.com/nquocthinh06/nori-vehicle-rental.git
cd nori-vehicle-rental
pnpm install
```

Khởi tạo môi trường và dữ liệu cục bộ bằng script tự động hoặc cấu hình thủ công:

```bash
# Cách 1: Tự động sinh .env an toàn, tạo thư mục lưu trữ, nạp dev-data và kiểm tra schema
pnpm setup
pnpm env:check

# Cách 2: Cấu hình thủ công từ .env.example (trên PowerShell dùng Copy-Item .env.example .env)
cp .env.example .env
pnpm db:migrate:safe
pnpm data:import
```

Khởi tạo tài khoản quản trị cục bộ và chạy ứng dụng:

```bash
pnpm seed:admin
pnpm dev

# Hoặc chạy LAN server để kiểm thử trên điện thoại cùng mạng Wi-Fi
pnpm dev:lan
```

| Địa chỉ local                     | Chức năng                       |
| --------------------------------- | ------------------------------- |
| `http://localhost:3000`           | Website khách hàng              |
| `http://localhost:3000/login`     | Đăng nhập khách hàng / quản trị |
| `http://localhost:3000/dashboard` | Trung tâm quản trị vận hành     |
| `http://localhost:3000/admin`     | Payload CMS Admin               |

> **Bảo mật:** Không công khai thông tin đăng nhập quản trị, mật khẩu, API key hoặc tệp `.env` lên repository.

## Kiểm thử và triển khai

```bash
pnpm env:check
pnpm format:check
pnpm lint
pnpm typecheck
pnpm db:check
pnpm test
pnpm test:admin
pnpm test:e2e:isolated
pnpm build
pnpm release:gate
```

> **An toàn dữ liệu:** Luôn chạy kiểm thử E2E qua `pnpm test:e2e:isolated` trên database và thư mục media cô lập. Không chạy kiểm thử phá hủy trực tiếp trên `nori.db` đang sử dụng.
>
> **Ghi chú số liệu:** Các báo cáo kiểm thử trước đó trong [docs/TEST_REPORT.md](docs/TEST_REPORT.md) ghi nhận kết quả của mốc kiểm toán trước (`378/379` Unit/Integration tests với `1` skip, `124/124` Playwright E2E tests và `114` static/SSG routes). Các số liệu này phản ánh lần chạy báo cáo đã lưu, không thay thế việc chạy lại kiểm thử khi thay đổi mã nguồn.

<details>
<summary><strong>Production Build, Sao lưu và Phục hồi dữ liệu</strong></summary>

```bash
# Biên dịch và khởi chạy bản Standalone
pnpm build
pnpm start:standalone

# Kiểm toán PostgreSQL parity (khi cấu hình Neon / PG)
pnpm db:pg:audit

# Sao lưu dữ liệu (tự động chọn PostgreSQL hoặc SQLite tùy cấu hình môi trường)
pnpm backup
pnpm db:backup

# Phục hồi SQLite từ bản sao lưu
node scripts/restore-db.mjs --source <backup-path>
```

Các kịch bản tự triển khai Home Server (Windows/Linux) và Cloudflare Tunnel được lưu tại thư mục `deploy/`. Với môi trường Figma Make, sử dụng quy trình kiểm định triển khai của nền tảng.

</details>

## Quy trình đóng góp

Hai thành viên làm việc chung trên repository theo quy trình **Git Branch → Conventional Commit → Pull Request → Review → Merge vào `main`**. Ưu tiên sử dụng **GitHub Issues** và **Pull Requests** để phân công và theo dõi tiến độ thay vì tạo thêm các tệp Markdown quản lý nhiệm vụ riêng lẻ.

### Quy ước Branch

| Nhánh                     | Mục đích                                                     | Phụ trách gợi ý         |
| ------------------------- | ------------------------------------------------------------ | ----------------------- |
| `main`                    | Nhánh chính ổn định, chỉ hợp nhất qua Pull Request đã review | Cả nhóm                 |
| `feat/be/<task>`          | Phát triển tính năng Backend, CMS, Database, API             | Nguyễn Quốc Thịnh       |
| `feat/fe/<task>`          | Phát triển giao diện, Component, Responsive, PWA             | Nguyễn Thị Thanh Trúc   |
| `fix/be/<task>`           | Sửa lỗi nghiệp vụ, API, bảo mật, dữ liệu Backend             | Nguyễn Quốc Thịnh       |
| `fix/fe/<task>`           | Sửa lỗi giao diện, layout, tương thích thiết bị              | Nguyễn Thị Thanh Trúc   |
| `feat/integration/<task>` | Tích hợp luồng nghiệp vụ FE ↔ BE và E2E                      | Hai thành viên phối hợp |
| `docs/<task>`             | Cập nhật tài liệu dự án và README                            | Hai thành viên          |

### Quy ước Commit

| Tiền tố & mẫu commit                            | Phạm vi áp dụng                         |
| ----------------------------------------------- | --------------------------------------- |
| `feat(be): implement backend feature`           | Tính năng Backend, CMS, API, Database   |
| `feat(fe): implement frontend feature`          | Tính năng giao diện, Component, PWA     |
| `fix(be): resolve business logic issue`         | Sửa lỗi nghiệp vụ hoặc API              |
| `fix(fe): resolve interface issue`              | Sửa lỗi giao diện hoặc Responsive       |
| `test(be): verify backend business rules`       | Kiểm thử đơn vị, API, RBAC, dữ liệu     |
| `test(fe): verify frontend behavior`            | Kiểm thử UI, Accessibility, trình duyệt |
| `test(integration): verify end-to-end workflow` | Kiểm thử tích hợp và Playwright E2E     |
| `docs(readme): update project documentation`    | Cập nhật tài liệu dự án                 |

```bash
git switch main
git pull --ff-only origin main
git switch -c feat/be/your-task

# Thực hiện thay đổi, kiểm tra và chạy test liên quan
git status
git diff --cached
git commit -m "feat(be): implement backend feature"
git push -u origin feat/be/your-task
```

- Với Frontend, sử dụng nhánh `feat/fe/<task>` hoặc `fix/fe/<task>` và scope `fe`.
- Mỗi thành viên sử dụng đúng danh tính GitHub cá nhân của mình; không tạo commit giả, không gán sai tác giả và không sửa lịch sử commit (`git reset --hard`, `git push --force`).
- **Đồng bộ dữ liệu an toàn:** GitHub chỉ dùng để đồng bộ mã nguồn, schema, tài liệu và snapshot mẫu đã kiểm tra (`dev-data/` hoặc `data/snapshots/` qua `pnpm dev:sync:*` / `pnpm data:*`). Tuyệt đối không commit `.env`, token, secret, `nori.db` runtime, tệp journal hoặc dữ liệu khách hàng thật.

## Tài liệu kỹ thuật

`README.md` là tài liệu tổng quan hợp nhất duy nhất tại thư mục gốc cho trang chính GitHub. Các tài liệu kỹ thuật chuyên sâu được lưu trong `docs/` và các tệp hướng dẫn nền tảng:

| Tài liệu                                                                                                             | Nội dung chính                                                    |
| -------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------- |
| [docs/](docs/)                                                                                                       | Toàn bộ tài liệu kỹ thuật chuyên sâu của dự án                    |
| [docs/SPEC.md](docs/SPEC.md)                                                                                         | Đặc tả yêu cầu nghiệp vụ và kỹ thuật                              |
| [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) · [docs/SYSTEM_ARCHITECTURE.md](docs/SYSTEM_ARCHITECTURE.md)            | Kiến trúc hệ thống, sơ đồ thực thể và luồng xử lý                 |
| [docs/DATABASE_ARCHITECTURE.md](docs/DATABASE_ARCHITECTURE.md) · [docs/DATABASE.md](docs/DATABASE.md)                | Kiến trúc cơ sở dữ liệu Dual-Adapter, ERD và danh mục bảng        |
| [docs/API.md](docs/API.md)                                                                                           | Đặc tả API endpoints (Public, Customer, Admin, AI, Smart Import)  |
| [docs/TEST_REPORT.md](docs/TEST_REPORT.md) · [docs/TEST_CASES.md](docs/TEST_CASES.md)                                | Kịch bản và báo cáo kết quả kiểm thử hệ thống                     |
| [docs/PWA.md](docs/PWA.md) · [docs/TEAM-WORKFLOW.md](docs/TEAM-WORKFLOW.md) · [docs/CHANGELOG.md](docs/CHANGELOG.md) | Cấu hình PWA, quy trình đồng bộ dữ liệu nhóm và lịch sử phiên bản |
| [DESIGN.md](DESIGN.md)                                                                                               | Quy chuẩn Design System NORI                                      |
| [AGENTS.md](AGENTS.md) · [CLAUDE.md](CLAUDE.md) · [SKILL.md](SKILL.md)                                               | Quy tắc và hướng dẫn dành cho công cụ phát triển và AI Agent      |

## Giới hạn hiện tại

- **Dữ liệu xe minh họa:** Kho xe hiện tại sử dụng dữ liệu `DEMO` (`isDemo: true`) phục vụ phát triển và kiểm thử; cần tạo chi nhánh, kho thực tế và nhập dữ liệu xe thật trước khi vận hành thương mại.
- **Thanh toán trực tuyến:** Hệ thống hỗ trợ luồng xác nhận thủ công và môi trường `MOCK` (tích hợp sẵn adapter SePay/VietQR); cần cấu hình merchant credentials thật, domain HTTPS và bật phê duyệt production trước khi thu tiền thật.
- **Thông báo SMS / Email:** Thông báo trạng thái đơn thuê hiện hiển thị trực tiếp trong ứng dụng (`/account`, `/my-bookings`), chưa kết nối nhà cung cấp SMS OTP hoặc Email thực tế.
- **NORI AI Assistant:** Hoạt động mặc định ở chính sách Free Tier (`NORI_AI_FREE_TIER_ONLY=true`) và tự động chuyển sang Rule-based Fallback Engine khi thiếu `GEMINI_API_KEY` hoặc hết quota.
- **Nhân bản PostgreSQL (Logical Replication):** Cấu hình đồng bộ Neon → Local PostgreSQL cần bật `wal_level = logical` và `PUBLICATION` trên môi trường Neon trước khi sử dụng chế độ live subscription.
- **Môi trường kiểm định:** Quy trình `figma make verify-deploy` phụ thuộc nền tảng Figma Make; trên môi trường phát triển cục bộ sử dụng `pnpm build` và `pnpm test:e2e:isolated`.

---

<div align="center">

**NORI Vehicle Rental** · Phát triển bởi Nguyễn Quốc Thịnh (BE) & Nguyễn Thị Thanh Trúc (FE)

</div>
