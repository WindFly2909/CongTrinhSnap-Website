import type { IconName } from "../components/Icon.astro";

export interface ShowcaseItem {
  id: string;
  tabLabel: string;
  eyebrow: string;
  title: string;
  description: string;
  bullets: string[];
  image: string;
  imageAlt: string;
  guideHref: string;
  guideLabel: string;
  icon: IconName;
}

export interface FeatureModule {
  id: string;
  category: "field" | "docs" | "ops" | "team";
  icon: IconName;
  tone: string;
  title: string;
  summary: string;
  points: string[];
  tags: string[];
  guideHref: string;
}

export interface ComparisonRow {
  feature: string;
  free: string;
  pro: string;
  team: string;
}

export const SHOWCASE_VI: ShowcaseItem[] = [
  {
    id: "field",
    tabLabel: "Hiện trường & Ảnh",
    eyebrow: "Nhật ký ảnh & chú thích vector",
    title: "Chụp liên hoàn, đóng dấu GPS & vẽ chú thích giữ nguyên ảnh gốc",
    description:
      "Mọi ảnh và video thi công đều được lưu theo từng công trình và nhóm thi công, đóng dấu ngày giờ/GPS tự động, tải ảnh thu nhỏ tức thì (HD theo nhu cầu) và hỗ trợ chú thích vector đa tác giả không làm hỏng ảnh gốc.",
    bullets: [
      "Chế độ Lưu và chụp tiếp tốc độ cao, chọn chất lượng ảnh Tiêu chuẩn / Cao",
      "Chú thích không phá hủy: mũi tên, đo kích thước, ghim số kèm hộp ghi chú bật/tắt 1 chạm",
      "Đồng bộ ảnh thu nhỏ tức thì & chỉ đồng bộ video nặng qua Wi-Fi",
      "Copy ảnh/video liên nhóm giữ nguyên chú thích, chạy mượt khi mất mạng (SQLite)",
    ],
    image: "/images/showcase/app-detail.png",
    imageAlt: "Màn hình chi tiết công trình CongTrinhSnap với 6 phân hệ gồm Ảnh, Bản vẽ, Ghi chú, Vật tư, Tài chính và Nhân công",
    guideHref: "/guides/chup-anh-dong-dau-chu-thich",
    guideLabel: "Xem hướng dẫn chụp & chú thích",
    icon: "camera",
  },
  {
    id: "drawings",
    tabLabel: "Bản vẽ PDF/DXF & AI",
    eyebrow: "Trình xem CAD & PDF chuyên sâu",
    title: "Mở PDF, ảnh và bản vẽ CAD DXF — phân nhóm, ghim lỗi & Hỏi AI",
    description:
      "Xem trực tiếp bản vẽ kỹ thuật PDF, ảnh độ phân giải cao và file CAD DXF với bảng layer, đếm block tự động, đo kích thước, cách ly theo nhóm thi công và ghim ảnh hiện trường gắn vào đúng vị trí lỗi.",
    bullets: [
      "Bật/tắt Layer CAD, đổi nền tối/sáng, tìm chữ & đếm block nhanh",
      "Ghim ảnh thi công, khoanh đám mây, mũi tên & duyệt mục ẩn cho Giám sát/Nhóm trưởng",
      "Sao chép bản vẽ sang nhóm khác kèm toàn bộ nét vẽ và ảnh đã ghim",
      "Hỏi AI trực tiếp vùng bản vẽ đang phóng to & xuất PDF vector",
    ],
    image: "/images/showcase/app-dxf.png",
    imageAlt: "Trình xem bản vẽ CAD DXF với ghim kiểm tra và mũi tên chú thích",
    guideHref: "/guides/ban-ve-cong-trinh",
    guideLabel: "Xem hướng dẫn bản vẽ kỹ thuật",
    icon: "compass",
  },
  {
    id: "reports",
    tabLabel: "Báo cáo PDF",
    eyebrow: "Trung tâm báo cáo tự động",
    title: "6 loại báo cáo PDF chuẩn hồ sơ — xem trước trực tiếp & in ngay",
    description:
      "Tổng hợp ảnh (tự động kéo ảnh HD & chú thích vector), nhật ký, bản vẽ, chất lượng QC và vật tư thành tệp PDF chuyên nghiệp với 2 mẫu Doanh nghiệp & Hồ sơ kỹ thuật.",
    bullets: [
      "6 loại: Tổng quan, Hình ảnh, Nhật ký, Tổng hợp hồ sơ, Chất lượng QC, Vật tư",
      "Tự động bao gồm chú thích ảnh vector & ảnh tải theo nhu cầu",
      "Gắn logo công ty, hình ảnh chữ ký, con dấu & 3–4 cột ký xác nhận",
      "Xem trước bố cục trực tiếp, phóng to mượt & in thẳng qua máy in",
    ],
    image: "/images/showcase/app-pdf-preview.png",
    imageAlt: "Màn hình xem trước báo cáo PDF trên CongTrinhSnap",
    guideHref: "/guides/bao-cao-pdf-va-sao-luu",
    guideLabel: "Xem hướng dẫn xuất báo cáo PDF",
    icon: "file-text",
  },
  {
    id: "inventory",
    tabLabel: "Vật tư & Kho",
    eyebrow: "Kiểm soát kho công trình",
    title: "233 mã vật tư mẫu, quét QR, kiểm kê & cảnh báo tồn kho thời gian thực",
    description:
      "Theo dõi từng mã vật tư từ đề xuất mua, nhập kho, cấp đội, điều chuyển đến kiểm kê danh mục lớn — quy đổi đơn vị chính xác tuyệt đối và xuất báo cáo Excel/PDF.",
    bullets: [
      "Sẵn 233 mã vật tư xây dựng chuẩn + phân trang mượt cho danh mục hàng nghìn mã",
      "Đầy đủ luồng: Nhập kho, Cấp đội, Giao thẳng, Đề xuất mua, Điều chuyển & Kiểm kê",
      "Quét mã QR / Mã vạch vật tư, tìm nhanh không dấu & cảnh báo sắp hết/âm kho",
      "Phân quyền Thủ kho / Kế toán độc lập, khóa vai trò Chỉ xem",
    ],
    image: "/images/showcase/app-inventory.png",
    imageAlt: "Màn hình quản lý kho vật tư CongTrinhSnap với tồn kho và phiếu nhập xuất",
    guideHref: "/guides/quan-ly-vat-tu-kho",
    guideLabel: "Xem hướng dẫn vật tư & kho",
    icon: "boxes",
  },
  {
    id: "finance",
    tabLabel: "Tài chính & Nhân công",
    eyebrow: "Chi phí, Lợi nhuận & Chấm công",
    title: "Kiểm soát lãi/lỗ, hóa đơn mã hóa, chấm công ca Sáng/Chiều & Google Sheets",
    description:
      "Liên kết chi phí vật tư với nhân công, lịch sử ứng tiền, phát sinh ngoài dự toán và đồng bộ ảnh hóa đơn mã hóa đa thiết bị — giúp chủ thầu thấy ngay công trình đang lãi hay lỗ.",
    bullets: [
      "Tính tự động lợi nhuận ròng, công trình phụ, phát sinh & đồng bộ ảnh hóa đơn mã hóa",
      "Nhân công: chấm công ca Sáng/Chiều (0,5/0,5), khóa PIN 4–6 số & nhật ký chỉnh sửa",
      "Đồng bộ Google Sheets nhiều tab có cảnh báo bảo mật & nút tạo bản sạch để chia sẻ",
      "Sao lưu .zip ngoại tuyến bao gồm trọn bộ Nhân công, Tài chính & chứng từ",
    ],
    image: "/images/showcase/app-finance.png",
    imageAlt: "Màn hình tổng quan tài chính và lợi nhuận công trình trên CongTrinhSnap",
    guideHref: "/guides/quan-ly-tai-chinh",
    guideLabel: "Xem hướng dẫn tài chính & nhân công",
    icon: "wallet",
  },
  {
    id: "storage",
    tabLabel: "Lưu trữ & Đồng bộ",
    eyebrow: "Tối ưu dung lượng & 4 tầng lưu trữ",
    title: "Tiết kiệm 4G/5G với ảnh thu nhỏ, Wi-Fi cho video & lưu trữ công trình 4 tầng",
    description:
      "Kiểm soát chi tiết cách đồng bộ mạng di động, theo dõi Trung tâm hàng chờ đồng bộ, lưu trữ công trình hoàn thành để giải phóng bộ nhớ và mở rộng dung lượng Cloud tốc độ cao khi cần.",
    bullets: [
      "Ảnh thu nhỏ tải tức thì (On-demand HD), tùy chọn chỉ đồng bộ video qua Wi-Fi",
      "Lưu trữ 4 tầng: Đang làm → Lưu trữ chỉ đọc → Giữ sổ sách → Thùng rác 7 ngày",
      "Cloud tốc độ cao kèm gói Pro (10–20 GB), Team-Pro (50–500 GB) & Add-on (+50/+200/+500 GB)",
      "Trung tâm hàng chờ đồng bộ & bảng phân tích dung lượng theo từng công trình",
    ],
    image: "/images/showcase/app-storage.png",
    imageAlt: "Màn hình Cài đặt Dữ liệu và Đồng bộ với tùy chọn Wi-Fi cho video, chất lượng ảnh và ảnh thu nhỏ",
    guideHref: "/guides/bat-dau-nhanh",
    guideLabel: "Xem hướng dẫn lưu trữ & đồng bộ",
    icon: "cloud",
  },
  {
    id: "security",
    tabLabel: "Phân quyền & Bảo mật",
    eyebrow: "Khôi phục mất Gmail & Mã hóa CTS2",
    title: "Phân quyền thống nhất, mã hóa CTS2, cứu hộ mất Gmail & bàn giao chủ",
    description:
      "Cấu hình vai trò linh hoạt cho từng thành viên trên một hoặc nhiều công trình cùng lúc, mã hóa tệp trên thiết bị với CTS2 (AES-256-GCM), phòng rủi ro mất Gmail bằng mật khẩu dự phòng + mã khôi phục 24 ký tự và bàn giao công trình an toàn.",
    bullets: [
      "Màn hình phân quyền thống nhất & gán quyền hàng loạt nhiều công trình",
      "Mật khẩu đăng nhập dự phòng, Mã khôi phục 24 ký tự & Đổi email không mất dữ liệu",
      "Bàn giao quyền Chủ công trình (Owner Handover) kèm toàn bộ tệp đám mây",
      "Két ghi chú Zero-Knowledge Argon2id, PIN xóa & hỗ trợ 16 ngôn ngữ",
    ],
    image: "/images/showcase/app-security.png",
    imageAlt: "Màn hình Bảo mật với PIN xóa, Mật khẩu dự phòng, Mã khôi phục 24 ký tự và Đổi email đăng nhập",
    guideHref: "/guides/ghi-chu-va-bao-mat",
    guideLabel: "Xem hướng dẫn bảo mật & khôi phục",
    icon: "shield",
  },
];

