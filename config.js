window.LOOKBOOK_CONFIG = {
  DEFAULT_FB_ID: "61584628935517",
  DEFAULT_LANG: "th",
  MAX_ITEMS: 60,
  MAX_SUB_IMAGES: 6,
  EXT: "jpg",
  USE_MESSENGER: true,
  // 1번: "direct_messages_t" (facebook.com/messages/t/페이지ID)
  // 3번: "external_guide" (틱톡 감지 시 문구 자동 복사 + 외부 브라우저 안내)
  LINK_MODE: "direct_messages_t",

  LANGUAGES: {
    th: {
      label: "ไทย",
      title: "TodayPick ไลฟ์ลุคบุ๊ก",
      loading: "กำลังโหลด...",
      count: "ทั้งหมด {n} รายการ",
      empty: "ยังไม่มีสินค้าในขณะนี้",
      itemTitle: "สินค้า #{n}",
      fbBtn: "สอบถามผ่าน Facebook",
      fbHint: "บัญชีที่เชื่อมต่อ: {id}",
      msgText: "สนใจสินค้าหมายเลข #{n} ค่ะ"
    },
    ko: {
      label: "한국어",
      title: "TodayPick 라이브 룩북",
      loading: "불러오는 중...",
      count: "총 {n}개 상품",
      empty: "등록된 상품이 없습니다.",
      itemTitle: "상품 #{n}",
      fbBtn: "Facebook으로 문의하기",
      fbHint: "연결된 계정: {id}",
      msgText: "상품 #{n} 문의합니다."
    },
    en: {
      label: "EN",
      title: "TodayPick LIVE LOOKBOOK",
      loading: "Loading...",
      count: "{n} items",
      empty: "No items available yet.",
      itemTitle: "Item #{n}",
      fbBtn: "Inquire via Facebook",
      fbHint: "Connected ID: {id}",
      msgText: "Hi! I'd like to inquire about Item #{n}."
    }
  }
};