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

  // 메뉴 배열: prefix("1", "2", "3"...)를 넣으면 화면/주문문구에 "1.1", "2.1", "3.1" 형태로 표시됨
  // 실제 폴더 안 이미지 파일명은 기존처럼 1_1.jpg, 2_1.jpg 그대로 사용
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
      folder: "img_1_숏드레스",
      prefix: "1",
      label: {
        th: "เดรสสั้น",
        en: "Short Dress",
        ko: "숏드레스"
      }
    },
    {
      id: "img_2_long",
      folder: "img_2_롱드레스",
      prefix: "2",
      label: {
        th: "เดรสยาว",
        en: "Long Dress",
        ko: "롱드레스"
      }
    },
    {
      id: "img_3_set_top",
      folder: "img_3_투피스탑",
      prefix: "3",
      label: {
        th: "เซ็ต & เสื้อ",
        en: "Set & Tops",
        ko: "투피스 & 탑"
      }
    }
  ],

  LANGUAGES: {
    th: {
      label: "ไทย",
      title: "TodayPick",
      loading: "กำลังโหลด...",
      count: "ทั้งหมด {n} รายการ",
      empty: "ยังไม่มีสินค้าในขณะนี้",
      itemTitle: "{n}",
      fbBtn: "สอบถามผ่าน Facebook",
      tiktokCopyBtn: "คัดลอกข้อความสินค้า {n}",
      tiktokCopiedBtn: "กรุณาส่งข้อความผ่าน Facebook {contact} หรือทาง TikTok",
      contactGuide: "ติดต่อ Facebook {contact} หรือ{tiktok}",
      tiktokHighlight: "ส่งข้อความใน TikTok",
      msgText: "สนใจสินค้า {n} ค่ะ\nสี / ไซส์ : "
    },
    en: {
      label: "EN",
      title: "TodayPick",
      loading: "Loading...",
      count: "{n} items",
      empty: "No items available yet.",
      itemTitle: "{n}",
      fbBtn: "Inquire via Facebook",
      tiktokCopyBtn: "Copy Item {n} Text",
      tiktokCopiedBtn: "Please message Facebook {contact} or DM on TikTok.",
      contactGuide: "Contact Facebook {contact} or {tiktok}",
      tiktokHighlight: "DM on TikTok",
      msgText: "Hi! Interested in Item {n}.\nColor / Size : "
    },
    ko: {
      label: "한국어",
      title: "오늘의픽",
      loading: "불러오는 중...",
      count: "총 {n}개 상품",
      empty: "등록된 상품이 없습니다.",
      itemTitle: "{n}",
      fbBtn: "Facebook으로 문의하기",
      tiktokCopyBtn: "{n}번 상품문구 복사하기",
      tiktokCopiedBtn: "페이스북 {contact} 또는 틱톡 메세지로 문의해주세요.",
      contactGuide: "페이스북 {contact} 또는 {tiktok}로 문의",
      tiktokHighlight: "틱톡 메세지",
      msgText: "상품 {n} 문의합니다.\n색상 / 사이즈 : "
    }
  }
};