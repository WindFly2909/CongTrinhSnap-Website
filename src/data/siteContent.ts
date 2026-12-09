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
    eyebrow: "Nhật ký ảnh hiện trường",
    title: "Chụp liên hoàn, đóng dấu GPS & sắp xếp gọn theo công trình",
    description:
      "Mọi ảnh và video thi công đều lưu đúng thư mục công trình, tự động đóng dấu ngày giờ, tọa độ GPS và tên công trình; có thể vẽ chú thích mũi tên, khoanh vùng ngay sau khi chụp.",
    bullets: [
      "Chế độ Lưu và chụp tiếp tốc độ cao ngoài công trường",
      "Chú thích trực tiếp lên ảnh: khoanh đỏ, mũi tên, văn bản",
      "Tùy chỉnh ảnh bìa đầu trang cho từng công trình & trang chủ",
      "Hoạt động mượt kể cả khi mất mạng (Offline-first SQLite)",
    ],
    image: "/images/showcase/app-detail.png",
    imageAlt: "Màn hình chi tiết công trình CongTrinhSnap với 6 phân hệ chức năng",
    guideHref: "/guides/chup-anh-dong-dau-chu-thich",
    guideLabel: "Xem hướng dẫn chụp & đóng dấu",
    icon: "camera",
  },
  {
    id: "drawings",
    tabLabel: "Bản vẽ PDF/DXF & AI",
    eyebrow: "Trình xem CAD & PDF chuyên sâu",
    title: "Mở PDF, ảnh và bản vẽ CAD DXF — ghim ảnh lỗi & Hỏi AI ngay trên bản vẽ",
    description:
      "Xem trực tiếp bản vẽ kỹ thuật PDF, ảnh độ phân giải cao và file CAD DXF với bảng layer, đếm block tự động, đo kích thước và ghim ảnh hiện trường gắn vào đúng vị trí lỗi.",
    bullets: [
      "Bật/tắt Layer CAD, đổi nền tối/sáng, tìm chữ & đếm block nhanh",
      "Ghim ảnh thi công, khoanh đám mây, mũi tên & theo dõi trạng thái lỗi",
      "Hỏi AI về đúng khung hình bản vẽ đang phóng to",
      "Xuất bản vẽ PDF vector kèm danh sách điểm đánh dấu",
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
      "Tổng hợp ảnh, nhật ký, bản vẽ, chất lượng QC và vật tư thành tệp PDF chuyên nghiệp chỉ với vài chạm. Hỗ trợ 2 mẫu Doanh nghiệp & Hồ sơ kỹ thuật (có Quốc hiệu – Tiêu ngữ, khung tên, mục lục).",
    bullets: [
      "6 mẫu: Tổng quan, Hình ảnh, Nhật ký, Tổng hợp hồ sơ, Chất lượng QC, Vật tư",
      "Xem trước bố cục trực tiếp, phóng to mượt & in thẳng qua máy in",
      "Gắn logo công ty, chữ ký số, con dấu & 3–4 cột ký xác nhận",
      "Tùy chọn 1 / 2 / 4 ảnh mỗi trang, khổ A4 Dọc hoặc Ngang",
    ],
    image: "/images/showcase/app-pdf-preview.png",
    imageAlt: "Màn hình xem trước báo cáo PDF 6 trang trên CongTrinhSnap",
    guideHref: "/guides/bao-cao-pdf-va-sao-luu",
    guideLabel: "Xem hướng dẫn xuất báo cáo PDF",
    icon: "file-text",
  },
  {
    id: "inventory",
    tabLabel: "Vật tư & Kho",
    eyebrow: "Kiểm soát kho công trình",
    title: "Nhập kho, cấp đội, quét QR & cảnh báo tồn kho theo thời gian thực",
    description:
      "Theo dõi từng mã vật tư từ lúc đề xuất mua, nhập kho, giao thẳng ra đội thi công đến điều chuyển giữa các công trình — tự động tính tồn kho và xuất báo cáo Excel/PDF.",
    bullets: [
      "Đầy đủ luồng: Nhập kho, Cấp đội, Giao thẳng, Đề xuất mua, Điều chuyển",
      "Quét mã QR / Mã vạch vật tư, tìm nhanh không dấu tiếng Việt",
      "Cảnh báo vật tư sắp hết và âm kho ngay trên đầu trang",
      "Xuất báo cáo Nhập – Xuất – Tồn và bảng cấp phát theo đội",
    ],
    image: "/images/showcase/app-inventory.png",
    imageAlt: "Màn hình quản lý kho vật tư CongTrinhSnap với tồn kho và phiếu nhập xuất",
    guideHref: "/guides/quan-ly-vat-tu-kho",
    guideLabel: "Xem hướng dẫn vật tư & kho",
    icon: "boxes",
  },
  {
    id: "finance",
    tabLabel: "Tài chính",
    eyebrow: "Kiểm soát chi phí & lợi nhuận",
    title: "Nắm rõ chi phí vật tư, nhân công, tạm ứng & biên lợi nhuận từng dự án",
    description:
      "Tự động liên kết chi phí từ phiếu vật tư với nhân công, lịch sử tiền ứng, phát sinh ngoài dự toán và công trình phụ — giúp chủ thầu thấy ngay công trình đang lãi hay lỗ.",
    bullets: [
      "Tính tự động lợi nhuận ròng & biên lợi nhuận theo công trình chính",
      "Tách bạch chi phí ngoài dự toán: công trình phụ và phát sinh",
      "Theo dõi chi tiết lịch sử tiền ứng & công nợ đội thi công",
      "Phân quyền vai trò Tài chính độc lập cho kế toán / quản lý",
    ],
    image: "/images/showcase/app-finance.png",
    imageAlt: "Màn hình tổng quan tài chính và lợi nhuận công trình trên CongTrinhSnap",
    guideHref: "/guides/quan-ly-tai-chinh",
    guideLabel: "Xem hướng dẫn tài chính công trình",
    icon: "wallet",
  },
  {
    id: "security",
    tabLabel: "Nhóm, QC & Bảo mật",
    eyebrow: "Cộng tác đội ngũ & An toàn dữ liệu",
    title: "Phân quyền rõ ràng, kiểm tra chất lượng QC & bảo vệ dữ liệu đa lớp",
    description:
      "Mời thành viên qua Email hoặc mã QR theo từng Nhóm thi công (Kiến trúc, Kết cấu, Điện, Nước...), chấm Đạt/Lỗi/Chụp lại và bảo vệ toàn bộ thiết bị bằng PIN xóa cùng Két ghi chú mã hóa.",
    bullets: [
      "Nhóm thi công & QC: chấm ảnh Đạt/Lỗi, giao chụp lại khắc phục",
      "Chế độ chỉ tải ảnh nhóm mình giúp tiết kiệm bộ nhớ điện thoại",
      "Ghi chú riêng tư mã hóa Argon2id + AES-256-GCM (Zero-Knowledge)",
      "Mã PIN bảo vệ xóa, Thùng rác 7 ngày & Cài đặt phân nhóm 3×2 gọn gàng",
    ],
    image: "/images/showcase/app-settings.png",
    imageAlt: "Màn hình Cài đặt phân nhóm 3x2 và Bảo mật mã PIN trên CongTrinhSnap",
    guideHref: "/guides/ghi-chu-va-bao-mat",
    guideLabel: "Xem hướng dẫn bảo mật & phân quyền",
    icon: "shield",
  },
];

