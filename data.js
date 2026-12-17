const portfolioData = {
  "featured": [
    "younman",
    "gakdo",
    "skinmbti",
    "glygofit"
  ],
  "archive": [
    "ground",
    "gold2tree",
    "venturemate",
    "consent",
    "bravefilm"
  ],
  "projects": {
    "younman": {
      "title": "윤맨",
      "english": "YOUNMAN",
      "category": "service",
      "categoryLabel": "피트니스 예약 서비스",
      "period": "서비스 개발 및 운영",
      "role": "웹서비스 개발 · 인프라 구성 · 고객 응대",
      "summary": "센터별 독립 공간에서 예약과 회원 관리를 이어가는 피트니스 SaaS",
      "lead": "피트니스 센터가 수업 예약, 출석, 회원과 이용권을 한곳에서 관리할 수 있도록 만든 구독형 서비스입니다. 가입부터 센터 개설, 실제 운영까지 이어지는 흐름을 개발했습니다.",
      "stack": [
        "PHP",
        "JavaScript",
        "그누보드",
        "AWS EC2",
        "RDS",
        "Lambda",
        "DynamoDB"
      ],
      "context": "센터마다 별도의 회원과 예약 데이터를 관리하면서, 가입한 센터가 자신의 전용 공간을 사용할 수 있는 구조가 필요했습니다.",
      "contribution": "센터별 데이터베이스와 서브도메인 생성, 휴대폰 인증, 예약·출석·이용권 기능을 개발하고 서비스 운영과 고객 문의를 함께 다뤘습니다.",
      "features": [
        {
          "title": "가입과 센터 개설의 연결",
          "text": "휴대폰 인증과 정보 입력을 마치면 센터별 데이터베이스와 전용 서브도메인을 생성합니다. 접속한 도메인에 맞는 센터 DB를 연결해 화면을 제공합니다."
        },
        {
          "title": "서버와 인증 처리의 분리",
          "text": "가입 서버와 센터 페이지 서버를 별도 EC2로 구성하고, 센터별 DB는 RDS에서 관리했습니다. 인증번호 생성·발송·검증은 Lambda, DynamoDB, Naver Cloud SMS를 연결했습니다."
        },
        {
          "title": "운영 설정이 반영되는 예약",
          "text": "예약 설정에서 지정한 요일과 수업 정보를 달력과 예약 목록에 반영했습니다. 회원은 자신의 이름과 회원번호로 로그인해 예약과 서비스 이용 내역을 확인합니다."
        },
        {
          "title": "출석과 서비스 관리",
          "text": "태블릿에서 회원번호를 입력해 출석을 기록하고, 출석 현황과 이력을 조회하도록 구성했습니다. 센터가 등록한 서비스를 회원에게 부여해 이용권을 관리합니다."
        }
      ],
      "flowTitle": "센터 개설 흐름",
      "flow": [
        {
          "title": "가입·인증",
          "text": "Lambda · DynamoDB · SMS"
        },
        {
          "title": "센터 공간 생성",
          "text": "전용 DB · 서브도메인"
        },
        {
          "title": "센터 운영",
          "text": "예약 · 출석 · 회원 관리"
        }
      ],
      "media": "younman",
      "cover": "assets/younman-settings.webp",
      "coverAlt": "윤맨의 요일별 수업과 예약 시간 설정 화면",
      "gallery": [
        {
          "src": "assets/younman-settings.webp",
          "caption": "요일과 수업 시간에 맞춘 예약 설정"
        },
        {
          "src": "assets/younman-reservations.webp",
          "caption": "월간 달력과 선택한 날짜의 예약 목록"
        },
        {
          "src": "assets/younman-services.webp",
          "caption": "센터에서 제공하는 서비스와 이용권 관리"
        },
        {
          "src": "assets/younman-signup.webp",
          "caption": "센터 정보 입력과 휴대폰 인증을 포함한 가입 화면"
        }
      ],
      "url": "https://younmanager.com"
    },
    "gakdo": {
      "title": "각자도생",
      "english": "GAKDO",
      "category": "service",
      "categoryLabel": "커뮤니티",
      "period": "커뮤니티 기능 개발",
      "role": "시세 플러그인 · 레벨 시스템 · 소셜 기능 개발",
      "summary": "시세 데이터와 사용자 간 관계를 연결한 암호화폐 커뮤니티",
      "lead": "그누보드 기반 커뮤니티에 거래소 시세, 포인트 기반 레벨, 팔로잉과 알림 기능을 확장했습니다. 외부 데이터를 수집하는 흐름과 사용자의 활동이 이어지는 기능을 함께 구성했습니다.",
      "stack": [
        "PHP",
        "JavaScript",
        "AJAX",
        "그누보드",
        "거래소 API",
        "M3Cron"
      ],
      "context": "거래소별 시세 정보를 커뮤니티에서 확인하고, 관심 있는 사용자의 새 글을 따라볼 수 있는 기능이 필요했습니다.",
      "contribution": "4종 거래소 API의 데이터를 수집·저장하는 시세 플러그인, 포인트 기반 레벨 클래스, AJAX 팔로우와 사용자별 알림 설정을 개발했습니다.",
      "features": [
        {
          "title": "거래소 데이터 수집과 등락 계산",
          "text": "M3Cron으로 1시간마다 4종 거래소 API의 시세를 수집하고 DB에 저장했습니다. 기존 데이터와 비교해 등락을 계산하고 그누보드 플러그인으로 연동했습니다."
        },
        {
          "title": "운영자가 조정하는 시세표",
          "text": "표시할 거래소와 코인을 선택하고, 드래그 앤 드롭으로 표시 순서를 바꾸도록 했습니다. KRW와 USD 표시 단위도 설정할 수 있습니다."
        },
        {
          "title": "재사용할 수 있는 레벨 로직",
          "text": "회원 포인트를 기준으로 레벨과 계급명, 아이콘을 연결했습니다. 현재 레벨, 다음 레벨까지 필요한 포인트 등 화면에서 사용하는 계산을 클래스 메서드로 구성했습니다."
        },
        {
          "title": "팔로잉과 개인화된 새 글 알림",
          "text": "AJAX 기반 팔로우·언팔로우와 팔로잉 게시글 목록을 구현했습니다. 팔로우한 사용자의 새 글 알림을 받고, 사용자별로 알림을 켜거나 끌 수 있게 했습니다."
        }
      ],
      "flowTitle": "시세 데이터 처리",
      "flow": [
        {
          "title": "거래소 API",
          "text": "4종 · 1시간 주기 수집"
        },
        {
          "title": "DB 저장·비교",
          "text": "기존 시세 대비 등락 계산"
        },
        {
          "title": "시세 플러그인",
          "text": "표시 항목·순서·단위 설정"
        }
      ],
      "media": "market",
      "cover": "assets/gakdo-market.webp",
      "coverAlt": "각자도생의 거래소별 코인 가격과 등락 조회 화면",
      "gallery": [
        {
          "src": "assets/gakdo-market.webp",
          "caption": "거래소별 가격과 등락을 보여주는 시세 플러그인"
        },
        {
          "src": "assets/gakdo-settings.webp",
          "caption": "표시 거래소와 코인, 순서를 관리하는 설정 화면"
        }
      ],
      "url": ""
    },
    "skinmbti": {
      "title": "SKIN MBTI",
      "english": "SKIN MBTI",
      "category": "commerce",
      "categoryLabel": "맞춤형 쇼핑몰",
      "period": "2024.02 – 2024.04",
      "role": "맞춤형 화장품 쇼핑몰 제작",
      "summary": "피부 타입 문답에서 결과와 상품 선택까지 이어지는 맞춤형 쇼핑몰",
      "lead": "사용자가 피부 관련 문항에 답하고 자신의 유형과 추천상품을 확인할 수 있는 화장품 쇼핑몰입니다. 진단 과정과 결과, 상품 상세 화면이 하나의 구매 흐름으로 이어지도록 구성했습니다.",
      "stack": [
        "PHP",
        "JavaScript",
        "jQuery",
        "영카트"
      ],
      "context": "일반적인 상품 목록에 더해, 사용자의 문답 결과에 맞는 제품을 안내하는 구매 흐름이 필요했습니다.",
      "contribution": "맞춤형 진단의 입력 화면과 결과 화면, 추천상품과 상품 상세를 연결하는 쇼핑몰을 제작했습니다.",
      "features": [
        {
          "title": "단계별 문답",
          "text": "안내와 동의, 나이·성별 입력, 피부 관련 문항을 단계별로 진행하는 화면을 구성했습니다."
        },
        {
          "title": "유형 결과와 추천상품",
          "text": "응답에 따른 피부 유형 설명과 추천상품을 결과 화면에 표시하고, 상품 상세로 이어지게 했습니다."
        },
        {
          "title": "상품 정보와 구매 연결",
          "text": "제품 이미지, 옵션, 가격, 구매 동작을 한 화면에 배치해 진단 이후의 상품 선택과 구매 흐름을 연결했습니다."
        }
      ],
      "flowTitle": "맞춤형 상품 탐색",
      "flow": [
        {
          "title": "문답 입력",
          "text": "기본 정보 · 피부 관련 질문"
        },
        {
          "title": "유형 결과",
          "text": "피부 타입 설명 · 추천상품"
        },
        {
          "title": "상품 선택",
          "text": "상세 정보 · 구매"
        }
      ],
      "media": "live",
      "cover": "assets/skin-product.webp",
      "coverAlt": "SKIN MBTI 맞춤형 화장품 상품 상세 화면",
      "gallery": [
        {
          "src": "assets/skin-product.webp",
          "caption": "진단 후 연결되는 화장품 상품 상세"
        },
        {
          "src": "assets/skin-questions.webp",
          "caption": "피부 타입을 알아보는 문답 화면"
        },
        {
          "src": "assets/skin-result.webp",
          "caption": "피부 유형 설명과 추천상품을 보여주는 결과 화면"
        }
      ],
      "url": "https://smbtilab.com/"
    },
    "glygofit": {
      "title": "글리고핏",
      "english": "GLYGOFIT",
      "category": "website",
      "categoryLabel": "기업 홈페이지",
      "period": "2025.02 – 2025.04",
      "role": "기업 홈페이지 제작",
      "summary": "브랜드의 제품을 소개하고 운영자가 콘텐츠를 관리하는 기업 홈페이지",
      "lead": "글리고핏과 제품 브랜드 담미당을 소개하는 기업 홈페이지입니다. 제품의 상세정보와 구매 링크를 제공하고, 운영자가 제품과 공지사항을 관리할 수 있는 화면으로 구성했습니다.",
      "stack": [
        "제품 정보 관리",
        "콘텐츠 편집",
        "공지사항",
        "온라인 문의"
      ],
      "stackLabel": "주요 구성",
      "context": "제품과 브랜드를 소개하는 방문자 화면과, 운영자가 콘텐츠를 직접 수정하는 관리 흐름이 함께 필요했습니다.",
      "contribution": "제품 정보 관리, 공지 작성, 문의내역 확인 기능을 갖춘 기업 홈페이지를 제작했습니다.",
      "features": [
        {
          "title": "제품 소개와 구매 연결",
          "text": "제품 분류, 제품명과 부제목, 상세정보, 구매 페이지 링크를 연결했습니다. 준비중 상태의 제품을 표시하는 흐름도 포함합니다."
        },
        {
          "title": "관리자가 편집하는 제품 콘텐츠",
          "text": "항목별 상세정보, 본문, 이미지를 입력하는 관리 화면을 구성했습니다. 입력 내용이 방문자가 보는 제품 상세에 반영됩니다."
        },
        {
          "title": "공지와 문의 운영",
          "text": "공지사항 작성과 온라인 문의내역 확인, 분류와 처리상태를 기준으로 관리하는 흐름을 제공합니다."
        }
      ],
      "flowTitle": "제품 콘텐츠 운영",
      "flow": [
        {
          "title": "제품 등록",
          "text": "분류 · 제품명 · 상태"
        },
        {
          "title": "상세 편집",
          "text": "항목 정보 · 본문 · 이미지"
        },
        {
          "title": "제품 소개",
          "text": "브랜드 정보 · 구매 링크"
        }
      ],
      "media": "live",
      "cover": "assets/glygofit-product.webp",
      "coverAlt": "글리고핏에서 소개하는 담미당 제품의 상세 화면",
      "gallery": [
        {
          "src": "assets/glygofit-product.webp",
          "caption": "제품 사진, 항목별 상세정보와 구매 링크"
        },
        {
          "src": "assets/glygofit-admin.webp",
          "caption": "제품 분류, 제목과 정보를 입력하는 관리자 화면"
        },
        {
          "src": "assets/glygofit-editor.webp",
          "caption": "제품 설명과 이미지를 등록하는 편집 화면"
        }
      ],
      "url": "http://glygofit.com/"
    },
    "dainpass": {
      "title": "다인패스 관리자 시스템",
      "english": "DAINPASS",
      "categoryLabel": "관리자 시스템",
      "period": "우성소프텍 · 우성다인패스 재직 중",
      "role": "관리자 기능 · API 개발 · 배포 환경 구성",
      "summary": "Tauri 앱, Rust API, PostgreSQL로 재구축한 B2B 관리자 시스템",
      "lead": "그누보드 기반 B2B 관리자를 Tauri 앱으로 전환하는 재구축 작업입니다. 플랫폼 관리자와 가맹점 관리자의 운영 구조를 고려해 API와 데이터베이스, 컨테이너 배포를 함께 다뤘습니다.",
      "stack": [
        "Tauri",
        "Rust",
        "PostgreSQL",
        "Docker",
        "GitHub Actions"
      ],
      "context": "기존 관리자 기능을 새로운 앱과 API 구조로 옮기면서, 플랫폼과 가맹점의 관리 환경을 각각 운영할 수 있어야 했습니다.",
      "contribution": "Tauri 관리자 앱 재구축, Rust API와 PostgreSQL 기반 플랫폼 기능, 관리자별 Docker 컨테이너와 자동 빌드·배포 환경을 구성했습니다.",
      "features": [
        {
          "title": "앱과 API 기반의 관리자 재구축",
          "text": "기존 관리자 화면을 Tauri 앱으로 재구축하고, Rust API와 PostgreSQL을 연결해 플랫폼 관리자 기능을 구현했습니다."
        },
        {
          "title": "관리 주체별 컨테이너 구성",
          "text": "플랫폼 관리자와 가맹점 관리자용 Docker 컨테이너를 구성하고 외부에서 접속할 수 있는 환경을 설정·테스트했습니다."
        },
        {
          "title": "자동 빌드와 배포",
          "text": "GitHub Actions로 컨테이너 자동 빌드와 배포 환경을 구성해 코드 반영과 서비스 배포 흐름을 연결했습니다."
        }
      ],
      "flowTitle": "주요 시스템 구성",
      "flow": [
        {
          "title": "Tauri",
          "text": "관리자 앱"
        },
        {
          "title": "Rust API",
          "text": "플랫폼 관리자 기능"
        },
        {
          "title": "PostgreSQL",
          "text": "서비스 데이터"
        }
      ],
      "gallery": [],
      "url": ""
    },
    "green": {
      "title": "동의대학교 그린리모델링",
      "english": "GREEN REMODELING",
      "categoryLabel": "교육사업 웹사이트",
      "period": "2026.06 – 2026.12",
      "role": "사업단 홈페이지 · 학생 강의 시청 및 이수 현황 관리 페이지 제작",
      "summary": "사업단 안내와 학생의 강의 시청·이수 현황 관리를 연결한 교육 웹사이트",
      "lead": "동의대학교 그린리모델링 인재양성 사업단 홈페이지와 학생 강의 시청·이수 현황 관리 페이지를 제작했습니다. 사업단 정보 안내부터 학생의 학습과 현황 관리까지 다룬 프로젝트입니다.",
      "stack": [
        "Laravel",
        "Inertia",
        "React",
        "AWS Lightsail",
        "S3·CloudFront 구성 검토"
      ],
      "stackLabel": "개발 기술 및 인프라",
      "context": "사업단 소개와 교육과정 안내에 더해, 학생의 강의 시청과 이수 현황을 확인·관리할 수 있는 웹사이트가 필요했습니다.",
      "contribution": "사업단 홈페이지, 학생 강의 시청 페이지와 이수 현황 관리 페이지를 제작했습니다. 개발 기술 선정, 영상 인프라 검토와 서버·도메인 연결도 함께 다뤘습니다.",
      "features": [
        {
          "title": "사업단 홈페이지 제작",
          "text": "사업 소개, 교육과정, 학생 지원 정보를 안내하는 동의대학교 그린리모델링 인재양성 홈페이지를 제작했습니다."
        },
        {
          "title": "학생 강의 시청 페이지",
          "text": "학생이 강의를 시청할 수 있는 페이지를 제작했습니다."
        },
        {
          "title": "강의 이수 현황 관리",
          "text": "학생의 강의 시청과 이수 현황을 확인하고 관리하는 페이지를 제작했습니다."
        },
        {
          "title": "서버 연결과 영상 인프라 검토",
          "text": "Lightsail 서버에 도메인과 HTTPS를 연결했습니다. 강의 영상 제공을 위한 S3·CloudFront 구성안과 운영 비용도 검토했습니다."
        }
      ],
      "gallery": [
        {
          "src": "assets/green-home.jpg",
          "caption": "사업 소개와 교육과정·학생 지원 메뉴를 연결하는 메인 화면"
        },
        {
          "src": "assets/green-curriculum.jpg",
          "caption": "교과·비교과 수료 조건과 인증 체계를 안내하는 교육과정 페이지"
        }
      ],
      "url": "https://deu-gr.kr/",
      "screenOverview": "메인에는 교육과정과 학생 지원 메뉴가 배치되어 있습니다. 교육과정 상세에서는 교과·비교과 수료 조건, 인증서 안내와 프로그램 정보를 카드와 표로 확인할 수 있습니다."
    },
    "ground": {
      "title": "그라운드",
      "english": "GROUND",
      "categoryLabel": "운동 커뮤니티",
      "period": "2024.09 – 2024.11",
      "role": "운동 매칭 커뮤니티 제작",
      "summary": "함께 운동할 사람을 찾는 매칭 커뮤니티",
      "lead": "운동 종목과 지역, 날짜와 시간을 기준으로 함께 운동할 사람을 모집하는 커뮤니티입니다.",
      "stack": [
        "운동 모집",
        "조건별 목록",
        "게시글 작성"
      ],
      "stackLabel": "주요 구성",
      "context": "이용자가 원하는 조건의 운동 모임을 찾고, 직접 참가자를 모집할 수 있는 공간이 필요했습니다.",
      "contribution": "운동 매칭 커뮤니티의 모집 목록과 게시글 작성 화면을 제작했습니다.",
      "features": [
        {
          "title": "조건을 확인하는 모집 목록",
          "text": "운동 종목과 지역, 날짜 등의 조건을 사용해 모집 정보를 확인하는 화면을 구성했습니다."
        },
        {
          "title": "운동 메이트 모집 작성",
          "text": "운동 종류와 모집 정보를 입력하고 게시할 수 있는 작성 화면을 제작했습니다."
        }
      ],
      "gallery": [
        {
          "src": "assets/ground-list.webp",
          "caption": "운동 종목과 지역 등 조건을 사용하는 모집 목록"
        }
      ],
      "url": ""
    },
    "consent": {
      "title": "동의보관",
      "english": "CONSENT ARCHIVE",
      "categoryLabel": "문서 관리",
      "period": "2020.10 – 2020.11",
      "role": "동의서 작성 및 보관 앱 제작",
      "summary": "뷰티샵의 동의서를 작성하고 보관하는 앱",
      "lead": "뷰티샵에서 사용하는 동의서 양식을 화면에서 작성하고 보관하는 서비스입니다.",
      "stack": [
        "동의서 양식",
        "작성 화면",
        "문서 보관"
      ],
      "stackLabel": "주요 구성",
      "context": "시술 전 동의 내용을 확인하고 작성한 문서를 보관하는 흐름을 화면으로 옮겼습니다.",
      "contribution": "동의서 작성 양식과 문서 보관을 위한 앱을 제작했습니다.",
      "features": [
        {
          "title": "양식에 맞춘 정보 입력",
          "text": "동의서의 안내와 질문을 따라 필요한 내용을 입력하는 작성 화면을 구성했습니다."
        },
        {
          "title": "작성 문서 보관",
          "text": "입력한 내용을 동의서 형태로 확인하고 보관하는 흐름을 제공했습니다."
        }
      ],
      "gallery": [
        {
          "src": "assets/consent-form.webp",
          "caption": "개인정보를 입력하기 전의 빈 동의서 양식"
        }
      ],
      "url": ""
    },
    "bravefilm": {
      "title": "Brave Film",
      "english": "BRAVE FILM",
      "categoryLabel": "기업 홈페이지",
      "period": "2020.08 – 2020.09",
      "role": "웨딩 촬영 업체 홈페이지 제작",
      "summary": "촬영 작업과 브랜드를 소개하는 웨딩 업체 홈페이지",
      "lead": "웨딩 촬영 업체의 소개와 촬영 포트폴리오를 보여주는 홈페이지입니다. 사진과 작업 사례를 중심으로 콘텐츠를 구성했습니다.",
      "stack": [
        "브랜드 소개",
        "촬영 포트폴리오",
        "이미지 콘텐츠"
      ],
      "stackLabel": "주요 구성",
      "context": "업체의 촬영 스타일과 작업 사례를 방문자에게 전달하는 홈페이지가 필요했습니다.",
      "contribution": "업체 소개와 포트폴리오를 중심으로 한 홈페이지를 제작했습니다.",
      "features": [
        {
          "title": "사진 중심의 작업 소개",
          "text": "촬영 이미지를 중심으로 업체의 작업과 포트폴리오를 소개하는 화면을 제작했습니다."
        },
        {
          "title": "브랜드 콘텐츠 구성",
          "text": "업체 소개와 촬영 사례를 나누어 찾아볼 수 있도록 페이지를 구성했습니다."
        }
      ],
      "gallery": [
        {
          "src": "assets/bravefilm-home.webp",
          "caption": "웨딩 촬영 이미지와 작업을 소개하는 홈페이지"
        }
      ],
      "url": ""
    },
    "sbhcfood": {
      "title": "세방황칠푸드 · SBMALL",
      "category": "commerce",
      "categoryLabel": "온라인 쇼핑몰",
      "role": "쇼핑몰 웹사이트 제작",
      "period": "",
      "overviewOnly": true,
      "summary": "상품 탐색과 상세 정보, 구매 화면을 연결한 식품 쇼핑몰",
      "lead": "세방황칠푸드의 식품 쇼핑몰입니다. 대형 프로모션 배너와 상품 카테고리, 추천·신상품 구성을 중심으로 제품을 소개합니다. 상품 상세에서는 이미지와 가격·배송 정보, 추가구성 옵션을 확인할 수 있습니다.",
      "stack": [
        "상품 카테고리",
        "상품 상세",
        "프로모션"
      ],
      "stackLabel": "화면 구성",
      "featuresTitle": "주요 화면",
      "features": [
        {
          "title": "메인과 상품 탐색",
          "text": "브랜드 헤더, 검색과 상품 카테고리, 프로모션 배너를 중심으로 상품을 살펴보는 화면입니다."
        },
        {
          "title": "상품 상세 정보",
          "text": "상품 이미지와 가격, 배송 안내, 추가구성상품 선택을 한 페이지에서 확인할 수 있습니다."
        },
        {
          "title": "추천상품과 고객 후기",
          "text": "추천·신상품과 상품후기를 구분해 제품을 비교하고 선택할 수 있도록 구성되어 있습니다."
        }
      ],
      "media": "live",
      "cover": "assets/sbhcfood-home.jpg",
      "coverAlt": "세방황칠푸드 SBMALL의 실제 메인 화면",
      "gallery": [
        {
          "src": "assets/sbhcfood-home.jpg",
          "caption": "브랜드 헤더, 상품 카테고리와 프로모션 배너"
        },
        {
          "src": "assets/sbhcfood-product.jpg",
          "caption": "상품 이미지, 가격·배송 정보와 추가구성상품 선택 화면"
        }
      ],
      "url": "https://sbhcfood.com/"
    },
    "growthrnd": {
      "title": "growthrnd",
      "category": "website",
      "categoryLabel": "기업 홈페이지",
      "role": "기업 홈페이지 화면·메뉴·슬라이드 구성",
      "period": "",
      "summary": "섹션별 콘텐츠와 메뉴, 슬라이드를 구성한 기업 홈페이지",
      "lead": "기업 홈페이지의 화면과 내비게이션을 구성한 작업입니다. 섹션별 콘텐츠 배치, 스크롤 위치에 따른 메뉴 표시, 슬라이드와 URL 경로를 다뤘습니다.",
      "stack": [
        "PHP",
        "JavaScript",
        "jQuery",
        "Swiper"
      ],
      "context": "긴 페이지에서 현재 보고 있는 위치를 알 수 있고, 메뉴를 통해 필요한 콘텐츠로 이동할 수 있도록 구성했습니다.",
      "contribution": "섹션 배치와 드롭다운 메뉴, 스크롤에 따른 메뉴 표시, Swiper 슬라이드와 경로 재매핑을 작업했습니다.",
      "features": [
        {
          "title": "섹션 이동과 메뉴",
          "text": "화면 높이를 활용한 섹션 배치와 좌측 내비게이션, 스크롤 위치에 맞는 메뉴 표시를 구성했습니다."
        },
        {
          "title": "콘텐츠 슬라이드",
          "text": "Owl 기반 슬라이드를 Swiper로 전환하고 표시 개수와 간격, 마우스를 올렸을 때의 정지 동작을 조정했습니다."
        },
        {
          "title": "페이지 경로 정리",
          "text": "테마 내부의 페이지와 이미지가 외부 URL 경로에서도 연결되도록 라우팅 규칙을 정리했습니다."
        }
      ],
      "media": "live",
      "domain": "growthrnd.com",
      "cover": "assets/growthrnd-home.webp",
      "gallery": [
        {
          "src": "assets/growthrnd-home.webp",
          "caption": "메인 비주얼과 기업 소개·문의·솔루션 카드, 업무영역 안내의 시작 부분"
        }
      ],
      "url": "http://growthrnd.com",
      "coverAlt": "GROWTH 로고와 메인 비주얼, 기업 소개·문의 카드를 배치한 growthrnd 홈페이지"
    },
    "donguiham": {
      "title": "동의함",
      "categoryLabel": "문서 보관 플랫폼",
      "period": "2022",
      "role": "문서 보관 플랫폼 개발 · 서비스 기획 참여",
      "summary": "Python·Django 기반 문서 보관 플랫폼 개발과 기획 참여",
      "lead": "Python·Django로 구성된 문서 보관 플랫폼입니다. 2022년 플랫폼 개발과 서비스 기획에 참여했습니다.",
      "stack": [
        "Python",
        "Django"
      ],
      "overviewOnly": true,
      "featuresTitle": "참여 내용",
      "features": [
        {
          "title": "Python·Django 기반 플랫폼 개발",
          "text": "Python과 Django를 사용하는 문서 보관 플랫폼의 개발에 참여했습니다."
        },
        {
          "title": "서비스 기획 참여",
          "text": "개발과 함께 문서 보관 서비스의 기획에도 참여했습니다."
        }
      ],
      "gallery": [],
      "url": ""
    },
    "pythonautomation": {
      "title": "이미지 인식 매크로",
      "categoryLabel": "개인 자동화 프로젝트",
      "period": "개인 프로젝트",
      "role": "Python 이미지 인식 매크로 제작",
      "summary": "이미지 인식을 활용한 개인용 Python 매크로",
      "lead": "개인 프로젝트에서 Python을 활용해 이미지 인식 기반의 매크로를 제작했습니다. 반복 작업의 자동화를 직접 구현한 경험입니다.",
      "stack": [
        "Python"
      ],
      "overviewOnly": true,
      "featuresTitle": "개발 경험",
      "features": [
        {
          "title": "이미지 인식 기반 매크로",
          "text": "이미지 인식을 활용하는 개인용 매크로를 Python으로 제작했습니다."
        },
        {
          "title": "반복 작업 자동화",
          "text": "수동으로 반복하는 작업을 매크로로 처리하며 Python을 자동화에 활용했습니다."
        }
      ],
      "gallery": [],
      "url": ""
    },
    "venturemate": {
      "title": "venturemate",
      "categoryLabel": "기업 홈페이지",
      "period": "2024.05 – 2024.06",
      "role": "기업형 홈페이지 제작",
      "summary": "기업을 소개하는 홈페이지 제작",
      "lead": "기업형 홈페이지 venturemate를 제작했습니다. 기업 소개와 서비스 안내, 공지사항을 확인할 수 있도록 구성했습니다.",
      "stack": [
        "기업 소개",
        "서비스 안내",
        "공지사항"
      ],
      "stackLabel": "주요 구성",
      "overviewOnly": true,
      "featuresTitle": "제작 내용",
      "features": [
        {
          "title": "기업 홈페이지 구성",
          "text": "기업 소개와 서비스 안내를 중심으로 홈페이지를 제작했습니다."
        },
        {
          "title": "공지사항 안내",
          "text": "기업 소식을 전달하는 공지사항 화면을 구성했습니다."
        }
      ],
      "gallery": [],
      "url": ""
    },
    "gold2tree": {
      "title": "gold2tree",
      "categoryLabel": "갤러리형 홈페이지",
      "period": "2024.07 – 2024.08",
      "role": "갤러리형 홈페이지 제작",
      "summary": "이미지 중심의 갤러리형 홈페이지 제작",
      "lead": "갤러리형 홈페이지 gold2tree를 제작했습니다.",
      "stack": [
        "갤러리형 홈페이지"
      ],
      "stackLabel": "제작 유형",
      "overviewOnly": true,
      "featuresTitle": "제작 내용",
      "features": [
        {
          "title": "갤러리형 홈페이지",
          "text": "이미지 중심의 콘텐츠를 소개하는 갤러리형 홈페이지를 제작했습니다."
        }
      ],
      "gallery": [],
      "url": ""
    }
  },
  "websites": [
    "sbhcfood",
    "growthrnd"
  ],
  "python": [
    "donguiham",
    "pythonautomation"
  ]
};
