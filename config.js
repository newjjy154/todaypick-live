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

  LANGUAGES: {
    th: {
      label: "ไทย",
      title: "TodayPick ไลฟ์ลุคบุ๊ก",
      loading: "กำลังโหลด...",
      count: "ทั้งหมด {n} รายการ",
      empty: "ยังไม่มีสินค้าในขณะนี้",
      itemTitle: "สินค้า #{n}",
      fbBtn: "สอบถามผ่าน Facebook",
      tiktokCopyBtn: "คัดลอกข้อความสั่งซื้อ #{n}",
      tiktokCopiedBtn: "✓ คัดลอกแล้ว! กรุณาส่งข้อความผ่าน Facebook {contact} หรือทาง TikTok",
      contactGuide: "ติดต่อ Facebook {contact} หรือ{tiktok}",
      tiktokHighlight: "ส่งข้อความใน TikTok",
      msgText: "สนใจสินค้า #{n} ค่ะ\nสี / ไซส์ : "
    },
    en: {
      label: "EN",
      title: "TodayPick LIVE LOOKBOOK",
      loading: "Loading...",
      count: "{n} items",
      empty: "No items available yet.",
      itemTitle: "Item #{n}",
      fbBtn: "Inquire via Facebook",
      tiktokCopyBtn: "Copy Order Text for #{n}",
      tiktokCopiedBtn: "✓ Copied! Please message Facebook {contact} or DM on TikTok.",
      contactGuide: "Contact Facebook {contact} or {tiktok}",
      tiktokHighlight: "DM on TikTok",
      msgText: "Hi! Interested in Item #{n}.\nColor / Size : "
    },
    ko: {
      label: "한국어",
      title: "TodayPick 라이브 룩북",
      loading: "불러오는 중...",
      count: "총 {n}개 상품",
      empty: "등록된 상품이 없습니다.",
      itemTitle: "상품 #{n}",
      fbBtn: "Facebook으로 문의하기",
      tiktokCopyBtn: "상품 #{n} 주문 문구 복사",
      tiktokCopiedBtn: "✓ 복사 완료! 페이스북 {contact} 또는 틱톡 메세지로 문의해주세요.",
      contactGuide: "페이스북 {contact} 또는 {tiktok}로 문의",
      tiktokHighlight: "틱톡 메세지",
      msgText: "상품 #{n} 문의합니다.\n색상 / 사이즈 : "
    }
  }
};