# NHẬT KÝ THAY ĐỔI VÀ NÂNG CẤP HỆ THỐNG NORI (CHANGELOG)

## [Phiên bản 2.8.1] — 2026-11-29: Cơ chế Điều phối Floating UI Chống Chồng Lấn & Hoàn thiện Chuyển động Hero Carousel

- **`src/components/floating-ui-provider.tsx` (Mới)**:
  - Xây dựng `FloatingUiProvider` và hook `useFloatingSlot` đo vị trí/kích thước thực tế từ cạnh đáy viewport qua `ResizeObserver` + `window.resize` + `visualViewport`, chuẩn hóa phân tầng `FLOATING_Z_INDEX` (`bottomBar: 30`, `floatingControl: 40`, `backdrop: 45`, `overlay: 50`).
- **`src/components/pwa-manager.tsx`, `src/components/ai/ai-assistant-launcher.tsx`, `src/components/mobile-bottom-nav.tsx`, `src/components/vehicle-detail.tsx`, `src/components/catalogue.tsx`, `src/app/(frontend)/layout.tsx`**:
  - Giữ nút Trợ lý AI ở góc dưới phải và tự động đặt phía trên `MobileBottomNav` / `StickyBookingBar` (`+12px`).
  - Tự động đặt PWA Install Prompt / iOS Guide phía trên nút Trợ lý AI với khoảng cách tối thiểu `16px` dựa trên kích thước đo thực tế, tạm ẩn khi mở khung chat AI, khi ở `/checkout` hoặc khi đã cài đặt (`display-mode: standalone`, `navigator.standalone`, `getInstalledRelatedApps`, `appinstalled`), ghi nhớ trạng thái đóng qua `localStorage` và bổ sung nút đóng cho banner cập nhật SW.
  - Nâng backdrop bộ lọc di động lên `z-[45]` và đồng bộ `visualViewport.offsetTop` + `height` trong `src/components/ai/ai-chat-panel.tsx` khi mở bàn phím ảo.
- **`src/components/home/hero.tsx`, `src/app/(frontend)/styles.css`**:
  - Nâng cấp crossfade Hero Carousel lên `1000ms cubic-bezier(0.22, 1, 0.36, 1)` mượt mà ngay cả ở lần tải đầu của các slide lazy-mount, kết hợp hiệu ứng zoom nhẹ liên tục `noriHeroKenBurns` (`scale(1) -> scale(1.055)` trong `7.5s`, tạm dừng theo Pause và tắt theo `prefers-reduced-motion`).
- **`DESIGN.md`, `tests/e2e/mobile-pwa.spec.ts`, `tests/e2e/upgrade-workflows.spec.ts`**:
  - Bổ sung quy chuẩn Floating UI Layering vào `DESIGN.md` và Playwright E2E regression test kiểm chứng 7 viewport (`320px–1920px`), `StickyBookingBar`, đóng/mở AI chat, trạng thái đã đóng/đã cài đặt và hiệu ứng Hero Ken Burns.

## [Phiên bản 2.8.0] — 2026-11-29: Tinh chỉnh Minimalist UI cho Hero Carousel Trang chủ

- **`src/components/home/hero.tsx`**:
  - Loại bỏ khung nền bo tròn (`rounded-pill`, `bg-night/85`, `backdrop-blur-md`), bộ đếm số thứ tự (`01 / 05`), nút mũi tên trái/phải và thanh tiến trình chạy ngang ở đáy Hero Carousel.
  - Thay thế bằng **Carousel Dot Indicators** (`size-2` = `8px` trắng nổi bật `bg-inverse` cho slide đang hiển thị; `size-1.5` = `6px` trong suốt nhẹ `bg-inverse/45` cho các slide còn lại) căn chính giữa phía dưới Hero Banner qua bố cục `grid-cols-[1fr_auto_1fr]`, vẫn bảo đảm vùng chạm WCAG 2.2 AA (`min-h-7 min-w-7` = `28×28px`).
  - Giữ nút **Pause/Play** dưới dạng biểu tượng nhỏ, không khung nền gây rối; tự động ẩn toàn bộ điều khiển khi CMS chỉ cấu hình `0` hoặc `1` slide hoạt động.
  - Bổ sung `touch-pan-y` giúp cuộn dọc mượt mà và giữ nguyên cơ chế tự động chuyển ảnh, crossfade `700ms`, quay vòng về slide đầu, vuốt cảm ứng di động và `prefers-reduced-motion`.
- **`src/app/(frontend)/styles.css`**:
  - Loại bỏ `@keyframes noriHeroProgress` không còn sử dụng.
- **`DESIGN.md`**:
  - Cập nhật mục `3.5 Motion & Hero Carousel Controls` mô tả chuẩn thiết kế Minimalist Hero Carousel.
- **`tests/e2e/upgrade-workflows.spec.ts`, `tests/e2e/nori.spec.ts`, `tests/e2e/performance-media-smoke.spec.ts`**:
  - Cập nhật và bổ sung kiểm thử E2E xác minh giao diện tối giản (không khung nền, không bộ đếm, không mũi tên, không thanh tiến trình), căn giữa dấu chấm, thao tác bấm chấm, vuốt di động, autoplay quay vòng, Pause/Play, `prefers-reduced-motion` và các trường hợp `0`, `1`, nhiều slide từ CMS.

## [Phiên bản 2.1.0] — 2026-11-18: Kiểm định & Hoàn thiện Responsive, PWA, Hiệu năng & Đồng bộ Dữ liệu

### 1. Đồng bộ Dữ liệu & Dynamic Routing