export const SHOWCASE_EN: ShowcaseItem[] = [
  {
    id: "field",
    tabLabel: "Field Photos",
    eyebrow: "Photo diary & vector markups",
    title: "Rapid capture, GPS timestamps & non-destructive vector annotations",
    description:
      "Every site photo and video stays organized by project and WorkGroup with automatic date/GPS watermarks, instant lightweight thumbnails (on-demand HD), and multi-author vector markups that never overwrite the original photo.",
    bullets: [
      "Continuous 'Save & capture next' mode with Standard / High upload quality",
      "Non-destructive markups: arrows, measurements, numbered callouts with 1-tap inline notes",
      "Instant thumbnail sync plus Wi-Fi-only upload option for large videos",
      "Cross-group photo/video copy preserving captions & markups; offline-first SQLite",
    ],
    image: "/images/showcase-en/app-detail.png",
    imageAlt: "CongTrinhSnap project detail screen showing all six modules including Workers",
    guideHref: "/en/guides/photos-stamping-annotations",
    guideLabel: "Read photo & annotations guide",
    icon: "camera",
  },
  {
    id: "drawings",
    tabLabel: "PDF/DXF & AI",
    eyebrow: "CAD & PDF drawing viewer",
    title: "Open PDFs & DXF CAD drawings — WorkGroup isolation, pins & Ask AI",
    description:
      "Inspect high-res PDF blueprints and native DXF CAD files with layer toggles, automatic block counts, distance measurements, WorkGroup isolation, photo pins, and instant AI questions on the zoomed region.",
    bullets: [
      "CAD layer filters, light/dark canvas, text search & automatic block counts",
      "Pin site photos, draw markups & let Supervisors/Leaders review hidden drawings",
      "Copy drawings across groups complete with markups and cloned pinned photos",
      "Ask AI directly about the exact zoomed drawing viewport & export vector PDFs",
    ],
    image: "/images/showcase-en/app-dxf.png",
    imageAlt: "DXF CAD viewer showing color layers, inspection pin, and arrow markup",
    guideHref: "/en/guides/construction-drawings",
    guideLabel: "Read drawings & CAD guide",
    icon: "compass",
  },
  {
    id: "reports",
    tabLabel: "PDF Reports",
    eyebrow: "Automated Report Center",
    title: "6 professional PDF report types — live preview, branding & direct print",
    description:
      "Compile photos (automatically including on-demand HD & vector annotations), site logs, drawing lists, QC inspections, and warehouse summaries into print-ready PDFs with Corporate or Technical Dossier templates.",
    bullets: [
      "6 types: Overview, Photo, Site Diary, Full Dossier, Quality QC, Materials",
      "Automatically renders non-destructive photo annotations & on-demand HD originals",
      "Custom company logo, signature image, stamp & multi-party sign-off",
      "Interactive pinch-zoom preview, share, save, or print directly",
    ],
    image: "/images/showcase-en/app-pdf-preview.png",
    imageAlt: "Multi-page generated PDF report preview inside CongTrinhSnap",
    guideHref: "/en/guides/pdf-reports-and-backup",
    guideLabel: "Read PDF reports guide",
    icon: "file-text",
  },
  {
    id: "inventory",
    tabLabel: "Materials",
    eyebrow: "Jobsite warehouse control",
    title: "233 catalog templates, QR scan, stocktakes & real-time low-stock alerts",
    description:
      "Track every construction material from purchase requests and warehouse receipts to crew issues, inter-project transfers, and full large-catalog stocktakes with exact unit conversions.",
    bullets: [
      "233 ready-made construction material templates + paginated support for 2,000+ SKUs",
      "Full workflow: Stock-in, Crew Issue, Direct Delivery, Requests, Transfers & Stocktake",
      "Built-in QR / Barcode scanner, accent-insensitive search & low-stock alerts",
      "Dedicated Keeper & Accountant permissions with strict View-Only lockdown",
    ],
    image: "/images/showcase-en/app-inventory.png",
    imageAlt: "CongTrinhSnap materials warehouse showing stock items and voucher actions",
    guideHref: "/en/guides/materials-inventory",
    guideLabel: "Read materials & warehouse guide",
    icon: "boxes",
  },
  {
    id: "finance",
    tabLabel: "Finance & Labor",
    eyebrow: "Cost, Profit & Shift Attendance",
    title: "Monitor profit margins, encrypted receipts, AM/PM attendance & Sheets",
    description:
      "Unify warehouse costs, labor payroll, cash advances, extra variations, and cross-device encrypted receipt photos so you always see real project profitability.",
    bullets: [
      "Live net profit, auxiliary works, variations & encrypted receipt photo sync",
      "Labor: Morning/Afternoon half-day shifts (0.5/0.5), 4–6 digit Labor PIN & edit history",
      "Multi-tab Google Sheets sync with privacy warnings & 1-tap clean copy for sharing",
      "Offline .zip export now includes Labor tables, Finance data & local attachments",
    ],
    image: "/images/showcase-en/app-finance.png",
    imageAlt: "CongTrinhSnap project finance overview showing net profit and cost breakdown",
    guideHref: "/en/guides/project-finance",
    guideLabel: "Read finance & labor guide",
    icon: "wallet",
  },
  {
    id: "storage",
    tabLabel: "Storage & Sync",
    eyebrow: "Smart data saving & 4-tier archive",
    title: "Save mobile data with thumbnails-first sync, Wi-Fi video & 4-tier archive",
    description:
      "Fine-tune mobile bandwidth with thumbnails-first sync and video-only Wi-Fi rules, monitor the Sync Queue Center, archive completed jobs cleanly, and scale with high-speed Cloud storage.",
    bullets: [
      "Thumbnails-first on-demand HD loading & Wi-Fi-only rule for heavy videos",
      "4-tier archive: Active → Read-only Archive → Ledger-only Archive → 7-day Trash",
      "High-speed Cloud included in Pro (10–20 GB), Team-Pro (50–500 GB) & Add-ons (+50/+200/+500 GB)",
      "Sync Queue Center & per-project storage breakdown for clear visibility",
    ],
    image: "/images/showcase-en/app-storage.png",
    imageAlt: "Data & Drive Settings showing Wi-Fi video upload, photo quality, and thumbnails-first sync",
    guideHref: "/en/guides/getting-started",
    guideLabel: "Read storage & sync guide",
    icon: "cloud",
  },
  {
    id: "security",
    tabLabel: "Roles & Security",
    eyebrow: "Gmail-loss recovery & CTS2 encryption",
    title: "Unified member roles, CTS2 encryption, Gmail recovery & owner handover",
    description:
      "Configure granular permissions per member across single or multiple projects at once, protect files with CTS2 context-bound AES-256-GCM encryption, and safeguard accounts against Gmail loss.",
    bullets: [
      "Unified Member Role Config screen & bulk multi-project role assignment",
      "Backup sign-in password, 24-character recovery code & login email change",
      "Project Owner Handover transferring ownership and cloud storage seamlessly",
      "Zero-knowledge Argon2id Private Vault, Delete PIN & 16 full UI languages",
    ],
    image: "/images/showcase-en/app-security.png",
    imageAlt: "Security Settings showing Delete PIN, Backup sign-in password, 24-char recovery code, and Change login email",
    guideHref: "/en/guides/notes-and-private-vault",
    guideLabel: "Read security & recovery guide",
    icon: "shield",
  },
];

