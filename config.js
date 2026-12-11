// =========================================================================
// [오늘의픽 라이브 룩북 설정 파일]
// - index.html을 건드리지 않고 이 파일(config.js)만 수정하면 됩니다.
// - LANGUAGES 아래에 새 언어 블록(예: vi, ja, zh 등)을 복사해서 추가하면
//   상단 언어 전환 버튼이 자동으로 늘어납니다.
// =========================================================================

window.LOOKBOOK_CONFIG = {
  // 1. 기본 페이스북 ID 또는 페이지 슬러그 (예: "todaypick.official" 또는 숫자 ID)
  //    * 접속 URL 뒤에 ?fb=새아이디 를 붙여도 코드 수정 없이 즉시 바뀝니다.
  DEFAULT_FB_ID: "61584628935517",

  // 2. 페이스북 연결 방식
  //    true  = 메신저 바로 열기 (https://m.me/아이디?text=문의문구)
  //    false = 페이스북 프로필/페이지 열기 (https://www.facebook.com/아이디)
  USE_MESSENGER: false,

  // 3. 기본 시작 언어 코드 (아래 LANGUAGES에 등록된 키 중 하나)
  DEFAULT_LANG: "th",

  // 4. 이미지 스캔 설정 (img/1_1.jpg ~ img/60_6.jpg)
  MAX_ITEMS: 60,
  MAX_SUB_IMAGES: 6,
  EXT: "jpg",

  // 5. 동적 언어팩 (원하는 언어를 아래 형식대로 계속 추가 가능)
  LANGUAGES: {
    th: {
      label: "ไทย",
      title: "TodayPick ไลฟ์ลุคบุ๊ก",
      loading: "กำลังโหลด...",
      count: "ทั้งหมด {n} รายการ",
      empty: "ยังไม่มีรูปภาพสินค้า (ตรวจสอบ img/1_1.jpg)",
      itemTitle: "สินค้า #{n}",
      fbBtn: "สอบถามผ่าน Facebook",
      fbHint: "บัญชีที่เชื่อมต่อ: {id}",
      msgText: "สนใจสอบถามสินค้า #{n} ค่ะ"
    },
    ko: {
      label: "한국어",
      title: "오늘의픽 LIVE LOOKBOOK",
      loading: "로딩 중...",
      count: "총 {n}개 상품",
      empty: "등록된 상품 이미지가 없습니다. (img/1_1.jpg 확인)",
      itemTitle: "상품 #{n}",
      fbBtn: "Facebook 문의하기",
      fbHint: "연결 계정: {id}",
      msgText: "상품 #{n} 문의드립니다"
    },
    en: {
      label: "EN",
      title: "TodayPick LIVE LOOKBOOK",
      loading: "Loading...",
      count: "{n} Items",
      empty: "No product images found. (Check img/1_1.jpg)",
      itemTitle: "Item #{n}",
      fbBtn: "Inquire on Facebook",
      fbHint: "Connected ID: {id}",
      msgText: "Hi, I'd like to ask about Item #{n}"
    }

    // [새 언어 추가 예시 - 주석 해제 후 사용하면 상단 버튼에 자동 추가됨]
    /*
    ,vi: {
      label: "Tiếng Việt",
      title: "TodayPick LIVE LOOKBOOK",
      loading: "Đang tải...",
      count: "Tổng {n} sản phẩm",
      empty: "Chưa có hình ảnh sản phẩm (kiểm tra img/1_1.jpg)",
      itemTitle: "Sản phẩm #{n}",
      fbBtn: "Liên hệ qua Facebook",
      fbHint: "Tài khoản: {id}",
      msgText: "Tôi muốn hỏi về sản phẩm #{n}"
    }
    */
  }
};