export const SHOWCASE_EN: ShowcaseItem[] = [
  {
    id: "field",
    tabLabel: "Field Photos",
    eyebrow: "Site photo diary",
    title: "Rapid capture, GPS timestamps & structured project spaces",
    description:
      "Every site photo and video stays organized inside its project with automatic date, GPS, and project watermarks—plus instant drawing annotations right after capture.",
    bullets: [
      "Continuous 'Save & capture next' mode built for busy jobsites",
      "Annotate directly on photos with arrows, shapes, and callouts",
      "Custom header cover photo per project and on your home screen",
      "Offline-first SQLite architecture works reliably with no signal",
    ],
    image: "/images/showcase-en/app-detail.png",
    imageAlt: "CongTrinhSnap project detail screen showing all six module shortcuts",
    guideHref: "/en/guides/photos-stamping-annotations",
    guideLabel: "Read photo & stamping guide",
    icon: "camera",
  },
  {
    id: "drawings",
    tabLabel: "PDF/DXF & AI",
    eyebrow: "CAD & PDF drawing viewer",
    title: "Open PDFs, plans & DXF CAD drawings — pin issues & Ask AI on view",
    description:
      "Inspect high-res PDF blueprints and native DXF CAD files with layer toggles, automatic block counts, distance measurements, photo pins, and instant AI questions on the zoomed region.",
    bullets: [
      "CAD layer filters, light/dark canvas, text search & block statistics",
      "Pin site photos, draw revision clouds, arrows & track issue status",
      "Ask AI directly about the exact zoomed drawing viewport",
      "Export annotated vector PDF drawings with an issue punch list",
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
      "Compile photos, site logs, drawing lists, QC inspections, and warehouse summaries into print-ready PDFs in seconds using Corporate or Technical Dossier templates.",
    bullets: [
      "6 types: Overview, Photo, Site Diary, Full Dossier, Quality QC, Materials",
      "Interactive layout preview, pinch-zoom viewer & direct system printing",
      "Custom company logo, digital signature, stamp & multi-party sign-off",
      "1 / 2 / 4 photos per page in A4 Portrait or Landscape",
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
    title: "Stock-in, crew issue, QR scanning & real-time low-stock alerts",
    description:
      "Track every construction material from purchase requests and warehouse receipts to direct crew delivery and inter-project transfers, with Excel & PDF stock reports.",
    bullets: [
      "Full workflow: Stock-in, Crew Issue, Direct Delivery, Requests & Transfers",
      "Built-in QR / Barcode scanner and fast accent-insensitive search",
      "Instant alerts for low stock and negative inventory balances",
      "Export Stock In-Out-Balance summaries and crew material breakdowns",
    ],
    image: "/images/showcase-en/app-inventory.png",
    imageAlt: "CongTrinhSnap materials warehouse showing stock items and voucher actions",
    guideHref: "/en/guides/materials-inventory",
    guideLabel: "Read materials & warehouse guide",
    icon: "boxes",
  },
  {
    id: "finance",
    tabLabel: "Finance",
    eyebrow: "Project cost & profit tracking",
    title: "Monitor material cost, labor, advances & live project profit margins",
    description:
      "Connect warehouse material vouchers automatically with labor costs, contractor advances, extra variations, and sub-works so you always know real project profitability.",
    bullets: [
      "Live net profit and margin calculation for the main contract",
      "Separate tracking for extra variations and auxiliary works",
      "Advance payment history and remaining payables per crew",
      "Dedicated finance role permissions for accountants & managers",
    ],
    image: "/images/showcase-en/app-finance.png",
    imageAlt: "CongTrinhSnap project finance overview showing net profit and cost breakdown",
    guideHref: "/en/guides/project-finance",
    guideLabel: "Read project finance guide",
    icon: "wallet",
  },
  {
    id: "security",
    tabLabel: "Teams & Security",
    eyebrow: "Teamwork, QC & Zero-Knowledge Vault",
    title: "Granular permissions, QC inspections & multi-layer encryption",
    description:
      "Invite teammates via email or project QR codes into discipline WorkGroups, grade photos Pass/Fail/Retake, and safeguard private records with Argon2id encryption and delete PINs.",
    bullets: [
      "WorkGroups & QC: rate photos Pass/Fail and assign retake tasks",
      "Download-only-my-group mode keeps mobile storage lean",
      "Zero-knowledge Private Notes Vault (Argon2id + AES-256-GCM)",
      "Delete protection PIN, 7-day Trash & clean grouped 3×2 Settings",
    ],
    image: "/images/showcase-en/app-settings.png",
    imageAlt: "Grouped 3x2 Settings grid and Security PIN screen in CongTrinhSnap",
    guideHref: "/en/guides/notes-and-private-vault",
    guideLabel: "Read security & vault guide",
    icon: "shield",
  },
];

export const MODULES_VI: FeatureModule[] = [
  {
    id: "projects",
    category: "field",
    icon: "building",
    tone: "",
    title: "Quản lý danh sách công trình",
    summary: "Tổ chức từng dự án độc lập với trạng thái thi công, địa chỉ, tìm kiếm tức thì, sắp xếp đa tiêu chí, chọn nhiều và tùy biến ảnh bìa đầu trang.",
    points: ["Tìm nhanh theo tên, địa chỉ, trạng thái", "Tùy biến ảnh bìa đầu trang cho từng công trình", "Xuất / Nhập gói sao lưu .zip đầy đủ dữ liệu"],
    tags: ["Offline-first", "Tìm kiếm nhanh", "Sao lưu ZIP"],
    guideHref: "/guides/bat-dau-nhanh",
  },
  {
    id: "photos",
    category: "field",
    icon: "camera",
    tone: "tone-amber",
    title: "Chụp ảnh, Đóng dấu & Chú thích",
    summary: "Chụp liên tiếp ngoài công trường, đóng dấu thời gian/GPS/tên dự án, quay video và vẽ chú thích trực tiếp lên ảnh.",
    points: ["Lưu và chụp tiếp không gián đoạn", "Đóng dấu ngày giờ, tọa độ GPS có thể bật/tắt", "Vẽ mũi tên, hình khối, văn bản ngay sau khi chụp"],
    tags: ["Đóng dấu GPS", "Chú thích ảnh", "Video"],
    guideHref: "/guides/chup-anh-dong-dau-chu-thich",
  },
  {
    id: "drawings",
    category: "docs",
    icon: "compass",
    tone: "tone-violet",
    title: "Bản vẽ PDF, Ảnh & CAD DXF + Hỏi AI",
    summary: "Mở bản vẽ PDF (hỗ trợ cả file có mật khẩu) và DXF CAD gốc ngay trên máy, phân tích layer/block, đo đạc, ghim ảnh lỗi và gửi vùng đang xem cho AI.",
    points: ["Tắt/bật Layer CAD, đếm Block, đo chiều dài & diện tích", "Ghim ảnh hiện trường & quản lý danh sách lỗi theo trạng thái", "Hỏi AI trực tiếp vùng bản vẽ đang phóng to"],
    tags: ["PDF & DXF", "Đo & Layer", "Hỏi AI"],
    guideHref: "/guides/ban-ve-cong-trinh",
  },
  {
    id: "reports",
    category: "docs",
    icon: "file-text",
    tone: "tone-sky",
    title: "Trung tâm Báo cáo PDF chuyên nghiệp",
    summary: "Tạo nhanh 6 loại báo cáo từ dữ liệu hiện có với 2 mẫu Doanh nghiệp & Hồ sơ kỹ thuật, xem trước bố cục trực tiếp và in ngay.",
    points: ["Tổng quan, Hình ảnh, Nhật ký, Tổng hợp hồ sơ, Chất lượng QC, Vật tư", "Gắn logo, chữ ký, con dấu công ty & mục lục tự động", "Phóng to xem trước mượt, chia sẻ hoặc in trực tiếp"],
    tags: ["6 loại báo cáo", "Thương hiệu riêng", "In trực tiếp"],
    guideHref: "/guides/bao-cao-pdf-va-sao-luu",
  },
  {
    id: "inventory",
    category: "ops",
    icon: "boxes",
    tone: "tone-amber",
    title: "Quản lý Vật tư & Kho công trình",
    summary: "Kiểm soát toàn bộ vòng đời vật tư từ danh mục chuẩn, nhập kho, cấp đội, giao thẳng, đề xuất mua đến điều chuyển giữa các công trình.",
    points: ["Quét mã QR / Mã vạch vật tư siêu nhanh", "Cảnh báo sắp hết & âm kho theo thời gian thực", "Xuất báo cáo Nhập – Xuất – Tồn ra Excel và PDF"],
    tags: ["QR / Barcode", "Cấp đội & Điều chuyển", "Xuất Excel"],
    guideHref: "/guides/quan-ly-vat-tu-kho",
  },
  {
    id: "finance",
    category: "ops",
    icon: "wallet",
    tone: "tone-emerald",
    title: "Tài chính, Công nợ & Lợi nhuận",
    summary: "Tổng hợp chi phí vật tư (tự động khấu trừ cấp đội), nhân công, tạm ứng, phát sinh ngoài dự toán và biên lợi nhuận của từng công trình.",
    points: ["Tính lãi/lỗ & biên lợi nhuận tức thì theo hợp đồng chính", "Tách riêng công trình phụ và chi phí phát sinh", "Phân quyền vai trò tài chính độc lập cho kế toán"],
    tags: ["Lãi / Lỗ", "Tạm ứng & Công nợ", "Phân quyền riêng"],
    guideHref: "/guides/quan-ly-tai-chinh",
  },
  {
    id: "labor",
    category: "ops",
    icon: "clipboard-check",
    tone: "tone-sky",
    title: "Nhân công, Chấm công, Ứng & Lương",
    summary: "Quản lý danh sách thợ, chấm công hằng ngày (Đủ / Nửa / Phép / Vắng + tăng ca), ghi nhận ứng lương và đối chiếu bảng lương khấu trừ theo nhóm hoặc toàn công trình.",
    points: ["Bảo mật chặt theo Nhóm thi công + sổ riêng cấp công trình của Chủ", "Tổng hợp liên công trình & tự động phát hiện chấm trùng ngày", "Xuất PDF A4 ngang, CSV bảng công/lương & đồng bộ Google Sheets nhiều tab"],
    tags: ["Chấm công", "Ứng & Lương", "Google Sheets"],
    guideHref: "/guides/nhan-cong-cham-cong",
  },
  {
    id: "workgroups",
    category: "team",
    icon: "check-circle",
    tone: "tone-emerald",
    title: "Nhóm thi công & Kiểm tra chất lượng QC",
    summary: "Chia ảnh và công việc theo từng bộ môn/tổ đội, chấm đạt/lỗi/chụp lại, giao việc khắc phục và dọn bộ nhớ thông minh theo nhóm.",
    points: ["Mời thẳng vào đúng Nhóm thi công bằng Email hoặc mã QR", "Chấm chất lượng QC & gắn cặp ảnh trước – sau khắc phục", "Chế độ chỉ tải ảnh nhóm mình + dọn cache nhóm khác tức thì"],
    tags: ["WorkGroups", "Chấm QC", "Tiết kiệm bộ nhớ"],
    guideHref: "/guides/chia-se-va-phan-quyen",
  },
  {
    id: "sharing",
    category: "team",
    icon: "users",
    tone: "",
    title: "Chia sẻ nhóm & Gói Team-Pro (Firebase riêng)",
    summary: "Cộng tác theo vai trò Chủ công trình / Thành viên / Chỉ xem; doanh nghiệp có thể vận hành Team-Pro trên chính dự án Firebase của công ty.",
    points: ["Đồng bộ ảnh, ghi chú, chú thích bản vẽ qua Google Drive mã hóa", "Hộp thư lời mời tập trung, gửi lại & hủy lời mời dễ dàng", "Team-Pro 5 / 15 / 30 chỗ ngồi với thương hiệu chung toàn công ty"],
    tags: ["Phân quyền", "Team-Pro", "Firebase riêng"],
    guideHref: "/guides/tao-team",
  },
  {
    id: "vault",
    category: "team",
    icon: "lock",
    tone: "tone-rose",
    title: "Ghi chú, Két riêng tư & Bảo vệ xóa",
    summary: "Lưu nhật ký công việc hàng ngày, khóa ghi chú nhạy cảm bằng mã hóa Zero-Knowledge Argon2id và bảo vệ xóa bằng mã PIN + Thùng rác 7 ngày.",
    points: ["Két ghi chú riêng tư Argon2id + AES-256-GCM kèm mã khôi phục", "Mã PIN khi xóa kèm khóa chống dò tự động", "Thùng rác lưu 7 ngày & khôi phục dữ liệu từ Drive khi đổi máy"],
    tags: ["Argon2id", "AES-256-GCM", "PIN & Thùng rác"],
    guideHref: "/guides/ghi-chu-va-bao-mat",
  },
];

export const MODULES_EN: FeatureModule[] = [
  {
    id: "projects",
    category: "field",
    icon: "building",
    tone: "",
    title: "Structured Project Hub",
    summary: "Organize every construction site with status badges, instant search, flexible sorting, multi-select actions, and custom header cover photos.",
    points: ["Fast search by name, address, or status", "Custom header cover photo per project & home screen", "Full offline .zip export and import backups"],
    tags: ["Offline-first", "Fast search", "ZIP backup"],
    guideHref: "/en/guides/getting-started",
  },
  {
    id: "photos",
    category: "field",
    icon: "camera",
    tone: "tone-amber",
    title: "GPS-Stamped Photos & Annotations",
    summary: "Capture continuously on site with automatic time/GPS/project watermarks, record videos, and draw callouts right on photos.",
    points: ["Uninterrupted 'Save & capture next' camera flow", "Toggleable timestamp, GPS coordinates & project stamp", "Draw arrows, shapes, and text notes on site photos"],
    tags: ["GPS Stamp", "Photo Markup", "Video"],
    guideHref: "/en/guides/photos-stamping-annotations",
  },
  {
    id: "drawings",
    category: "docs",
    icon: "compass",
    tone: "tone-violet",
    title: "PDF, Image & DXF CAD Viewer + Ask AI",
    summary: "Open PDF plans (including password-protected files) and native DXF CAD drawings with layers, block counts, measurement tools, photo pins, and Ask AI.",
    points: ["CAD layer toggles, block counting, length & area measurement", "Pin site photos & manage punch-list issue statuses", "Send the zoomed drawing region straight to AI"],
    tags: ["PDF & DXF", "Layers & Measure", "Ask AI"],
    guideHref: "/en/guides/construction-drawings",
  },
  {
    id: "reports",
    category: "docs",
    icon: "file-text",
    tone: "tone-sky",
    title: "Professional PDF Report Center",
    summary: "Generate 6 report types from live project data with Corporate and Technical Dossier templates, interactive preview, and direct printing.",
    points: ["Overview, Photo, Site Diary, Full Dossier, Quality QC & Materials", "Company logo, signature, stamp & automatic Table of Contents", "Pinch-zoom preview, share, save, or print directly"],
    tags: ["6 report types", "Custom branding", "Direct print"],
    guideHref: "/en/guides/pdf-reports-and-backup",
  },
  {
    id: "inventory",
    category: "ops",
    icon: "boxes",
    tone: "tone-amber",
    title: "Materials & Warehouse Inventory",
    summary: "Track materials from catalogs and purchase requests through stock-in, crew issues, direct deliveries, and inter-site transfers.",
    points: ["Built-in QR / Barcode scanning for fast lookup", "Real-time alerts for low stock and negative balances", "Export Stock In-Out-Balance reports to Excel & PDF"],
    tags: ["QR / Barcode", "Crew Issue", "Excel Export"],
    guideHref: "/en/guides/materials-inventory",
  },
  {
    id: "finance",
    category: "ops",
    icon: "wallet",
    tone: "tone-emerald",
    title: "Project Finance & Profit Margin",
    summary: "Unify material costs (auto-deducted from crew vouchers), labor, cash advances, extra variations, and live net profit per project.",
    points: ["Automatic net profit & margin calculation per contract", "Dedicated section for auxiliary works & variations", "Independent finance roles for accountants and managers"],
    tags: ["Profit & Loss", "Cash Advances", "Finance Roles"],
    guideHref: "/en/guides/project-finance",
  },
  {
    id: "labor",
    category: "ops",
    icon: "clipboard-check",
    tone: "tone-sky",
    title: "Labor, Attendance, Advances & Payroll",
    summary: "Manage site workers, log daily attendance (Full / Half / Leave / Absent + overtime), record cash advances, and reconcile net payroll per crew or project.",
    points: ["Strict WorkGroup privacy + Owner's project-level labor ledger", "Cross-project overview with automatic double-booking detection", "Export A4 landscape PDF, payroll CSV & multi-tab Google Sheets sync"],
    tags: ["Attendance", "Advances & Payroll", "Google Sheets"],
    guideHref: "/en/guides/labor-attendance-payroll",
  },
  {
    id: "workgroups",
    category: "team",
    icon: "check-circle",
    tone: "tone-emerald",
    title: "WorkGroups & Quality Control (QC)",
    summary: "Split media and tasks by trade or crew, rate photos Pass/Fail/Retake, assign corrective retakes, and purge other groups' local cache.",
    points: ["Invite directly into WorkGroups via email or project QR", "QC grading with before/after retaken photo pairs", "Download-only-my-group mode & instant cache cleanup"],
    tags: ["WorkGroups", "QC Grading", "Smart Cache"],
    guideHref: "/en/guides/sharing-and-permissions",
  },
  {
    id: "sharing",
    category: "team",
    icon: "users",
    tone: "",
    title: "Team Sharing & Team-Pro (Own Firebase)",
    summary: "Collaborate with Owner, Member, and Viewer roles—or run Team-Pro on your company's own Firebase project with shared branding.",
    points: ["Encrypted Google Drive sync for photos, notes & drawing markups", "Centralized invitation inbox with resend and revoke controls", "Team-Pro 5 / 15 / 30 seats with company-wide Pro features"],
    tags: ["Role Control", "Team-Pro", "Own Firebase"],
    guideHref: "/en/guides/create-a-team",
  },
  {
    id: "vault",
    category: "team",
    icon: "lock",
    tone: "tone-rose",
    title: "Notes, Zero-Knowledge Vault & Delete PIN",
    summary: "Maintain daily site logs, encrypt private notes with Argon2id + AES-256-GCM, and guard deletions with PIN lockout and 7-day Trash.",
    points: ["Zero-knowledge Private Vault with recovery key support", "Delete confirmation PIN with anti-brute-force lockout", "7-day Trash bin & full Drive restore on new devices"],
    tags: ["Argon2id", "AES-256-GCM", "PIN & Trash"],
    guideHref: "/en/guides/notes-and-private-vault",
  },
];

export const COMPARE_VI: ComparisonRow[] = [
  { feature: "Số lượng công trình tự tạo", free: "10 công trình (+ mở thêm bằng Token)", pro: "Không giới hạn", team: "Không giới hạn (trên kho Team)" },
  { feature: "Ảnh, video, ghi chú, đóng dấu GPS, vật tư, nhân công, tài chính", free: "Đầy đủ", pro: "Đầy đủ", team: "Đầy đủ cho mọi thành viên" },
  { feature: "Trình xem bản vẽ PDF / Ảnh / DXF CAD", free: "Cơ bản (giới hạn 20 ghim/bản vẽ)", pro: "Không giới hạn ghim, phân tích & Hỏi AI", team: "Đầy đủ mức Pro cho cả đội" },
  { feature: "Báo cáo PDF (6 loại) & Thương hiệu công ty", free: "Bản tiêu chuẩn (hoặc đổi PDF Pro bằng Token)", pro: "Không giới hạn ảnh, logo, chữ ký & con dấu", team: "Thương hiệu chung toàn công ty (9 trường + dấu)" },
  { feature: "Ảnh bìa đầu trang tùy chỉnh", free: "2 Token / lần đổi (khôi phục miễn phí)", pro: "Miễn phí không giới hạn", team: "Miễn phí không giới hạn" },
  { feature: "Quảng cáo trong ứng dụng", free: "Có (kèm xem video nhận Token)", pro: "Không quảng cáo", team: "Không quảng cáo trong công trình Team" },
  { feature: "Số thiết bị đăng nhập đồng thời", free: "Không giới hạn thiết bị miễn phí", pro: "Tối đa 2 thiết bị (Android / Windows / iOS)", team: "5 / 15 / 30 thành viên (theo gói chỗ ngồi)" },
  { feature: "Kho lưu trữ & chủ quyền dữ liệu", free: "Google Drive của người dùng (mã hóa CTS1)", pro: "Google Drive của bạn + Snapshot định kỳ", team: "Firebase Spark riêng của công ty + Drive mã hóa" },
];

export const COMPARE_EN: ComparisonRow[] = [
  { feature: "Projects you can create", free: "10 projects (+ expand via Tokens)", pro: "Unlimited", team: "Unlimited (on Team backend)" },
  { feature: "Photos, videos, GPS stamp, inventory, labor & finance", free: "Full access", pro: "Full access", team: "Full access for all members" },
  { feature: "PDF / Image / DXF CAD Drawing Viewer", free: "Standard (up to 20 pins/drawing)", pro: "Unlimited pins, CAD analysis & Ask AI", team: "Full Pro drawing suite for every seat" },
  { feature: "PDF Reports (6 types) & Custom Branding", free: "Standard (or 1-time Pro PDF via Token)", pro: "Unlimited photos, logo, signature & stamp", team: "Shared company branding across all members" },
  { feature: "Custom header cover photo", free: "2 Tokens per change (reset free)", pro: "Free & unlimited", team: "Free & unlimited" },
  { feature: "In-app ads", free: "Yes (plus optional rewarded videos)", pro: "Ad-free", team: "Ad-free inside Team projects" },
  { feature: "Active devices / seats", free: "Standard free account", pro: "Up to 2 active devices (Android / Windows / iOS)", team: "5 / 15 / 30 seats per Team plan" },
  { feature: "Data storage & sovereignty", free: "Your Google Drive (CTS1 encrypted)", pro: "Your Google Drive + scheduled snapshots", team: "Your company's own Firebase + encrypted Drive" },
];
