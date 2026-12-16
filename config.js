window.LOOKBOOK_CONFIG = {
  // 페이지 및 OG 공유 메타데이터
  OG_TITLE: "Min Live — Fashion Product Catalog",
  OG_DESCRIPTION: "Min Live Apparel & Fashion Lookbook Catalog",
  OG_IMAGE: "./img/og-preview.jpg",
  OG_URL: "https://min-live.pages.dev/",

  // 기본 언어 ("ko" | "th" | "en")
  DEFAULT_LANG: "th",

  // 페이스북 페이지 ID 및 표시 이름
  DEFAULT_FB_ID: "mjmingoo",
  FB_PAGE_NAME: "mjmingoo",

  // 구글 Apps Script 웹훅 로그 URL
  TRACK_WEBHOOK_URL: "https://script.google.com/macros/s/AKfycbzYIjMtqys8fWnIiUWxal8L0oycjzP-Oh0NX_8LRdRO_8pJ5BnwIrcrOo3IwqLTXcxqiA/exec",
  TRACK_SOURCES: true,

  // 이미지 탐색 규칙
  MAX_ITEMS: 60,
  MAX_SUB_IMAGES: 6,
  EXT: "jpg",

  // 기본 사이즈 및 품번별 개별 사이즈
  DEFAULT_SIZE: "S / M",
  SIZE_OVERRIDES: {
    // 예: A1: "FREE",
  },

  // 품절 및 신상품 품번 목록
  SOLD_OUT: [
    // 예: "A2", "B1"
  ],
  NEW_ITEMS: [
    // 예: "A1", "C1"
  ],

  // 카테고리 탭 구성
  CATEGORIES: [
    { id: "all", includeAllFolders: true },
    { id: "A_short", prefix: "A", folder: "A_short" },
    { id: "B_long", prefix: "B", folder: "B_long" },
    { id: "C_set_top", prefix: "C", folder: "C_set_top" },
    { id: "D_pants", prefix: "D", folder: "D_pants" }
  ],

  // 다국어 문구 설정
  LANGUAGES: {
    ko: {
      label: "한국어",
      pageTitle: "Min Live — 상품 카탈로그",
      title: "Min Live",
      count: "총 {n}개 상품",
      loading: "불러오는 중...",
      loadingText: "상품 불러오는 중...",
      empty: "등록된 상품이 없습니다.",
      themeToggle: "테마 전환",
      itemTitle: "{n}",
      sizeBadge: "{size}",
      soldOutBadge: "품절",
      newBadge: "NEW",
      fbBtn: "페이스북 메시지로 주문 문의하기",
      soldOutFbBtn: "재입고 문의하기",
      tiktokCopyBtn: "상품번호 {n} 복사하기",
      tiktokCopiedBtn: "복사 완료! 메시지에 붙여넣기 하세요",
      fbGuidePrefix: "페이스북",
      tiktokHighlight: "틱톡 메세지",
      contactGuide: "{contact} 또는 {tiktok}로 문의 주세요.",
      msgText: "안녕하세요! {n}번 상품 문의드립니다.",
      zoomIn: "확대",
      zoomOut: "축소",
      zoomReset: "원래 크기로",
      zoomPercent: "{n}%",
      expandImg: "전체화면",
      shrinkImg: "축소 보기",
      shrinkIcon: "↙",
      closeModal: "닫기",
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
      pageTitle: "Min Live — แคตตาล็อกสินค้า",
      title: "Min Live",
      count: "ทั้งหมด {n} รายการ",
      loading: "กำลังโหลด...",
      loadingText: "กำลังโหลดสินค้า...",
      empty: "ยังไม่มีรายการสินค้า",
      themeToggle: "เปลี่ยนธีม",
      itemTitle: "{n}",
      sizeBadge: "{size}",
      soldOutBadge: "สินค้าหมด",
      newBadge: "NEW",
      fbBtn: "ทักแชทสั่งซื้อทาง Facebook",
      soldOutFbBtn: "สอบถามสินค้าเข้าเพิ่ม",
      tiktokCopyBtn: "คัดลอกรหัส {n}",
      tiktokCopiedBtn: "คัดลอกแล้ว! วางในแชทได้เลย",
      fbGuidePrefix: "Facebook",
      tiktokHighlight: "ข้อความ TikTok",
      contactGuide: "สอบถามได้ที่ {contact} หรือ {tiktok} ค่ะ",
      msgText: "สวัสดีค่ะ สนใจสินค้ารหัส {n} ค่ะ",
      zoomIn: "ขยาย",
      zoomOut: "ย่อ",
      zoomReset: "ขนาดปกติ",
      zoomPercent: "{n}%",
      expandImg: "เต็มจอ",
      shrinkImg: "ย่อหน้าจอ",
      shrinkIcon: "↙",
      closeModal: "ปิด",
      categoryLabels: {
        all: "ทั้งหมด",
        A_short: "เดรสสั้น",
        B_long: "เดรสยาว",
        C_set_top: "เซ็ต & เสื้อ",
        D_pants: "กางเกง & เซ็ต"
      }
    },
    en: {
      label: "EN",
      pageTitle: "Min Live — Product Catalog",
      title: "Min Live",
      count: "{n} items",
      loading: "Loading...",
      loadingText: "Loading items...",
      empty: "No items available.",
      themeToggle: "Toggle theme",
      itemTitle: "{n}",
      sizeBadge: "{size}",
      soldOutBadge: "SOLD OUT",
      newBadge: "NEW",
      fbBtn: "Inquire via Facebook Message",
      soldOutFbBtn: "Inquire Restock",
      tiktokCopyBtn: "Copy Item Code {n}",
      tiktokCopiedBtn: "Copied! Paste it in chat",
      fbGuidePrefix: "Facebook",
      tiktokHighlight: "TikTok Message",
      contactGuide: "Please inquire via {contact} or {tiktok}.",
      msgText: "Hi! I'd like to inquire about item {n}.",
      zoomIn: "Zoom in",
      zoomOut: "Zoom out",
      zoomReset: "Reset zoom",
      zoomPercent: "{n}%",
      expandImg: "Fullscreen",
      shrinkImg: "Exit fullscreen",
      shrinkIcon: "↙",
      closeModal: "Close",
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
