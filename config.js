// 오늘의픽 라이브 방송용 룩북 설정 파일이야.
// 상품 품절/신상 표시, 메뉴 이름, 안내 문구 같은 걸 여기서 편하게 바꿀 수 있어.
// 수정한 뒤에는 꼭 저장(Ctrl+S)하고 화면을 새로고침(Ctrl+F5)해 줘.
window.LOOKBOOK_CONFIG = {
  // [연락처 및 기본 설정]
  DEFAULT_FB_ID: "61584628935517", // 문의하기 버튼 눌렀을 때 연결할 페이스북 페이지/계정 번호
  FB_PAGE_NAME: "TodayPick",       // 위 번호가 없을 때 쓸 페이스북 주소 이름
  FB_CONTACT_NAME: "MJ Min",       // 화면 안내 문구에 표시될 담당자 이름
  DEFAULT_LANG: "th",              // 처음 들어왔을 때 기본으로 보여줄 언어 ("th" 태국어, "en" 영어, "ko" 한국어)

  // [사진 찾기 설정]
  MAX_ITEMS: 60,                   // 카테고리별 최대 상품 번호 (예: 60이면 1번~60번까지 찾음)
  MAX_SUB_IMAGES: 6,               // 상품 하나당 상세 화면에서 추가로 보여줄 사진 최대 장수 (_2 ~ _6)
  EXT: "jpg",                      // 사진 파일 확장자 ("jpg", "png" 등)
  USE_MESSENGER: true,            // 메신저 연결 옵션 (기본값 false, 화면에서 환경에 맞춰 자동 처리)

  // [품절 / 신상 표시] — 방송 중에 여기 코드만 적으면 배지가 떠 (예: ["A2", "B1"])
  // 같은 상품이 둘 다 들어가면 품절이 먼저 적용돼.
  SOLD_OUT: [],                    // 일시품절 상품 코드 목록
  NEW_ITEMS: ["A5","A6"],                   // 신상품 배지 달 상품 코드 목록

  // [메뉴 및 사진 폴더 연결]
  // id는 ./img/ 아래 폴더 이름과 똑같아야 해. (예: A_short -> ./img/A_short/A1_1.jpg)
  CATEGORIES: [
    { id: "all", includeAllFolders: true }, // 전체 보기 탭
    { id: "A_short", prefix: "A" },
    { id: "B_long", prefix: "B" },
    { id: "C_set_top", prefix: "C" },
    { id: "D_pants", prefix: "D" }
  ],

  // [언어별 화면 문구] — {n}, {contact}, {tiktok}은 자동으로 바뀌니까 지우지 마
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
      closeModal: "Close",
      categoryLabels: {
        all: "All",
        A_short: "Short Dress",
        B_long: "Long Dress",
        C_set_top: "Set & Tops",
        D_pants: "Pants & Sets"
      }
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