export const MODULES_VI: FeatureModule[] = [
  {
    id: "projects",
    category: "field",
    icon: "building",
    tone: "",
    title: "Quản lý công trình & Lưu trữ 4 tầng",
    summary: "Tổ chức từng dự án với bộ nhóm mẫu mặc định khi tạo, lưu trữ 4 tầng tiết kiệm bộ nhớ, Trung tâm hàng chờ đồng bộ và sao lưu .zip đầy đủ cả Nhân công/Tài chính.",
    points: [
      "Tạo nhanh kèm bộ Nhóm thi công mặc định, tìm kiếm & sắp xếp đa tiêu chí",
      "Lưu trữ 4 tầng: Đang làm → Lưu trữ chỉ đọc → Lưu trữ giữ sổ sách → Thùng rác 7 ngày",
      "Xuất / Nhập gói .zip ngoại tuyến gồm ảnh, bản vẽ, ghi chú, Nhân công & Tài chính",
    ],
    tags: ["Offline-first", "Lưu trữ 4 tầng", "ZIP trọn bộ"],
    guideHref: "/guides/bat-dau-nhanh",
  },
  {
    id: "photos",
    category: "field",
    icon: "camera",
    tone: "tone-amber",
    title: "Chụp ảnh, Đóng dấu GPS & Chú thích Vector",
    summary: "Chụp liên tiếp, đóng dấu thời gian/GPS/logo, đồng bộ ảnh thu nhỏ tức thì (tải HD theo nhu cầu) và vẽ chú thích đa tác giả không làm hỏng ảnh gốc.",
    points: [
      "Chọn chất lượng ảnh Tiêu chuẩn / Cao & chỉ đồng bộ video qua Wi-Fi",
      "Chú thích vector đa tác giả: mũi tên, đo, ghim số kèm hộp ghi chú bật/tắt 1 chạm",
      "Copy ảnh/video liên nhóm giữ nguyên chú thích, tự hiển thị trên PDF",
    ],
    tags: ["Đóng dấu GPS", "Chú thích Vector", "Tiết kiệm 4G/5G"],
    guideHref: "/guides/chup-anh-dong-dau-chu-thich",
  },
  {
    id: "drawings",
    category: "docs",
    icon: "compass",
    tone: "tone-violet",
    title: "Bản vẽ PDF, Ảnh & CAD DXF + Hỏi AI",
    summary: "Mở PDF (kể cả file có mật khẩu) và CAD DXF gốc, phân nhóm bản vẽ theo bộ môn, đo đạc, ghim ảnh lỗi, copy bản vẽ liên nhóm và Hỏi AI trực tiếp vùng đang xem.",
    points: [
      "Tắt/bật Layer CAD, đếm Block, đo chiều dài & diện tích, tìm chữ",
      "Cách ly bản vẽ theo Nhóm thi công & duyệt mục ẩn cho Giám sát/Nhóm trưởng",
      "Copy bản vẽ sang nhóm khác kèm toàn bộ nét vẽ và ảnh ghim",
    ],
    tags: ["PDF & DXF", "Phân nhóm bản vẽ", "Hỏi AI"],
    guideHref: "/guides/ban-ve-cong-trinh",
  },
  {
    id: "reports",
    category: "docs",
    icon: "file-text",
    tone: "tone-sky",
    title: "Trung tâm Báo cáo PDF chuyên nghiệp",
    summary: "Tạo nhanh 6 loại báo cáo từ dữ liệu hiện có (tự bao gồm ảnh HD theo nhu cầu & chú thích vector) với 2 mẫu Doanh nghiệp & Hồ sơ kỹ thuật, xem trước và in trực tiếp.",
    points: [
      "Tổng quan, Hình ảnh, Nhật ký, Tổng hợp hồ sơ, Chất lượng QC, Vật tư",
      "Gắn logo, chữ ký, con dấu công ty & mục lục tự động",
      "Phóng to xem trước mượt, chia sẻ hoặc in trực tiếp qua máy in",
    ],
    tags: ["6 loại báo cáo", "Thương hiệu riêng", "In trực tiếp"],
    guideHref: "/guides/bao-cao-pdf-va-sao-luu",
  },
  {
    id: "inventory",
    category: "ops",
    icon: "boxes",
    tone: "tone-amber",
    title: "Quản lý Vật tư & Kho công trình",
    summary: "Kiểm soát toàn bộ vòng đời vật tư với 233 mã mẫu sẵn, quét QR, kiểm kê danh mục lớn (>2.000 mã), quy đổi đơn vị chính xác và xuất Excel/PDF.",
    points: [
      "233 mã vật tư mẫu chuẩn, quét mã QR / Mã vạch & cảnh báo sắp hết/âm kho",
      "Nhập kho, Cấp đội, Giao thẳng, Đề xuất mua, Điều chuyển & Kiểm kê đối chiếu máy chủ",
      "Phân quyền Thủ kho / Kế toán rõ ràng, khóa hoàn toàn vai trò Chỉ xem",
    ],
    tags: ["233 mã mẫu", "QR & Kiểm kê", "Xuất Excel/PDF"],
    guideHref: "/guides/quan-ly-vat-tu-kho",
  },
  {
    id: "finance",
    category: "ops",
    icon: "wallet",
    tone: "tone-emerald",
    title: "Tài chính, Hóa đơn mã hóa & Lợi nhuận",
    summary: "Tổng hợp chi phí vật tư (tự khấu trừ cấp đội), nhân công, tạm ứng, phát sinh, đồng bộ ảnh hóa đơn mã hóa đa thiết bị và tính biên lợi nhuận theo thời gian thực.",
    points: [
      "Tính lãi/lỗ & biên lợi nhuận tức thì, tách riêng công trình phụ và phát sinh",
      "Đồng bộ ảnh hóa đơn/chứng từ mã hóa đa thiết bị (Cloud R2 / Drive)",
      "Phân quyền Quản lý / Chỉ xem Tài chính độc lập, sao lưu trọn bộ vào .zip",
    ],
    tags: ["Lãi / Lỗ", "Hóa đơn mã hóa", "Phân quyền riêng"],
    guideHref: "/guides/quan-ly-tai-chinh",
  },
  {
    id: "labor",
    category: "ops",
    icon: "clipboard-check",
    tone: "tone-sky",
    title: "Nhân công, Chấm công ca Sáng/Chiều & Lương",
    summary: "Quản lý thợ, chấm công chi tiết (Đủ / Sáng 0,5 / Chiều 0,5 / Phép / Vắng + tăng ca), khóa PIN Nhân công, nhật ký chỉnh sửa và đồng bộ Google Sheets an toàn.",
    points: [
      "Chấm công ca Sáng/Chiều (0,5/0,5), khóa PIN 4–6 số & nhật ký chỉnh sửa đầy đủ",
      "Tổng hợp liên công trình & tự động phát hiện chấm trùng ngày",
      "Xuất PDF A4 ngang, CSV an toàn & Google Sheets có cảnh báo tab lương + nút tạo bản sạch",
    ],
    tags: ["Ca Sáng/Chiều", "PIN & Nhật ký", "Google Sheets"],
    guideHref: "/guides/nhan-cong-cham-cong",
  },
  {
    id: "workgroups",
    category: "team",
    icon: "check-circle",
    tone: "tone-emerald",
    title: "Phân quyền thống nhất, Nhóm thi công & QC",
    summary: "Cấu hình mọi quyền của thành viên tại một màn hình duy nhất, gán quyền hàng loạt nhiều công trình, hỗ trợ nhóm chỉ xem (copy sang nhóm khác) và chấm duyệt QC.",
    points: [
      "Bộ vai trò sẵn: Giám sát, Nhóm trưởng, Thành viên, Chủ nhà (Chỉ xem) + Kho & Tài chính",
      "Gán quyền hàng loạt nhiều công trình & nhóm chỉ xem (wgViewers) có thể Copy liên nhóm",
      "Chấm chất lượng QC Đạt/Lỗi/Chụp lại & duyệt mục bị ẩn cho Giám sát/Nhóm trưởng",
    ],
    tags: ["Phân quyền gộp", "Đa công trình", "Chấm QC"],
    guideHref: "/guides/chia-se-va-phan-quyen",
  },
  {
    id: "sharing",
    category: "team",
    icon: "users",
    tone: "",
    title: "Team-Pro (5/15/50 chỗ) & Cloud tốc độ cao",
    summary: "Cộng tác mượt mà không cần cấu hình kỹ thuật phức tạp: gói Pro & Team-Pro tích hợp sẵn Cloud tốc độ cao (10–500 GB), mua thêm Add-on linh hoạt và bàn giao quyền Chủ.",
    points: [
      "Team-Pro 5 / 15 / 50 chỗ ngồi kèm 50 / 150 / 500 GB Cloud tốc độ cao & thương hiệu chung",
      "Mua thêm dung lượng Add-on độc lập (+50 / +200 / +500 GB) cho cả Free, Pro và Team",
      "Bàn giao quyền Chủ công trình (Owner Handover) kèm tệp & dung lượng; giữ tương thích với các đội đã dùng Firebase riêng từ trước",
    ],
    tags: ["Team-Pro 5/15/50", "Cloud tốc độ cao", "Bàn giao Chủ"],
    guideHref: "/guides/tao-team",
  },
  {
    id: "vault",
    category: "team",
    icon: "lock",
    tone: "tone-rose",
    title: "Mã hóa CTS2, Két riêng & Cứu hộ mất Gmail",
    summary: "Bảo vệ dữ liệu đa lớp bằng mã hóa CTS2 (AES-256-GCM), Két ghi chú Zero-Knowledge Argon2id, mật khẩu dự phòng, mã khôi phục 24 ký tự và đổi email không mất dữ liệu.",
    points: [
      "Mật khẩu dự phòng + Chế độ cứu hộ ngoại tuyến & Mã khôi phục 24 ký tự tự xoay vòng",
      "Đổi địa chỉ Gmail đăng nhập trên cùng tài khoản mà giữ nguyên dữ liệu & gói Pro",
      "Két ghi chú Argon2id, mã PIN xóa chống dò, Thùng rác 7 ngày & 16 ngôn ngữ",
    ],
    tags: ["CTS2 AES-256", "Cứu hộ Gmail", "16 ngôn ngữ"],
    guideHref: "/guides/ghi-chu-va-bao-mat",
  },
];

