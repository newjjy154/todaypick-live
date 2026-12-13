window.LOOKBOOK_CONFIG = {
  TRACK_WEBHOOK_URL: "https://script.google.com/macros/s/AKfycbxXZLhEdMjI3xp468KHR9l1WN1TNvKIercGEB0ncsaB6RZYM1AXJqR5SLL5E1zdPtNd/exec",

  DEFAULT_FB_ID: "mjmingoo",
  FB_PAGE_NAME: "오늘의픽",

  OG_TITLE: "TodayPick — Fashion Product Catalog",
  OG_DESCRIPTION: "TodayPick Apparel & Fashion Lookbook Catalog",
  OG_IMAGE: "./img/og-preview.jpg",
  OG_URL: "",

  DEFAULT_LANG: "ko",
  MAX_ITEMS: 60,
  MAX_SUB_IMAGES: 6,
  EXT: "jpg",

  // ✅ 파일명 404 폭주 없이 여기서만 바로 사이즈 관리 (빈 문자열 "" 이면 기본 사이즈 미표시)
  DEFAULT_SIZE: "S / M",
  SIZE_OVERRIDES: {
    // 예시:
    // "A1": "S / L",
    // "A2": "S / L-XL",
    // "A3": "FREE"
  },

  SOLD_OUT: [],
  NEW_ITEMS: [],

  CATEGORIES: [
    { id: "all", includeAllFolders: true },
    { id: "A_short", prefix: "A", folder: "A_short" },
    { id: "B_long", prefix: "B", folder: "B_long" },
    { id: "C_set_top", prefix: "C", folder: "C_set_top" },
    { id: "D_pants", prefix: "D", folder: "D_pants" }
  ],

  LANGUAGES: {
    ko: {
      label: "한국어",
      pageTitle: "오늘의픽 — 상품 카탈로그",
      title: "오늘의픽",
      loading: "불러오는 중...",
      count: "총 {n}개 상품",
      empty: "표시할 상품이 없습니다.",
      themeToggle: "화면 테마 전환",
      zoomIn: "확대",
      zoomOut: "축소",
      zoomReset: "배율 초기화",
      zoomPercent: "{n}%",
      expandImg: "전체화면 보기",
      shrinkImg: "축소 보기",
      shrinkIcon: "⤢",
      closeModal: "닫기",
      itemTitle: "{n}",
      sizeBadge: "{size}",
      soldOutBadge: "품절",
      newBadge: "NEW",
      fbBtn: "{n} 상품 페이스북으로 문의하기",
      soldOutFbBtn: "{n} 상품 품절 페이스북으로 문의하기",
      tiktokCopyBtn: "{n} 문의 문구 복사",
      tiktokCopiedBtn: "{n} 복사 완료",
      msgText: "{n} 상품 문의합니다.",
      fbGuidePrefix: "페이스북",
      tiktokHighlight: "틱톡 메세지",
      contactGuide: "{contact} 또는 {tiktok}로 문의 주세요.",
      categoryLabels: {
        all: "전체",
        A_short: "숏드레스",
        B_long: "롱드레스",
        C_set_top: "투피스 & 탑",
        D_pants: "팬츠 & 세트"
      }
    },
    th: {
      label: "ไทย",
      pageTitle: "TodayPick — แคตตาล็อกสินค้า",
      title: "TodayPick",
      loading: "กำลังโหลด...",
      count: "ทั้งหมด {n} รายการ",
      empty: "ไม่มีสินค้าที่จะแสดง",
      themeToggle: "สลับธีมหน้าจอ",
      zoomIn: "ขยาย",
      zoomOut: "ย่อ",
      zoomReset: "รีเซ็ตขนาด",
      zoomPercent: "{n}%",
      expandImg: "ดูเต็มจอ",
      shrinkImg: "ย่อหน้าจอ",
      shrinkIcon: "⤢",
      closeModal: "ปิด",
      itemTitle: "{n}",
      sizeBadge: "{size}",
      soldOutBadge: "หมด",
      newBadge: "NEW",
      fbBtn: "สินค้า {n} สอบถามทาง Facebook",
      soldOutFbBtn: "สินค้า {n} หมด สอบถามทาง Facebook",
      tiktokCopyBtn: "คัดลอกข้อความสอบถาม {n}",
      tiktokCopiedBtn: "คัดลอกแล้ว {n}",
      msgText: "สอบถามสินค้า {n} ครับ/ค่ะ",
      fbGuidePrefix: "Facebook",
      tiktokHighlight: "ข้อความ TikTok",
      contactGuide: "ทักแชทสอบถามได้ที่ {contact} หรือ {tiktok}",
      categoryLabels: {
        all: "ทั้งหมด",
        A_short: "เดรสสั้น",
        B_long: "เดรสยาว",
        C_set_top: "ทูพีซ & เสื้อ",
        D_pants: "กางเกง & เซต"
      }
    },
    en: {
      label: "EN",
      pageTitle: "TodayPick — Fashion Product Catalog",
      title: "TodayPick",
      loading: "Loading...",
      count: "{n} items",
      empty: "No items to display.",
      themeToggle: "Toggle theme",
      zoomIn: "Zoom in",
      zoomOut: "Zoom out",
      zoomReset: "Reset zoom",
      zoomPercent: "{n}%",
      expandImg: "Expand image",
      shrinkImg: "Shrink image",
      shrinkIcon: "⤢",
      closeModal: "Close",
      itemTitle: "{n}",
      sizeBadge: "{size}",
      soldOutBadge: "SOLD OUT",
      newBadge: "NEW",
      fbBtn: "Inquire Item {n} via Facebook",
      soldOutFbBtn: "Sold Out Item {n} via Facebook",
      tiktokCopyBtn: "Copy Message {n}",
      tiktokCopiedBtn: "Copied {n}",
      msgText: "Inquiry for item {n}.",
      fbGuidePrefix: "Facebook",
      tiktokHighlight: "TikTok message",
      contactGuide: "Please inquire via {contact} or {tiktok}.",
      categoryLabels: {
        all: "All",
        A_short: "Short Dress",
        B_long: "Long Dress",
        C_set_top: "Two-Piece & Top",
        D_pants: "Pants & Set"
      }
    }
  }
};