- **`src/app/(frontend)/vehicles/[slug]/page.tsx`**:
  - Bổ sung `export const dynamicParams = true` cho phép Next.js render động theo yêu cầu (On-Demand SSR) các dòng xe mới tạo trong Payload Admin ngoài danh sách 20 slug tĩnh được sinh tại build-time.
  - Thay thế Suspense skeleton tối giản bằng `VehicleDetailSkeleton` hai cột hoàn chỉnh với chiều cao chuẩn `min-h-[1200px]`, triệt tiêu layout shift trong quá trình streaming hydration.
- **`src/hooks/revalidate-nori.ts`**:
  - Nâng cấp `revalidateCatalogue` và `revalidateDeletedCatalogue` với hàm phụ trợ `extractModelSlug` để tự động bóc tách slug dòng xe từ bản ghi xe cụ thể, xóa sạch cache tag `nori-model-${slug}` và `nori-catalogue-v3`.
- **`src/app/(frontend)/nori-api/fleet/route.ts`**:
  - Bổ sung hỗ trợ tra cứu xe đồng thời bằng UUID hoặc `modelSlug`, giúp các thành phần frontend và test script truy vấn danh sách xe vật lý linh hoạt.

### 2. Tối ưu Hiệu năng & Core Web Vitals (CLS Fix)

- **`src/components/vehicle-detail.tsx`**:
  - Khởi tạo giá niêm yết `displayPrice = price ?? fallbackPrice` và cờ xe demo `isDemoActive = selectedVehicle ? selectedVehicle.isDemo : model.hasDemoFleet` ngay tại thời điểm SSR, ngăn ngừa việc giật nhãn/giá khi Client Component hydrate.
  - Bổ sung container có chiều cao cố định `min-h-[20px]` cho dòng thông báo tiền cọc bất đồng bộ.
  - Chuẩn hóa skeleton của dropdown chọn xe (`fleetLoading`) thành `66px` (`h-4 w-28` label + `h-control` input) khớp 100% với kích thước của thẻ `<Select>`.
  - **Kết quả đo đạc**: Đưa chỉ số CLS tại trang chi tiết Toyota Fortuner từ **`0.1327` (và đỉnh `0.1824`) xuống `0.0038`** (đạt xuất sắc ngưỡng CLS ≤ 0.1000). LCP đạt `516ms`, INP đạt `40ms`.

### 3. Nghiệp vụ, Kiểm soát Giao dịch Đồng thời & Bảo mật

- **`src/app/(frontend)/nori-api/dashboard/payments/route.ts`**:
  - Bổ sung cơ chế Idempotency Guard: Tự động kiểm tra các bản ghi thanh toán gần nhất cho cùng `bookingId`. Nếu phát hiện request trùng lặp loại thanh toán và số tiền trong vòng 30 giây, từ chối với mã lỗi `HTTP 409 DUPLICATE_PAYMENT`.
- **`src/lib/api-utils.ts`**:
  - Cải tiến hàm kiểm tra lỗi `apiError` với cơ chế duck-typing (`status in error && typeof error.status === 'number'`), ngăn chặn hiện tượng đóng gói module khác nhau của Turbopack/Next.js làm rơi mất mã trạng thái `409` và biến thành `503`.
- **`src/components/checkout-panel.tsx` & `src/components/auth-provider.tsx`**:
  - Gắn định danh người dùng vào khóa lưu trữ bản nháp giỏ hàng: `nori_checkout_draft:${user?.id ?? 'anon'}:${id}:${startDate}:${endDate}`.
  - Tích hợp hook xóa sạch mọi key `nori_checkout_draft` trong `sessionStorage` khi người dùng đăng xuất.
- **`public/sw.js`**:
  - Bổ sung `/reset-password` vào danh sách tiền tố nhạy cảm (`SENSITIVE_PREFIXES`).
  - Thiết lập bộ lọc chặn cache mọi response chứa header `Set-Cookie` hoặc chỉ thị `no-store` / `private`.
  - Bổ sung listener lắng nghe sự kiện `CLEAR_CACHES` để xóa trắng runtime cache của Service Worker khi người dùng đăng xuất.

### 4. Sao lưu & Quản trị Cơ sở Dữ liệu SQLite

- **`scripts/backup-db.mjs`**:
  - Triển khai lệnh sao lưu trực tuyến an toàn không gián đoạn `VACUUM INTO '<destination>'`.
  - Tích hợp kiểm tra tính toàn vẹn `PRAGMA integrity_check` trên tệp sao lưu.
- **`scripts/restore-db.mjs`**:
  - Triển khai script phục hồi cơ sở dữ liệu có sao lưu an toàn bản hiện tại và kiểm tra khóa ngoại sau khôi phục.
- **`package.json`**:
  - Bổ sung script `"db:backup"` và `"db:restore"`.

### 5. Bộ Kiểm thử Đa nền tảng & Tự động hóa

- **`tests/e2e/data-sync.spec.ts`**:
  - Bổ sung 8 kịch bản E2E kiểm tra đồng bộ dữ liệu động, revalidation hooks, xác thực giá Backend, race condition đặt xe trùng lịch (409), chống trùng lặp thanh toán (409), Service Worker allowlist và cách ly giỏ hàng nháp.
- **`tests/e2e/mobile-webkit.spec.ts`**:
  - Bổ sung 5 kịch bản E2E chạy trên engine WebKit thực tế (mô phỏng Safari trên iPhone 14) kiểm tra toàn bộ luồng tìm xe, lọc chip danh mục, đặt thuê xe, tư vấn mua xe và quản lý tài khoản.
- **Tổng kết kiểm thử**: Đạt **268 / 268 test PASS (100%)** bao gồm 205 unit tests và 63 Playwright E2E tests.
