window.LOOKBOOK_CONFIG = {
  DEFAULT_LANG: "ko",
  DEFAULT_FB_ID: "61586971110333",
  FB_PAGE_NAME: "오늘의픽",
  FB_CONTACT_NAME: "MJ Min",
  MAX_ITEMS: 60,
  MAX_SUB_IMAGES: 6,
  EXT: "jpg",

  // 품절 상품 코드 (예: ["A2", "B5"])
  SOLD_OUT: [],

  // 신상 상품 코드 (예: ["A1", "A3"])
  NEW_ITEMS: [],

  CATEGORIES: [
    { id: "all", includeAllFolders: true },
    { id: "A_short", folder: "A_short", prefix: "A" },
    { id: "B_long", folder: "B_long", prefix: "B" },
    { id: "C_set_top", folder: "C_set_top", prefix: "C" },
    { id: "D_pants", folder: "D_pants", prefix: "D" }
  ],

  LANGUAGES: {
    th: {
      label: "ไทย",
      pageTitle: "วันนี้เลือกอะไรดี — แคตตาล็อกสินค้า",
      title: "วันนี้เลือกอะไรดี",
      count: "ทั้งหมด {n} รายการ",
      loading: "กำลังโหลด...",
      empty: "ยังไม่มีรูปภาพในหมวดหมู่นี้",
      itemTitle: "{n}",
      newBadge: "NEW",
      soldOutBadge: "SOLD OUT",
      fbBtn: "สอบถามทาง Facebook",
      soldOutFbBtn: "สินค้าหมด — สอบถามทาง Facebook",
      tiktokCopyBtn: "คัดลอกข้อความสินค้า {n}",
      tiktokCopiedBtn: "คัดลอกข้อความสินค้า {n} แล้ว",
      msgText: "สอบถามรหัสสินค้า {n} ค่ะ/ครับ",
      contactGuide: "เฟซบุ๊ก {contact} หรือ {tiktok}",
      tiktokHighlight: "ข้อความ TikTok",
      themeToggle: "สลับธีมมืด/สว่าง",
      zoomIn: "ซูมเข้า",
      zoomOut: "ซูมออก",
      zoomReset: "รีเซ็ตการซูม",
      zoomPercent: "{n}%",
      expandImg: "ขยายเต็มจอ",
      shrinkImg: "ย่อกลับ",
      shrinkIcon: "↙",
      closeModal: "ปิด",
      categoryLabels: {
        all: "ทั้งหมด",
        A_short: "มินิเดรส",
        B_long: "แม็กซี่เดรส",
        C_set_top: "เซตและเสื้อ",
        D_pants: "กางเกงและเซต"
      }
    },

    en: {
      label: "EN",
      pageTitle: "Today's Pick — Product Catalog",
      title: "Today's Pick",
      count: "{n} items total",
      loading: "Loading...",
      empty: "No photos in this category yet.",
      itemTitle: "{n}",
      newBadge: "NEW",
      soldOutBadge: "SOLD OUT",
      fbBtn: "Inquire on Facebook",
      soldOutFbBtn: "Sold Out — Inquire on Facebook",
      tiktokCopyBtn: "Copy {n} Inquiry Text",
      tiktokCopiedBtn: "{n} Inquiry Text Copied",
      msgText: "Hi, I'd like to ask about item {n}.",
      contactGuide: "Facebook {contact} or {tiktok}",
      tiktokHighlight: "TikTok Message",
      themeToggle: "Toggle dark/light theme",
      zoomIn: "Zoom in",
      zoomOut: "Zoom out",
      zoomReset: "Reset zoom",
      zoomPercent: "{n}%",
      expandImg: "Expand fullscreen",
      shrinkImg: "Exit fullscreen",
      shrinkIcon: "↙",
      closeModal: "Close",
      categoryLabels: {
        all: "All",
        A_short: "Short Dress",
        B_long: "Long Dress",
        C_set_top: "Sets & Tops",
        D_pants: "Pants & Sets"
      }
    },

    ko: {
      label: "한국어",
      pageTitle: "오늘의픽 — 상품 카탈로그",
      title: "오늘의픽",
      count: "총 {n}개 상품",
      loading: "불러오는 중...",
      empty: "이 카테고리에 등록된 사진이 없습니다.",
      itemTitle: "{n}",
      newBadge: "NEW",
      soldOutBadge: "품절",
      fbBtn: "Facebook으로 문의하기",
      soldOutFbBtn: "품절 — Facebook으로 문의하기",
      tiktokCopyBtn: "{n} 상품 문의 문구복사",
      tiktokCopiedBtn: "{n} 상품 문의 문구복사 완료",
      msgText: "{n}번 상품 문의드립니다.",
      contactGuide: "페이스북 {contact} 또는 {tiktok}",
      tiktokHighlight: "틱톡 메세지",
      themeToggle: "다크/라이트 모드 전환",
      zoomIn: "확대",
      zoomOut: "축소",
      zoomReset: "배율 초기화",
      zoomPercent: "{n}%",
      expandImg: "전체화면 보기",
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
    }
  }
};