export const MODULES_EN: FeatureModule[] = [
  {
    id: "projects",
    category: "field",
    icon: "building",
    tone: "",
    title: "Structured Projects & 4-Tier Archive",
    summary: "Launch projects with default WorkGroup presets, archive completed sites in 4 tiers to save storage, track the Sync Queue Center, and export full .zip backups including Labor & Finance.",
    points: [
      "Create projects with default WorkGroup templates, instant search & flexible sorting",
      "4-tier archive: Active → Read-only Archive → Ledger-only Archive → 7-day Trash",
      "Offline .zip export/import covering media, drawings, notes, Labor & Finance",
    ],
    tags: ["Offline-first", "4-Tier Archive", "Full ZIP"],
    guideHref: "/en/guides/getting-started",
  },
  {
    id: "photos",
    category: "field",
    icon: "camera",
    tone: "tone-amber",
    title: "GPS Photos & Non-Destructive Vector Markups",
    summary: "Capture continuously with GPS/logo watermarks, sync instant thumbnails with on-demand HD originals, and collaborate on vector annotations without altering original photos.",
    points: [
      "Standard / High upload quality selector & Wi-Fi-only video sync",
      "Multi-author vector markups: arrows, measurements & numbered callouts with 1-tap notes",
      "Cross-group photo/video copy preserving captions & vector markups for PDFs",
    ],
    tags: ["GPS Stamp", "Vector Markups", "Data Saving"],
    guideHref: "/en/guides/photos-stamping-annotations",
  },
  {
    id: "drawings",
    category: "docs",
    icon: "compass",
    tone: "tone-violet",
    title: "PDF, Image & DXF CAD Viewer + Ask AI",
    summary: "Open password-protected PDFs and native DXF CAD drawings with WorkGroup isolation, measurements, photo pins, cross-group drawing copy, and Ask AI on your zoomed viewport.",
    points: [
      "CAD layer toggles, block counting, length/area measurement & text search",
      "WorkGroup drawing isolation & hidden drawing review for Supervisors/Leaders",
      "Copy drawings to other groups with all markups and cloned pinned photos",
    ],
    tags: ["PDF & DXF", "Group Isolation", "Ask AI"],
    guideHref: "/en/guides/construction-drawings",
  },
  {
    id: "reports",
    category: "docs",
    icon: "file-text",
    tone: "tone-sky",
    title: "Professional PDF Report Center",
    summary: "Generate 6 specialized report types (automatically pulling on-demand HD photos & vector annotations) with Corporate and Technical Dossier templates, preview, and direct print.",
    points: [
      "Overview, Photo, Site Diary, Full Dossier, Quality QC & Materials",
      "Company logo, signature, stamp & automatic Table of Contents",
      "Pinch-zoom preview, share, save, or print directly",
    ],
    tags: ["6 report types", "Custom branding", "Direct print"],
    guideHref: "/en/guides/pdf-reports-and-backup",
  },
  {
    id: "inventory",
    category: "ops",
    icon: "boxes",
    tone: "tone-amber",
    title: "Materials & Warehouse Inventory",
    summary: "Manage full material lifecycles with 233 ready-made templates, QR scanning, large-catalog stocktakes (2,000+ SKUs), exact unit conversions, and Excel/PDF exports.",
    points: [
      "233 pre-built material templates, QR / Barcode scanning & low-stock alerts",
      "Stock-in, Crew Issue, Direct Delivery, Requests, Transfers & server-verified Stocktake",
      "Independent Keeper & Accountant permissions with strict View-Only lockdown",
    ],
    tags: ["233 Templates", "QR & Stocktake", "Excel & PDF"],
    guideHref: "/en/guides/materials-inventory",
  },
  {
    id: "finance",
    category: "ops",
    icon: "wallet",
    tone: "tone-emerald",
    title: "Project Finance, Encrypted Receipts & Profit",
    summary: "Unify material costs (auto-deducted from crew vouchers), labor, cash advances, extra variations, cross-device encrypted receipt photos, and live net profit.",
    points: [
      "Automatic net profit & margin calculation separating auxiliary works & variations",
      "Encrypted receipt photo sync across devices (High-Speed Cloud / Drive)",
      "Independent Finance Manager / Viewer roles & full .zip backup coverage",
    ],
    tags: ["Profit & Loss", "Encrypted Receipts", "Finance Roles"],
    guideHref: "/en/guides/project-finance",
  },
  {
    id: "labor",
    category: "ops",
    icon: "clipboard-check",
    tone: "tone-sky",
    title: "Labor, AM/PM Attendance, Advances & Payroll",
    summary: "Manage workers, log daily attendance (Full / Morning 0.5 / Afternoon 0.5 / Leave / Absent + OT), lock project ledgers with a Labor PIN, audit edit history, and sync safely to Google Sheets.",
    points: [
      "Morning/Afternoon half-day shifts, 4–6 digit Labor PIN & complete edit history",
      "Cross-project labor summary with automatic double-booking detection",
      "A4 landscape PDF, safe CSV & Google Sheets with stale-tab privacy warnings & clean copy",
    ],
    tags: ["AM/PM Shifts", "PIN & Audit Log", "Google Sheets"],
    guideHref: "/en/guides/labor-attendance-payroll",
  },
  {
    id: "workgroups",
    category: "team",
    icon: "check-circle",
    tone: "tone-emerald",
    title: "Unified Member Roles, WorkGroups & QC",
    summary: "Configure every permission for a member on one unified screen, assign roles across multiple projects in bulk, grant view-only group access with cross-group copy, and grade QC.",
    points: [
      "Role presets: Supervisor, Group Leader, Member, Client (View-Only) + Inventory & Finance",
      "Bulk multi-project role assignment & View-Only groups (wgViewers) with cross-group copy",
      "QC Pass/Fail/Retake grading & hidden item review for Supervisors and Group Leaders",
    ],
    tags: ["Unified Roles", "Multi-Project", "QC Grading"],
    guideHref: "/en/guides/sharing-and-permissions",
  },
  {
    id: "sharing",
    category: "team",
    icon: "users",
    tone: "",
    title: "Team-Pro (5/15/50 Seats) & High-Speed Cloud",
    summary: "Collaborate out of the box with zero complex server setup: Pro and Team-Pro include managed High-Speed Cloud storage (10–500 GB), flexible Storage Add-ons, and Owner Handover.",
    points: [
      "Team-Pro 5 / 15 / 50 seats with 50 / 150 / 500 GB High-Speed Cloud & shared branding",
      "Standalone Storage Add-ons (+50 / +200 / +500 GB) available for Free, Pro & Team",
      "Project Owner Handover transferring files & quota; legacy self-hosted Teams remain supported",
    ],
    tags: ["Team-Pro 5/15/50", "High-Speed Cloud", "Owner Handover"],
    guideHref: "/en/guides/create-a-team",
  },
  {
    id: "vault",
    category: "team",
    icon: "lock",
    tone: "tone-rose",
    title: "CTS2 Encryption, Private Vault & Gmail Recovery",
    summary: "Protect records with CTS2 context-bound AES-256-GCM encryption, Zero-Knowledge Argon2id Private Vault, backup sign-in password, 24-character recovery code, and login email transfer.",
    points: [
      "Backup sign-in password + offline rescue & auto-rotating 24-char recovery code",
      "Change your login Gmail on the same account without losing projects or Pro",
      "Argon2id Private Vault, anti-brute-force Delete PIN, 7-day Trash & 16 UI languages",
    ],
    tags: ["CTS2 AES-256", "Gmail Recovery", "16 Languages"],
    guideHref: "/en/guides/notes-and-private-vault",
  },
];

