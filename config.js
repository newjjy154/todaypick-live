window.LOOKBOOK_CONFIG = {
  // [기본 언어 설정] 최초 접속 시 파라미터·브라우저 언어가 없을 때 적용할 기본 언어 ("ko", "en", "th")
  DEFAULT_LANG: "ko",

  // [외부 문의 채널 및 담당자 ID] 링크(facebook.com/ID)와 안내 문구 표기에 공통 사용
  DEFAULT_FB_ID: "mjmingoo",

  // [브랜드 표기] 카탈로그 내 안내 문구에 노출되는 페이지명
  FB_PAGE_NAME: "TodayPick",

  // [링크 미리보기(OG) 설정] 카카오톡·메신저 공유 시 노출되는 제목·설명·이미지(./img/ 영문 jpg)
  OG_TITLE: "TodayPick — Fashion Product Catalog",
  OG_DESCRIPTION: "TodayPick Apparel & Fashion Lookbook Catalog",
  OG_IMAGE: "./img/og-preview.jpg",
  OG_URL: "",

  // [접속 및 상품 조회 로그 웹훅] 구글 Apps Script 웹 앱 URL 입력 (비워 두면 기록 안 함)
  TRACK_WEBHOOK_URL: "https://script.google.com/macros/s/AKfycbzewC-S-4d5hfbBYTFlI6UsAsd2BjVlj6AHhUgEBKpw5q7ADMPNC787ehdiwGz51WuiYQ/exec",

  // [상품 번호 탐색 한도] 각 카테고리에서 스캔할 최대 순번 (예: 60 설정 시 1번~60번 상품까지 자동 탐색)
  MAX_ITEMS: 60,

  // [상세 컷 탐색 한도] 상품 1개당 불러올 추가 컷 최대 개수 (예: A1_1.jpg ~ A1_6.jpg)
  MAX_SUB_IMAGES: 6,

  // [이미지 파일 포맷] 룩북 상품 이미지 확장자 ("jpg", "png", "webp" 등 실제 업로드 파일과 통일)
  EXT: "jpg",

  // [품절 관리] 품절 처리할 상품 코드 배열 (예: ["A2", "B5"] — 그리드 딤 처리 및 품절 배지 노출)
  SOLD_OUT: [],

  // [신상 관리] 신상 강조 배지를 노출할 상품 코드 배열 (예: ["A1", "A3"] — NEW 배지 노출)
  NEW_ITEMS: [],

  // [카테고리 및 폴더 매핑]
  // id: 카테고리 식별자 / folder: ./img/ 하위 폴더명 / prefix: 상품 코드 접두사(A, B, C, D)
  CATEGORIES: [
    { id: "all", includeAllFolders: true },              // 전체 상품 통합 탭 (하위 폴더 전체 취합)
    { id: "A_short", folder: "A_short", prefix: "A" },    // 숏드레스 카테고리 (./img/A_short, A1~)
    { id: "B_long", folder: "B_long", prefix: "B" },      // 롱드레스 카테고리 (./img/B_long, B1~)
    { id: "C_set_top", folder: "C_set_top", prefix: "C" },// 투피스·탑 카테고리 (./img/C_set_top, C1~)
    { id: "D_pants", folder: "D_pants", prefix: "D" }     // 팬츠·세트 카테고리 (./img/D_pants, D1~)
  ],

  // [다국어 UI 및 문의 문구 설정] {n}: 상품 코드 치환, {contact}: DEFAULT_FB_ID 치환
  LANGUAGES: {
    th: {
      label: "ไทย",
      pageTitle: "TodayPick — แคตตาล็อกสินค้าแฟชั่น",
      title: "TodayPick",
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
      msgText: "สอบถามรหัสสินค้า {n} ค่ะ/ครับ (ไซส์: )",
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
      pageTitle: "TodayPick — Product Catalog",
      title: "TodayPick",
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
      msgText: "Hi, I'd like to ask about item {n}. (Size: )",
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
      pageTitle: "TodayPick — 상품 카탈로그",
      title: "TodayPick",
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
      msgText: "{n}번 상품 문의드립니다. (사이즈: )",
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