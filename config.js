window.LOOKBOOK_CONFIG = {
  DEFAULT_FB_ID: "61584628935517",
  FB_PAGE_NAME: "TodayPick",
  FB_CONTACT_NAME: "MJ Min",
  DEFAULT_LANG: "th",
  MAX_ITEMS: 60,
  MAX_SUB_IMAGES: 6,
  EXT: "jpg",
  // 기본값은 false로 두고, index.html에서 틱톡 제외 환경일 때만 true로 적용
  USE_MESSENGER: false,

  // 일시품절 / 신상품 상품 코드 목록 (예: ["A2", "B1", "D1"])
  // 같은 코드가 둘 다 있으면 SOLD_OUT이 우선 적용됨
  SOLD_OUT: [],
  NEW_ITEMS: [],

  // 메뉴 배열: prefix("A", "B", "C", "D"...)를 넣으면 화면/주문문구에 "A1", "B1", "C1", "D1" 형태로 표시됨
  // 폴더 안 이미지 파일명은 A1_1.jpg, B1_1.jpg, C1_1.jpg, D1_1.jpg 형태로 사용
  CATEGORIES: [
    {
      id: "all",
      folder: null,
      includeAllFolders: true,
      label: {
        th: "ทั้งหมด",
        en: "All",
        ko: "전체"
      }
    },
    {
      id: "img_1_short",
      folder: "A_숏드레스",
      prefix: "A",
      label: {
        th: "เดรสสั้น",
        en: "Short Dress",
        ko: "숏드레스"
      }
    },
    {
      id: "img_2_long",
      folder: "B_롱드레스",
      prefix: "B",
      label: {
        th: "เดรสยาว",
        en: "Long Dress",
        ko: "롱드레스"
      }
    },
    {
      id: "img_3_set_top",
      folder: "C_투피스탑",
      prefix: "C",
      label: {
        th: "เซ็ต & เสื้อ",
        en: "Set & Tops",
        ko: "투피스 & 탑"
      }
    },
    {
      id: "img_4_pants",
      folder: "D_팬츠세트",
      prefix: "D",
      label: {
        th: "กางเกง & เซ็ต",
        en: "Pants & Sets",
        ko: "팬츠 & 세트"
      }
    }
  ],

  LANGUAGES: {
    th: {
      label: "ไทย",
      pageTitle: "TodayPick LIVE LOOKBOOK",
      title: "TodayPick",
      loading: "กำลังโหลด...",
      count: "ทั้งหมด {n} รายการ",
      empty: "ยังไม่มีสินค้าในขณะนี้",
      itemTitle: "{n}",
      soldOutBadge: "หมดชั่วคราว",
      newBadge: "NEW",
      fbBtn: "สอบถามผ่าน Facebook",
      soldOutFbBtn: "สอบถามสินค้าหมดชั่วคราวผ่าน Facebook",
      tiktokCopyBtn: "คัดลอกข้อความสินค้า {n}",
      tiktokCopiedBtn: "กรุณาส่งข้อความผ่าน Facebook {contact} หรือทาง TikTok",
      contactGuide: "ติดต่อ Facebook {contact} หรือ{tiktok}",
      tiktokHighlight: "ส่งข้อความใน TikTok",
      msgText: "สนใจสินค้า {n} ค่ะ\nสี / ไซส์ : ",
      themeToggle: "สลับโหมดมืด / สว่าง",
      zoomIn: "ซูมเข้า",
      zoomOut: "ซูมออก",
      zoomReset: "รีเซ็ตการซูม",
      zoomPercent: "{n}%",
      expandImg: "ขยายเต็มจอ",
      shrinkImg: "กลับไปหน้ารายละเอียด",
      shrinkIcon: "↙",
      closeModal: "ปิด"
    },
    en: {
      label: "EN",
      pageTitle: "TodayPick LIVE LOOKBOOK",
      title: "TodayPick",
      loading: "Loading...",
      count: "{n} items",
      empty: "No items available yet.",
      itemTitle: "{n}",
      soldOutBadge: "TEMP SOLD OUT",
      newBadge: "NEW",
      fbBtn: "Inquire via Facebook",
      soldOutFbBtn: "Inquire Temp Sold Out via Facebook",
      tiktokCopyBtn: "Copy Item {n} Text",
      tiktokCopiedBtn: "Please message Facebook {contact} or DM on TikTok.",
      contactGuide: "Contact Facebook {contact} or {tiktok}",
      tiktokHighlight: "DM on TikTok",
      msgText: "Hi! Interested in Item {n}.\nColor / Size : ",
      themeToggle: "Dark / Light mode",
      zoomIn: "Zoom in",
      zoomOut: "Zoom out",
      zoomReset: "Reset zoom",
      zoomPercent: "{n}%",
      expandImg: "Expand image",
      shrinkImg: "Back to detail",
      shrinkIcon: "↙",
      closeModal: "Close"
    },
    ko: {
      label: "한국어",
      pageTitle: "오늘의픽 라이브 룩북",
      title: "오늘의픽",
      loading: "불러오는 중...",
      count: "총 {n}개 상품",
      empty: "등록된 상품이 없습니다.",
      itemTitle: "{n}",
      soldOutBadge: "일시품절",
      newBadge: "NEW",
      fbBtn: "Facebook으로 문의하기",
      soldOutFbBtn: "일시품절 상품 Facebook 문의하기",
      tiktokCopyBtn: "{n}번 상품문구 복사하기",
      tiktokCopiedBtn: "페이스북 {contact} 또는 틱톡 메세지로 문의해주세요.",
      contactGuide: "페이스북 {contact} 또는 {tiktok}로 문의",
      tiktokHighlight: "틱톡 메세지",
      msgText: "상품 {n} 문의합니다.\n색상 / 사이즈 : ",
      themeToggle: "다크 / 라이트 모드",
      zoomIn: "확대",
      zoomOut: "축소",
      zoomReset: "확대 초기화",
      zoomPercent: "{n}%",
      expandImg: "전체화면 확대",
      shrinkImg: "상세보기로 돌아가기",
      shrinkIcon: "↙",
      closeModal: "닫기"
    }
  }
};