export const COMPARE_VI: ComparisonRow[] = [
  { feature: "Số lượng công trình tự tạo", free: "10 công trình (+ mở thêm bằng Token)", pro: "Không giới hạn", team: "Không giới hạn cho cả đội" },
  { feature: "Ảnh GPS, chú thích vector, video, ghi chú, vật tư (233 mẫu), nhân công & tài chính", free: "Đầy đủ (tối đa 50 mã vật tư/CT)", pro: "Đầy đủ, không giới hạn mã vật tư", team: "Đầy đủ mức Pro cho mọi thành viên" },
  { feature: "Lưu trữ đám mây tốc độ cao (mã hóa CTS2)", free: "Google Drive của bạn (+ mua thêm Add-on Cloud)", pro: "10 GB (gói tháng) · 20 GB (gói năm) + Google Drive", team: "50 GB (5 chỗ) · 150 GB (15 chỗ) · 500 GB (50 chỗ)" },
  { feature: "Gói dung lượng Cloud mua thêm (Add-on)", free: "Hỗ trợ +50 / +200 / +500 GB (độc lập)", pro: "Cộng dồn +50 / +200 / +500 GB", team: "Cộng dồn +50 / +200 / +500 GB" },
  { feature: "Trình xem bản vẽ PDF / Ảnh / DXF CAD + Hỏi AI", free: "Cơ bản (giới hạn 20 ghim/bản vẽ)", pro: "Không giới hạn ghim, phân tích & Hỏi AI", team: "Đầy đủ mức Pro cho cả đội" },
  { feature: "Báo cáo PDF (6 loại) & Thương hiệu công ty", free: "Bản tiêu chuẩn (hoặc đổi PDF Pro bằng Token)", pro: "Không giới hạn ảnh, logo, chữ ký & con dấu", team: "Thương hiệu chung toàn công ty (9 trường + dấu)" },
  { feature: "Phân quyền nâng cao, Kiểm kê kho & QC", free: "Cơ bản theo dự án", pro: "Kiểm kê kho, Thủ kho, QC & Lưu trữ 4 tầng", team: "Đầy đủ Kế toán, phân quyền đa công trình & quản trị đội" },
  { feature: "Quảng cáo trong ứng dụng", free: "Có (kèm xem video nhận Token)", pro: "Không quảng cáo", team: "Không quảng cáo cho cả đội" },
  { feature: "Thiết bị / Số chỗ ngồi & Đa ngôn ngữ", free: "16 ngôn ngữ · Thiết bị miễn phí", pro: "Tối đa 2 thiết bị (Android / Windows / iOS)", team: "5 / 15 / 50 thành viên (theo gói chỗ ngồi)" },
];

export const COMPARE_EN: ComparisonRow[] = [
  { feature: "Projects you can create", free: "10 projects (+ expand via Tokens)", pro: "Unlimited", team: "Unlimited across your team" },
  { feature: "GPS photos, vector markups, video, notes, inventory (233 templates), labor & finance", free: "Full core access (up to 50 SKUs/project)", pro: "Full access, unlimited material catalog", team: "Full Pro access for every team member" },
  { feature: "High-Speed Cloud Storage (CTS2 encrypted)", free: "Your Google Drive (+ optional Cloud Add-ons)", pro: "10 GB (monthly) · 20 GB (yearly) + Google Drive", team: "50 GB (5 seats) · 150 GB (15 seats) · 500 GB (50 seats)" },
  { feature: "Standalone Storage Add-ons", free: "+50 / +200 / +500 GB available", pro: "Stackable +50 / +200 / +500 GB", team: "Stackable +50 / +200 / +500 GB" },
  { feature: "PDF / Image / DXF CAD Drawing Viewer + Ask AI", free: "Standard (up to 20 pins/drawing)", pro: "Unlimited pins, CAD analysis & Ask AI", team: "Full Pro drawing suite for every seat" },
  { feature: "PDF Reports (6 types) & Custom Branding", free: "Standard (or 1-time Pro PDF via Token)", pro: "Unlimited photos, logo, signature & stamp", team: "Shared company branding across all members" },
  { feature: "Advanced Roles, Stocktake & QC", free: "Standard project sharing", pro: "Stocktake, Warehouse Keeper, QC & 4-tier archive", team: "Accountant role, multi-project bulk roles & team admin" },
  { feature: "In-app ads", free: "Yes (plus optional rewarded videos)", pro: "Ad-free", team: "Ad-free for your whole team" },
  { feature: "Active devices / seats & Languages", free: "16 UI languages · Free tier", pro: "Up to 2 active devices (Android / Windows / iOS)", team: "5 / 15 / 50 seats per Team plan" },
];
