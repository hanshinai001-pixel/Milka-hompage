import { MILKA_IMAGES } from '../assets/images';

export interface Product {
  id: string;
  name: string;
  nameEn: string;
  category: 'classic' | 'collab' | 'nut' | 'biscuit' | 'cookie' | 'wafer' | 'icecream' | 'christmas' | 'spread' | 'milk' | 'oreo';
  categoryLabel: string;
  weight: string;
  cacaoContent: string;
  milkOrigin: string;
  shortDesc: string;
  description: string;
  tastingNotes: string[];
  sweetness: number; // 1-5
  creaminess: number; // 1-5
  crunchiness: number; // 1-5
  pairing: string;
  ingredients: string;
  allergens: string[];
  image: string;
  badge?: string;
  price: number;
  collabPartner?: string;
}

export const MILKA_PRODUCTS: Product[] = [
  // 1. CLASSIC TABLETS
  {
    id: 'alpine-milk',
    name: '밀카 알프스 밀크',
    nameEn: 'Milka Alpine Milk',
    category: 'classic',
    categoryLabel: '클래식 태블릿',
    weight: '100g',
    cacaoContent: '33% 코코아',
    milkOrigin: '100% 스위스 알프스 직송 원유',
    shortDesc: '1901년부터 이어져 온 밀카의 원점, 부드러움의 기준이 되는 순수한 밀크 초콜릿',
    description: '알프스 고지대 청정 초원에서 방목된 젖소의 신선한 원유만을 고집하여 만든 밀카의 시그니처 초콜릿입니다. 입술에 닿자마자 시작되는 32°C 벨벳 멜팅 텍스처와 은은한 캐러멜 잔향을 선사합니다.',
    tastingNotes: ['실키한 우유 풍미', '섬세한 바닐라 노트', '부드러운 캐러멜 여운'],
    sweetness: 4,
    creaminess: 5,
    crunchiness: 1,
    pairing: '풍미가 깊은 따뜻한 아메리카노 또는 에스프레소',
    ingredients: '설탕, 코코아버터, 탈지분유(알프스 원유 100%), 코코아매스, 유청분말, 유지방, 헤이즐넛페이스트',
    allergens: ['우유', '대두', '헤이즐넛 함유'],
    image: MILKA_IMAGES.packAlpineMilk,
    badge: 'Signature Original',
    price: 3200
  },
  {
    id: 'cow-spots',
    name: '밀카 카우 스팟',
    nameEn: 'Milka Cow Spots (Happy Cow)',
    category: 'classic',
    categoryLabel: '클래식 태블릿',
    weight: '100g',
    cacaoContent: '30% 코코아',
    milkOrigin: '100% 알프스 밀크',
    shortDesc: '알프스 젖소 무늬를 모티브로 한 밀크 & 화이트 초콜릿의 부드러운 하모니',
    description: '밀카의 마스코트인 알프스 젖소의 얼룩무늬를 그대로 재현한 유쾌한 디자인. 화이트 초콜릿의 산뜻한 단맛과 알프스 밀크의 묵직한 크리미함이 번갈아 미각을 자극합니다.',
    tastingNotes: ['달콤한 연유향', '부드러운 코코아 버터', '듀얼 텍스처 마블'],
    sweetness: 4,
    creaminess: 5,
    crunchiness: 1,
    pairing: '루이보스 허브티나 캐모마일 티',
    ingredients: '설탕, 코코아버터, 탈지분유, 코코아매스, 유청분말, 유지방, 헤이즐넛페이스트',
    allergens: ['우유', '대두', '헤이즐넛 함유'],
    image: MILKA_IMAGES.packAlpineMilk,
    badge: 'Dual Flavor',
    price: 3400
  },
  {
    id: 'white-chocolate',
    name: '밀카 화이트 초콜릿',
    nameEn: 'Milka White Chocolate',
    category: 'classic',
    categoryLabel: '클래식 태블릿',
    weight: '100g',
    cacaoContent: '코코아버터 28%',
    milkOrigin: '100% 알프스 원유 분유',
    shortDesc: '순수한 알프스 우유와 풍부한 코코아 버터가 빚어낸 순백의 크리미한 달콤함',
    description: '알프스 고지대 젖소의 버터리한 원유와 향긋한 바닐라 향이 결합되어 텁텁하지 않고 산뜻하게 녹아내리는 프리미엄 화이트 초콜릿입니다.',
    tastingNotes: ['진한 우유 생크림 풍미', '천연 바닐라빈 향', '버터리한 멜팅'],
    sweetness: 5,
    creaminess: 5,
    crunchiness: 1,
    pairing: '상큼한 히비스커스 티 또는 플랫화이트',
    ingredients: '설탕, 코코아버터, 탈지분유(알프스산), 유청분말, 유지방, 레시틴',
    allergens: ['우유', '대두 함유'],
    image: MILKA_IMAGES.packAlpineMilk,
    price: 3300
  },
  {
    id: 'dark-alpine',
    name: '밀카 다크 알프스',
    nameEn: 'Milka Dark Alpine Milk',
    category: 'classic',
    categoryLabel: '클래식 태블릿',
    weight: '100g',
    cacaoContent: '45% 딥 코코아',
    milkOrigin: '100% 알프스 밀크',
    shortDesc: '진한 카카오의 깊은 쌉싸름함과 알프스 밀크의 부드러움이 공존하는 다크 밀크',
    description: '너무 쓰지 않으면서도 깊은 카카오 풍미를 온전히 살린 다크 밀크 초콜릿입니다. 알프스 우유가 다크 카카오의 거친 탄닌을 부드럽게 감싸줍니다.',
    tastingNotes: ['다크 카카오의 묵직함', '은은한 과일 산미', '부드러운 밀크 마무리'],
    sweetness: 3,
    creaminess: 4,
    crunchiness: 1,
    pairing: '바디감 있는 드라이 레드 와인 또는 다크 로스팅 커피',
    ingredients: '코코아매스, 설탕, 코코아버터, 탈지분유(알프스산), 유지방, 바닐라향',
    allergens: ['우유', '대두 함유'],
    image: MILKA_IMAGES.packAlpineMilk,
    badge: 'Extra Cocoa',
    price: 3500
  },

  // 2. GLOBAL COLLABORATIONS
  {
    id: 'oreo-bar',
    name: '밀카 × 오레오',
    nameEn: 'Milka × OREO Original',
    category: 'collab',
    categoryLabel: '글로벌 콜라보',
    collabPartner: 'OREO',
    weight: '100g',
    cacaoContent: '30% 코코아',
    milkOrigin: '100% 알프스 밀크 크림',
    shortDesc: '글로벌 No.1 비스킷 오레오와 알프스 밀크의 전설적인 달콤 바삭 콜라보레이션',
    description: '오레오의 진한 다크 코코아 비스킷 크럼블과 풍성한 알프스 우유 크림이 겹겹이 레이어링되어 한 입 가득 경쾌한 식감과 깊은 단맛을 선사합니다.',
    tastingNotes: ['바삭한 블랙 코코아', '달콤한 바닐라 크림', '진한 밀크 초콜릿 코팅'],
    sweetness: 5,
    creaminess: 4,
    crunchiness: 5,
    pairing: '얼음을 띄운 시원한 저지방 우유나 콜드브루',
    ingredients: '설탕, 팜유, 코코아버터, 유청분말, 탈지분유(알프스 원유), 밀가루, 코코아매스, 유지방, 저지방 코코아분말',
    allergens: ['밀', '우유', '대두 함유'],
    image: MILKA_IMAGES.packOreo,
    badge: 'Global No.1 Collab',
    price: 3500
  },
  {
    id: 'oreo-sandwich',
    name: '밀카 × 오레오 샌드위치',
    nameEn: 'Milka × OREO Sandwich',
    category: 'collab',
    categoryLabel: '글로벌 콜라보',
    collabPartner: 'OREO',
    weight: '92g',
    cacaoContent: '30% 코코아',
    milkOrigin: '100% 알프스 밀크',
    shortDesc: '미니 오레오 비스킷이 초콜릿 앞뒤로 통째로 박혀 있는 궁극의 바삭 샌드위치',
    description: '알프스 밀크 초콜릿 블록마다 미니 오레오 비스킷이 그대로 박혀 있어 손에 묻지 않고 비스킷 본연의 아삭한 씹힘을 극대화한 콜라보 스페셜티입니다.',
    tastingNotes: ['진짜 오레오 쿠키 식감', '풍성한 초콜릿 코팅', '경쾌한 스낵감'],
    sweetness: 4,
    creaminess: 4,
    crunchiness: 5,
    pairing: '카페라떼 또는 아포가토 토핑',
    ingredients: '설탕, 밀가루, 코코아버터, 탈지분유, 코코아매스, 팜유, 저지방코코아, 밀전분',
    allergens: ['밀', '우유', '대두 함유'],
    image: MILKA_IMAGES.packOreo,
    badge: 'Whole Biscuit',
    price: 3600
  },
  {
    id: 'oreo-white',
    name: '밀카 × 오레오 화이트',
    nameEn: 'Milka × OREO White',
    category: 'collab',
    categoryLabel: '글로벌 콜라보',
    collabPartner: 'OREO',
    weight: '100g',
    cacaoContent: '코코아버터 25%',
    milkOrigin: '100% 알프스 밀크',
    shortDesc: '크리미한 화이트 초콜릿 속에 알알이 박힌 오레오 쿠키 크럼블의 블랙 앤 화이트 반전',
    description: '눈처럼 새하얀 알프스 화이트 초콜릿 속에 바삭바삭한 오레오 블랙 비스킷 조각을 듬뿍 섞어내어 보는 즐거움과 달콤한 식감을 모두 잡았습니다.',
    tastingNotes: ['리치한 화이트 크림', '쌉싸름한 블랙 쿠키 칩', '극강의 부드러움'],
    sweetness: 5,
    creaminess: 5,
    crunchiness: 4,
    pairing: '쌉쌀한 아메리카노 또는 말차 라떼',
    ingredients: '설탕, 코코아버터, 탈지분유, 유청분말, 밀가루, 유지방, 저지방코코아분말',
    allergens: ['밀', '우유', '대두 함유'],
    image: MILKA_IMAGES.packOreo,
    price: 3500
  },
  {
    id: 'daim-bar',
    name: '밀카 × 다임',
    nameEn: 'Milka × DAIM Crunch Toffee',
    category: 'collab',
    categoryLabel: '글로벌 콜라보',
    collabPartner: 'DAIM',
    weight: '100g',
    cacaoContent: '30% 코코아',
    milkOrigin: '100% 알프스 밀크',
    shortDesc: '스웨덴의 전설적인 크런치 아몬드 버터 카라멜 토피(Daim)와 알프스 밀크의 폭발적 조화',
    description: '한 입 씹는 순간 바삭하게 부서지는 스웨덴식 아몬드 버터스카치 토피 조각들이 부드러운 밀카 밀크 초콜릿 사이에서 황금빛 카라멜 풍미를 뿜어냅니다.',
    tastingNotes: ['바삭한 버터 토피', '구운 아몬드 풍미', '진한 버터스카치 잔향'],
    sweetness: 5,
    creaminess: 4,
    crunchiness: 5,
    pairing: '더치커피 또는 진한 바닐라 아이스크림',
    ingredients: '설탕, 코코아버터, 탈지분유, 코코아매스, 팜유, 유지방, 아몬드(2.8%), 가당연유, 소금',
    allergens: ['우유', '아몬드', '대두 함유'],
    image: MILKA_IMAGES.packDaimCaramel,
    badge: 'Iconic Nordic Collab',
    price: 3800
  },
  {
    id: 'tuc-sandwich',
    name: '밀카 × 투크 샌드위치',
    nameEn: 'Milka × TUC Salted Cracker',
    category: 'collab',
    categoryLabel: '글로벌 콜라보',
    collabPartner: 'TUC',
    weight: '87g',
    cacaoContent: '30% 코코아',
    milkOrigin: '100% 알프스 밀크',
    shortDesc: '유럽 No.1 솔티드 크래커 TUC와 밀카의 정석적인 \'단짠(Sweet & Salty)\' 샌드위치',
    description: '짭조름한 소금 알갱이가 솔솔 뿌려진 고소한 TUC 골든 크래커 사이에 달콤한 알프스 밀크 초콜릿이 샌드되어 멈출 수 없는 중독성을 자랑합니다.',
    tastingNotes: ['짭조름한 소금 터치', '바삭한 크래커 식감', '달콤한 밀크 초콜릿 대비'],
    sweetness: 4,
    creaminess: 3,
    crunchiness: 5,
    pairing: '시원한 라거 맥주 또는 스파클링 와인',
    ingredients: '설탕, 밀가루, 코코아버터, 탈지분유, 코코아매스, 포도당시럽, 보리맥아추출물, 소금',
    allergens: ['밀', '보리', '우유', '대두 함유'],
    image: MILKA_IMAGES.packAlpineMilk,
    badge: 'Sweet & Salty Legend',
    price: 3600
  },
  {
    id: 'lu-sandwich',
    name: '밀카 × 루 비스킷 샌드위치',
    nameEn: 'Milka × LU Petit Beurre',
    category: 'collab',
    categoryLabel: '글로벌 콜라보',
    collabPartner: 'LU',
    weight: '87g',
    cacaoContent: '30% 코코아',
    milkOrigin: '100% 알프스 밀크',
    shortDesc: '1846년 프랑스 정통 버터 비스킷 LU 쁘띠 뵈르와 함께 즐기는 클래식 프렌치 티타임',
    description: '프랑스인들의 어린 시절 추억이 담긴 LU 쁘띠 뵈르 버터 비스킷을 밀카 초콜릿 양면에 샌드하여, 유럽 정통 티타임의 우아한 버터 풍미를 선사합니다.',
    tastingNotes: ['프랑스 정통 버터 비스킷', '은은한 설탕 단맛', '고급스러운 티푸드'],
    sweetness: 4,
    creaminess: 4,
    crunchiness: 4,
    pairing: '얼그레이 홍차 또는 잉글리시 브렉퍼스트 티',
    ingredients: '설탕, 밀가루, 코코아버터, 탈지분유, 코코아매스, 버터(알프스산), 포도당시럽, 소금',
    allergens: ['밀', '우유', '대두 함유'],
    image: MILKA_IMAGES.packAlpineMilk,
    badge: 'French Tea Heritage',
    price: 3600
  },

  // 3. NUTS & CARAMEL
  {
    id: 'hazelnut-bar',
    name: '밀카 홀 하젤넛',
    nameEn: 'Milka Whole Hazelnuts',
    category: 'nut',
    categoryLabel: '너트 & 카라멜',
    weight: '100g',
    cacaoContent: '33% 코코아',
    milkOrigin: '100% 알프스 밀크',
    shortDesc: '노릇하게 로스팅된 통 헤이즐넛이 그대로 박혀 고소한 풍미가 폭발하는 초콜릿',
    description: '엄선된 터키산 최상급 헤이즐넛을 천천히 로스팅하여 밀카 밀크 초콜릿 속에 아낌없이 담았습니다. 첫 입의 바삭한 견과류 씹힘 뒤에 밀려오는 진한 우유의 감칠맛이 조화를 이룹니다.',
    tastingNotes: ['고소한 로스팅 견과향', '너티한 오일감', '깊은 밀크 밸런스'],
    sweetness: 3,
    creaminess: 4,
    crunchiness: 5,
    pairing: '얼그레이 티 또는 산미가 은은한 핸드드립 커피',
    ingredients: '설탕, 헤이즐넛(17%), 코코아버터, 탈지분유(알프스 원유), 코코아매스, 유청분말, 유지방, 헤이즐넛페이스트',
    allergens: ['우유', '헤이즐넛', '대두 함유'],
    image: MILKA_IMAGES.packHazelnut,
    badge: 'Roasted Crunch',
    price: 3800
  },
  {
    id: 'noisette-bar',
    name: '밀카 노아젯',
    nameEn: 'Milka Noisette (Hazelnut Cream)',
    category: 'nut',
    categoryLabel: '너트 & 카라멜',
    weight: '100g',
    cacaoContent: '30% 코코아',
    milkOrigin: '100% 알프스 밀크',
    shortDesc: '곱게 간 헤이즐넛 페이스트를 초콜릿 전체에 녹여내어 비단처럼 미끄러지는 식감',
    description: '통 헤이즐넛을 씹는 대신 초콜릿 자체에 헤이즐넛을 벨벳 크림처럼 곱게 블렌딩하여, 유럽 귀족 디저트 프랄린 같은 럭셔리한 실키함을 자랑합니다.',
    tastingNotes: ['농후한 프랄린 향', '벨벳 헤이즐넛 크림', '극상의 부드러움'],
    sweetness: 4,
    creaminess: 5,
    crunchiness: 1,
    pairing: '따뜻한 카푸치노 또는 진한 에스프레소 마키아토',
    ingredients: '설탕, 코코아버터, 헤이즐넛페이스트(13%), 탈지분유, 코코아매스, 유청분말, 유지방',
    allergens: ['우유', '헤이즐넛', '대두 함유'],
    image: MILKA_IMAGES.packHazelnut,
    price: 3700
  },
  {
    id: 'caramel-bar',
    name: '밀카 카라멜',
    nameEn: 'Milka Caramel Cream',
    category: 'nut',
    categoryLabel: '너트 & 카라멜',
    weight: '100g',
    cacaoContent: '30% 코코아',
    milkOrigin: '100% 알프스 밀크',
    shortDesc: '초콜릿 한 조각을 깨물면 주르륵 흘러나오는 황금빛 리퀴드 카라멜의 달콤한 전율',
    description: '알프스 버터로 졸여낸 부드러운 액상 카라멜 필링이 밀크 초콜릿 쉘 안에 가득 채워져 있어, 입안 가득 쫀득하고 달콤한 행복감을 선사합니다.',
    tastingNotes: ['주르륵 흐르는 골든 카라멜', '리치한 버터향', '달콤한 위로'],
    sweetness: 5,
    creaminess: 4,
    crunchiness: 1,
    pairing: '쌉쌀한 아메리카노 또는 진한 무가당 밀크티',
    ingredients: '설탕, 포도당시럽, 코코아버터, 탈지분유, 코코아매스, 유지방, 가당연유, 버터',
    allergens: ['우유', '대두 함유'],
    image: MILKA_IMAGES.packDaimCaramel,
    badge: 'Liquid Center',
    price: 3600
  },

  // 4. SPECIAL AERATION & BAKERY COOKIES
  {
    id: 'bubbly-bar',
    name: '밀카 버블리 알프스',
    nameEn: 'Milka Bubbly Alpine Milk',
    category: 'classic',
    categoryLabel: '클래식 & 버블리',
    weight: '90g',
    cacaoContent: '32% 코코아',
    milkOrigin: '100% 알프스 밀크',
    shortDesc: '미세한 공기 방울이 숨어 있어 입안에서 가볍게 부서지며 녹는 에어레이션 초콜릿',
    description: '특수 에어레이션(Aeration) 공법으로 초콜릿 내부에 미세한 기포를 형성해, 씹는 순간 공기방울이 톡톡 터지듯 가볍게 흩어지며 순식간에 녹아내리는 신선한 감각을 제공합니다.',
    tastingNotes: ['구름 같은 에어리 텍스처', '순간적인 멜팅감', '가벼운 끝맛'],
    sweetness: 4,
    creaminess: 4,
    crunchiness: 2,
    pairing: '스파클링 와인이나 산뜻한 탄산수',
    ingredients: '설탕, 코코아버터, 탈지분유, 코코아매스, 유청분말, 유지방, 헤이즐넛페이스트',
    allergens: ['우유', '대두 함유'],
    image: MILKA_IMAGES.packAlpineMilk,
    badge: 'Aerated Bubble',
    price: 3400
  },
  {
    id: 'bubbly-white',
    name: '밀카 버블리 화이트 카라멜',
    nameEn: 'Milka Bubbly White & Caramel',
    category: 'classic',
    categoryLabel: '클래식 & 버블리',
    weight: '95g',
    cacaoContent: '코코아버터 25%',
    milkOrigin: '100% 알프스 밀크',
    shortDesc: '공기방울이 톡톡 터지는 화이트 초콜릿 속 카라멜 크림 코어의 이색 텍스처',
    description: '몽글몽글한 화이트 초콜릿 버블 층과 하단의 밀크 초콜릿, 그리고 달콤한 카라멜 층이 삼중으로 어우러져 입안에서 다채로운 식감의 유희를 선사합니다.',
    tastingNotes: ['에어리 화이트 버블', '달콤한 카라멜 코어', '가벼운 식감'],
    sweetness: 5,
    creaminess: 5,
    crunchiness: 2,
    pairing: '따뜻한 민트 티 또는 블랙 커피',
    ingredients: '설탕, 코코아버터, 포도당시럽, 탈지분유, 코코아매스, 유청분말, 유지방',
    allergens: ['우유', '대두 함유'],
    image: MILKA_IMAGES.packAlpineMilk,
    price: 3600
  },

  // 5. COOKIES & BISCUITS
  {
    id: 'sensations-cookie',
    name: '밀카 센세이션스 소프트 쿠키',
    nameEn: 'Milka Sensations Soft Choco Cookie',
    category: 'cookie',
    categoryLabel: '쿠키 & 비스킷',
    weight: '156g (6입)',
    cacaoContent: '초콜릿 칩 & 크림 코어 26%',
    milkOrigin: '100% 알프스 밀크',
    shortDesc: '겉은 촉촉 바삭하고 속을 가르면 부드러운 알프스 초콜릿 크림이 녹아 나오는 베이커리 쿠키',
    description: '오븐에서 노릇하게 구운 초코칩 쿠키 중심에 밀카 알프스 밀크 초콜릿 가나슈 크림을 채워 넣었습니다. 전자레인지에 10초만 살짝 데우면 갓 구운 베이커리처럼 따뜻한 초코 크림이 흘러나옵니다.',
    tastingNotes: ['흘러내리는 초코 크림 코어', '큼직한 밀크 초코칩', '촉촉 쫀득한 쿠키 반죽'],
    sweetness: 4,
    creaminess: 5,
    crunchiness: 3,
    pairing: '차가운 알프스 우유 또는 진한 플랫화이트',
    ingredients: '설탕, 밀가루, 버터유지, 계란, 포도당과당시럽, 코코아버터, 탈지분유, 코코아매스',
    allergens: ['밀', '계란', '우유', '대두 함유'],
    image: MILKA_IMAGES.packCookiesSoft,
    badge: 'Warm & Soft Center',
    price: 4200
  },
  {
    id: 'choco-biscuit',
    name: '밀카 초코 비스킷',
    nameEn: 'Milka Choco Biscuit',
    category: 'cookie',
    categoryLabel: '쿠키 & 비스킷',
    weight: '150g',
    cacaoContent: '알프스 밀크 초콜릿 48%',
    milkOrigin: '100% 알프스 밀크',
    shortDesc: '바삭한 골든 버터 비스킷 위에 큼직한 알프스 밀크 초콜릿 태블릿을 통째로 얹은 정통 쿠키',
    description: '고소하게 구워낸 사각형 버터 비스킷 위에 100% 알프스 밀크 초콜릿 바 한 조각을 그대로 올려 결합했습니다. 한 입 베어 물면 비스킷의 바삭함과 초콜릿의 진한 부드러움이 균형 있게 어우러집니다.',
    tastingNotes: ['노릇한 버터 비스킷', '도톰한 밀크 초콜릿 블록', '클래식 유럽 티타임'],
    sweetness: 4,
    creaminess: 4,
    crunchiness: 5,
    pairing: '따뜻한 얼그레이 홍차 또는 드립 커피',
    ingredients: '밀가루, 설탕, 코코아버터, 팜유, 탈지분유, 코코아매스, 버터(알프스산), 유청분말, 소금',
    allergens: ['밀', '우유', '대두 함유'],
    image: MILKA_IMAGES.packCookiesBiscuit,
    badge: 'European Best Seller',
    price: 3900
  },
  {
    id: 'choco-moo',
    name: '밀카 초코 무 쿠키',
    nameEn: 'Milka Choco Moo Biscuits',
    category: 'cookie',
    categoryLabel: '쿠키 & 비스킷',
    weight: '120g',
    cacaoContent: '밀크 초콜릿 28% 코팅',
    milkOrigin: '100% 알프스 밀크 코팅',
    shortDesc: '귀여운 젖소 모양 버터 비스킷 뒷면에 알프스 밀크 초콜릿을 코팅한 바삭한 쿠키',
    description: '고소한 골든 버터 비스킷 뒷면에 알프스 밀크 초콜릿을 듬뿍 코팅하여 티타임 디저트로 완벽합니다. 바삭거리는 비스킷의 버터 풍미와 초콜릿의 조화가 일품입니다.',
    tastingNotes: ['풍부한 버터향', '황금빛 크리스피 비스킷', '달콤한 밀크 코팅'],
    sweetness: 3,
    creaminess: 3,
    crunchiness: 5,
    pairing: '따뜻한 홍차 또는 밀크티',
    ingredients: '밀가루, 설탕, 팜유, 코코아버터, 탈지분유, 코코아매스, 유청분말, 버터(알프스산), 소금',
    allergens: ['밀', '우유', '대두 함유'],
    image: MILKA_IMAGES.packCookiesBiscuit,
    badge: 'Iconic Cow Shape',
    price: 3900
  },
  {
    id: 'sensations-oreo-cookie',
    name: '밀카 센세이션스 오레오 필링 쿠키',
    nameEn: 'Milka Sensations OREO Cream Cookie',
    category: 'cookie',
    categoryLabel: '쿠키 & 비스킷',
    weight: '156g (6입)',
    cacaoContent: '다크 코코아 & 바닐라 크림',
    milkOrigin: '100% 알프스 밀크',
    shortDesc: '진한 코코아 쿠키 도우 속에 폭신한 바닐라 크림과 초코 청크가 가득 든 스페셜 쿠키',
    description: '꾸덕한 초코 쿠키 반죽 안에 달콤한 바닐라 밀크 크림 필링을 채우고 겉면에 알프스 밀크 초콜릿 칩을 콕콕 박아, 쿠키와 크림의 황금 밸런스를 구현했습니다.',
    tastingNotes: ['진한 블랙 코코아 도우', '폭신한 바닐라 크림 코어', '오독 씹히는 초코 청크'],
    sweetness: 5,
    creaminess: 4,
    crunchiness: 3,
    pairing: '시원한 흰 우유 한 잔',
    ingredients: '설탕, 밀가루, 식물성유지, 저지방코코아분말, 탈지분유, 코코아버터, 바닐라향',
    allergens: ['밀', '계란', '우유', '대두 함유'],
    image: MILKA_IMAGES.packCookiesSoft,
    badge: 'Soft Bakery Collab',
    price: 4400
  },
  // 5-B. CHOCO WAFER
  {
    id: 'choco-wafer',
    name: '밀카 초코 웨이퍼 오리지널',
    nameEn: 'Milka Choco Wafer Original',
    category: 'wafer',
    categoryLabel: '초코 웨이퍼',
    weight: '150g (30g × 5)',
    cacaoContent: '밀크 초콜릿 60% 코팅',
    milkOrigin: '100% 알프스 밀크',
    shortDesc: '바삭한 3겹의 골든 웨이퍼와 진한 코코아 크림, 두터운 알프스 밀크 초콜릿 코팅의 시그니처 웨이퍼',
    description: '동그란 원형 모양의 바삭바삭한 3단 웨이퍼 층 사이사이에 진한 코코아 크림을 샌드하고 전체를 밀카 알프스 밀크 초콜릿으로 두텁게 코팅하여 한 입 가득 극강의 바삭함과 부드러움을 선사합니다.',
    tastingNotes: ['겹겹이 바삭한 3단 웨이퍼', '진한 코코아 크림 필링', '도톰한 밀크 초콜릿 코팅'],
    sweetness: 4,
    creaminess: 4,
    crunchiness: 5,
    pairing: '바닐라 라떼 또는 차가운 우유',
    ingredients: '밀크초콜릿 60%(설탕, 코코아버터, 코코아매스, 탈지분유), 밀가루, 팜유, 설탕, 유청분말, 저지방코코아분말',
    allergens: ['밀', '우유', '대두 함유'],
    image: MILKA_IMAGES.packChocoWafer,
    badge: 'Crispy 3-Layer Wafer',
    price: 4500
  },
  {
    id: 'choco-wafer-hazelnut',
    name: '밀카 초코 웨이퍼 헤이즐넛',
    nameEn: 'Milka Choco Wafer Hazelnut Cream',
    category: 'wafer',
    categoryLabel: '초코 웨이퍼',
    weight: '180g (30g × 6)',
    cacaoContent: '헤이즐넛 크림 & 밀크 초콜릿',
    milkOrigin: '100% 알프스 밀크',
    shortDesc: '바삭한 3겹 웨이퍼 사이에 고소한 로스팅 헤이즐넛 프랄린 크림을 듬뿍 샌드한 리치 웨이퍼',
    description: '고소하게 볶은 헤이즐넛 페이스트가 녹아든 진한 프랄린 크림을 얇고 바삭한 웨이퍼 층 사이에 채우고, 겉면을 밀카 알프스 밀크 초콜릿으로 부드럽게 감싼 프리미엄 웨이퍼입니다.',
    tastingNotes: ['고소한 헤이즐넛 프랄린', '바삭한 멀티 레이어 웨이퍼', '부드러운 밀크 초코 마무리'],
    sweetness: 4,
    creaminess: 5,
    crunchiness: 5,
    pairing: '따뜻한 아메리카노 또는 카푸치노',
    ingredients: '밀크초콜릿, 밀가루, 설탕, 헤이즐넛페이스트(11%), 식물성유지, 탈지분유, 유청분말, 저지방코코아분말',
    allergens: ['밀', '우유', '헤이즐넛', '대두 함유'],
    image: MILKA_IMAGES.packChocoWafer,
    badge: 'Nutty Praline Core',
    price: 4800
  },
  {
    id: 'choco-wafer-white',
    name: '밀카 초코 웨이퍼 화이트',
    nameEn: 'Milka Choco Wafer White Chocolate',
    category: 'wafer',
    categoryLabel: '초코 웨이퍼',
    weight: '150g (30g × 5)',
    cacaoContent: '화이트 초콜릿 & 코코아 웨이퍼',
    milkOrigin: '100% 알프스 밀크',
    shortDesc: '쌉싸름한 코코아 크림 웨이퍼를 순백의 알프스 화이트 초콜릿으로 코팅한 부드러운 대비감',
    description: '진한 코코아 크림이 샌드된 바삭한 웨이퍼 겉면에 크리미한 알프스 화이트 초콜릿을 두텁게 코팅해, 쌉싸름한 코코아와 달콤한 우유 바닐라의 조화를 완성했습니다.',
    tastingNotes: ['크리미한 알프스 화이트 코팅', '바삭한 다크 코코아 웨이퍼', '우아한 달콤함'],
    sweetness: 5,
    creaminess: 5,
    crunchiness: 5,
    pairing: '쌉쌀한 에스프레소 또는 얼그레이 홍차',
    ingredients: '화이트초콜릿 60%(설탕, 코코아버터, 탈지분유, 유청분말), 밀가루, 팜유, 저지방코코아분말, 유지방',
    allergens: ['밀', '우유', '대두 함유'],
    image: MILKA_IMAGES.packChocoWafer,
    badge: 'White Choco Coat',
    price: 4700
  },
  {
    id: 'cookie-loop',
    name: '밀카 쿠키 루프',
    nameEn: 'Milka Cookie Loop (Choco Rings)',
    category: 'cookie',
    categoryLabel: '쿠키 & 비스킷',
    weight: '132g',
    cacaoContent: '밀크 초콜릿 코팅 45%',
    milkOrigin: '100% 알프스 밀크',
    shortDesc: '바삭한 링 모양 버터 쇼트브레드를 알프스 밀크 초콜릿으로 빈틈없이 코팅한 쿠키',
    description: '손가락에 끼워 먹기 좋은 사랑스러운 도넛 링 모양의 쇼트브레드 쿠키를 32°C에서 부드럽게 녹는 밀카 알프스 밀크 초콜릿으로 감싸 달콤한 휴식을 선사합니다.',
    tastingNotes: ['파삭한 쇼트브레드 식감', '부드러운 밀크 초코 쉘', '가벼운 핑거 쿠키'],
    sweetness: 4,
    creaminess: 4,
    crunchiness: 5,
    pairing: '아이스 카페 라떼 또는 카모마일 티',
    ingredients: '밀가루, 설탕, 코코아버터, 팜유, 탈지분유, 코코아매스, 버터, 소금',
    allergens: ['밀', '우유', '대두 함유'],
    image: MILKA_IMAGES.packCookiesBiscuit,
    price: 3800
  },

  // 6. ICE CREAM
  {
    id: 'icecream-alpine-stick',
    name: '밀카 알프스 밀크 스틱 바 아이스크림',
    nameEn: 'Milka Alpine Milk Vanilla & Choco Stick',
    category: 'icecream',
    categoryLabel: '아이스크림',
    weight: '220ml (4개입)',
    cacaoContent: '크런치 초코 쉘 & 리퀴드 코어',
    milkOrigin: '100% 알프스 생우유',
    shortDesc: '입안에서 톡 깨지는 알프스 밀크 초콜릿 쉘 속 바닐라 아이스크림과 초콜릿 코어 시럽',
    description: '차가운 알프스 바닐라 밀크 아이스크림 한가운데 진한 밀카 초콜릿 코어 시럽을 담고, 겉면을 얇고 바삭하게 부서지는 밀카 알프스 밀크 초콜릿으로 빈틈없이 코팅한 스틱 아이스크림입니다.',
    tastingNotes: ['톡 깨지는 밀크 초코 코팅', '진한 바닐라 밀크 젤라또', '시원하게 퍼지는 초코 코어'],
    sweetness: 4,
    creaminess: 5,
    crunchiness: 3,
    pairing: '진한 에스프레소 샷(아포가토 스타일) 또는 아메리카노',
    ingredients: '탈지우유, 설탕, 코코아버터, 크림(알프스산), 코코아매스, 탈지분유, 포도당시럽, 천연바닐라향',
    allergens: ['우유', '대두 함유'],
    image: MILKA_IMAGES.packIcecreamStick,
    badge: 'Frozen Choco Core',
    price: 8900
  },
  {
    id: 'icecream-alpine-tub',
    name: '밀카 알프스 밀크 & 코코아 파인트',
    nameEn: 'Milka Alpine Milk & Cocoa Pint',
    category: 'icecream',
    categoryLabel: '아이스크림',
    weight: '473ml (파인트)',
    cacaoContent: '밀크 초코 청크 & 헤이즐넛 스월',
    milkOrigin: '100% 알프스 우유 크림',
    shortDesc: '부드러운 알프스 바닐라와 코코아 아이스크림 스월 속에 초코 청크와 헤이즐넛이 듬뿍',
    description: '알프스 원유로 만든 바닐라 아이스크림과 진한 코코아 아이스크림이 물결처럼 어우러지고, 스푼으로 뜰 때마다 오독 씹히는 밀카 초콜릿 조각과 로스팅 헤이즐넛이 쏟아집니다.',
    tastingNotes: ['바닐라 & 코코아 마블 스월', '아삭한 초콜릿 청크', '고소한 헤이즐넛 토핑'],
    sweetness: 4,
    creaminess: 5,
    crunchiness: 4,
    pairing: '따뜻한 브라우니 또는 갓 내린 롱블랙 커피',
    ingredients: '크림(알프스산), 탈지농축우유, 설탕, 밀크초콜릿청크(설탕, 코코아버터, 탈지분유, 코코아매스), 헤이즐넛',
    allergens: ['우유', '헤이즐넛', '대두 함유'],
    image: MILKA_IMAGES.packIcecreamTub,
    badge: 'Loaded Choco Chunks',
    price: 11800
  },
  {
    id: 'icecream-hazelnut-stick',
    name: '밀카 헤이즐넛 크런치 아이스크림 바',
    nameEn: 'Milka Hazelnut Crunch Stick Bar',
    category: 'icecream',
    categoryLabel: '아이스크림',
    weight: '360ml (4개입)',
    cacaoContent: '헤이즐넛 초코 쉘 코팅',
    milkOrigin: '100% 알프스 밀크',
    shortDesc: '구운 헤이즐넛 알갱이가 박힌 밀카 초콜릿 코팅과 프랄린 아이스크림의 바삭한 만남',
    description: '스틱 아이스크림 겉면의 알프스 밀크 초콜릿 쉘에 잘게 부순 로스팅 헤이즐넛을 가득 입혀, 첫 입부터 고소하고 바삭한 견과류 풍미가 아이스크림의 차가운 부드러움과 대비를 이룹니다.',
    tastingNotes: ['로스팅 헤이즐넛 크런치 쉘', '실키한 프랄린 바닐라', '차가운 32°C 초콜릿 코팅'],
    sweetness: 4,
    creaminess: 5,
    crunchiness: 5,
    pairing: '다크 로스트 에스프레소 또는 얼그레이 홍차',
    ingredients: '탈지우유, 설탕, 코코아버터, 구운헤이즐넛(6%), 코코아매스, 유지방, 탈지분유',
    allergens: ['우유', '헤이즐넛', '대두 함유'],
    image: MILKA_IMAGES.packIcecreamStick,
    badge: 'Nutty Ice Bar',
    price: 9400
  },
  {
    id: 'icecream-swirl-tub',
    name: '밀카 바닐라 초코 하트 파인트',
    nameEn: 'Milka Vanilla & Choco Heart Pint',
    category: 'icecream',
    categoryLabel: '아이스크림',
    weight: '473ml (파인트)',
    cacaoContent: '크랙클 초코 리본 레이어',
    milkOrigin: '100% 알프스 생우유',
    shortDesc: '순수한 알프스 밀크 바닐라 아이스크림 사이로 바삭하게 쪼개지는 초콜릿 리본이 가득',
    description: '진한 알프스 바닐라 빈 아이스크림 층 사이사이에 차갑게 굳어 스푼으로 톡톡 부서지는 밀카 밀크 초콜릿 리본을 겹겹이 두른, 밀카 아이스크림만의 시그니처 식감을 담았습니다.',
    tastingNotes: ['알프스 밀크 바닐라 빈', '톡톡 부서지는 초코 리본', '깔끔하고 풍부한 여운'],
    sweetness: 4,
    creaminess: 5,
    crunchiness: 3,
    pairing: '바삭한 밀카 초코 비스킷과 함께 곁들여 먹기',
    ingredients: '알프스생우유, 유지방, 설탕, 코코아버터, 코코아매스, 탈지분유, 천연바닐라추출물',
    allergens: ['우유', '대두 함유'],
    image: MILKA_IMAGES.packIcecreamTub,
    badge: 'Signature Pint',
    price: 11800
  },

  // 7. CHRISTMAS EDITION
  {
    id: 'christmas-santa',
    name: '밀카 크리스마스 산타 초콜릿',
    nameEn: 'Milka Alpine Milk Santa Edition',
    category: 'christmas',
    categoryLabel: '크리스마스 에디션',
    weight: '175g',
    cacaoContent: '33% 알프스 밀크 초콜릿',
    milkOrigin: '100% 알프스 원유',
    shortDesc: '라일락과 레드 호일로 감싼 산타클로스 피규어 속에 순수한 알프스 밀크 초콜릿을 담은 겨울 한정판',
    description: '유럽의 크리스마스 시즌을 상징하는 밀카 산타클로스 몰드 초콜릿입니다. 겉면의 화려한 겨울 눈꽃 호일을 벗기면 정교하게 조각된 산타 모양의 알프스 밀크 초콜릿이 나타나 연말 선물과 트리 장식으로 완벽합니다.',
    tastingNotes: ['부드러운 알프스 밀크 쉘', '크리미한 겨울 바닐라 여운', '선물용 산타 피규어'],
    sweetness: 4,
    creaminess: 5,
    crunchiness: 2,
    pairing: '따뜻한 시나몬 핫초코 또는 글뤼바인(뱅쇼)',
    ingredients: '설탕, 코코아버터, 탈지분유(알프스산), 코코아매스, 유청분말, 유지방, 헤이즐넛페이스트, 바닐라향',
    allergens: ['우유', '헤이즐넛', '대두 함유'],
    image: MILKA_IMAGES.packChristmasSanta,
    badge: 'Winter Holiday Limited',
    price: 6800
  },
  {
    id: 'christmas-snowballs',
    name: '밀카 크리스마스 스노우볼',
    nameEn: 'Milka Snow Balls Milk Cream',
    category: 'christmas',
    categoryLabel: '크리스마스 에디션',
    weight: '112g (4개입 · 스푼 포함)',
    cacaoContent: '밀크 초코 쉘 & 휘핑 우유 무스',
    milkOrigin: '100% 알프스 밀크 크림',
    shortDesc: '초콜릿 눈뭉치 속을 스푼으로 떠먹는 폭신한 화이트 밀크 크림 무스 겨울 한정 초콜릿',
    description: '동그란 알프스 밀크 초콜릿 쉘을 톡 깨뜨리면 첫눈처럼 새하얗고 폭신한 알프스 우유 무스 크림이 가득 채워져 있습니다. 동봉된 미니 스푼으로 부드럽게 떠먹는 밀카 최고의 겨울 시즌 시그니처 디저트입니다.',
    tastingNotes: ['첫눈처럼 폭신한 밀크 무스', '톡 깨지는 밀크 초콜릿 쉘', '스푼으로 떠먹는 겨울 디저트'],
    sweetness: 5,
    creaminess: 5,
    crunchiness: 2,
    pairing: '따뜻한 바닐라 라떼 또는 얼그레이 밀크티',
    ingredients: '설탕, 팜유, 탈지분유, 코코아버터, 코코아매스, 유청분말, 유지방, 헤이즐넛페이스트, 천연바닐라향',
    allergens: ['우유', '헤이즐넛', '대두 함유'],
    image: MILKA_IMAGES.packChristmasSnowball,
    badge: 'Spoonable Milk Mousse',
    price: 7500
  },
  {
    id: 'christmas-gift-box',
    name: '밀카 크리스마스 기프트 어소트 박스',
    nameEn: 'Milka Frohe Weihnachten Winter Box',
    category: 'christmas',
    categoryLabel: '크리스마스 에디션',
    weight: '195g',
    cacaoContent: '밀크 크림 스월 & 프랄린 어소트',
    milkOrigin: '100% 알프스 밀크',
    shortDesc: '눈 내리는 알프스 크리스마스 패키지 속에 밀크 크림 스월과 프랄린 초콜릿을 담은 연말 선물 박스',
    description: '크리스마스 트리와 별빛 일러스트가 새겨진 한정 기프트 박스에 부드러운 화이트 밀크 크림이 소용돌이처럼 채워진 윈터 초콜릿과 알프스 밀크 프랄린을 풍성하게 담았습니다.',
    tastingNotes: ['스노우 밀크 크림 스월', '진한 알프스 밀크 초콜릿', '프리미엄 연말 선물 박스'],
    sweetness: 4,
    creaminess: 5,
    crunchiness: 2,
    pairing: '따뜻한 드립 커피 또는 스파이스드 차이 티',
    ingredients: '설탕, 코코아버터, 탈지분유, 식물성유지, 코코아매스, 유청분말, 유지방, 헤이즐넛페이스트',
    allergens: ['우유', '헤이즐넛', '대두 함유'],
    image: MILKA_IMAGES.packChristmasSanta,
    badge: 'Christmas Gift Box',
    price: 11500
  },

  // 8. CHOCO JAM & SPREADS
  {
    id: 'spread-hazelnut',
    name: '밀카 헤이즐넛 초코 잼',
    nameEn: 'Milka Hazelnut Chocolate Spread',
    category: 'spread',
    categoryLabel: '초코 잼 & 스프레드',
    weight: '400g',
    cacaoContent: '헤이즐넛 5% & 코코아 크림',
    milkOrigin: '100% 알프스 밀크 파우더',
    shortDesc: '노릇하게 볶은 헤이즐넛과 알프스 밀크 코코아를 비단처럼 곱게 갈아 빵에 부드럽게 발리는 초코 잼',
    description: '갓 구운 따뜻한 식빵이나 크루아상 위에 스르르 녹아드는 밀카 시그니처 초코 잼입니다. 팜유 대신 해바라기유를 사용해 차가운 아침에도 뻑뻑하지 않고 매끄럽게 발리며 헤이즐넛의 깊은 고소함이 살아 있습니다.',
    tastingNotes: ['실키한 헤이즐넛 초코 크림', '매끄러운 발림성', '고소하고 진한 코코아 여운'],
    sweetness: 5,
    creaminess: 5,
    crunchiness: 1,
    pairing: '따뜻한 브리오슈 토스트, 크루아상, 팬케이크',
    ingredients: '설탕, 해바라기유(28%), 유청분말, 헤이즐넛페이스트(5%), 저지방코코아분말(5%), 탈지분유(알프스산), 코코아버터',
    allergens: ['우유', '헤이즐넛', '대두 함유'],
    image: MILKA_IMAGES.packChocoSpread,
    badge: 'No Palm Oil · Silky Jam',
    price: 8200
  },
  {
    id: 'spread-duo',
    name: '밀카 밀크 & 화이트 듀오 초코 잼',
    nameEn: 'Milka Alpine Milk & White Swirl Jam',
    category: 'spread',
    categoryLabel: '초코 잼 & 스프레드',
    weight: '350g',
    cacaoContent: '코코아 헤이즐넛 & 우유 크림 듀오',
    milkOrigin: '100% 알프스 밀크',
    shortDesc: '진한 코코아 초코 잼과 순백의 알프스 우유 크림이 마블링처럼 어우러진 더블 레이어 초코 잼',
    description: '유리병 속에 진한 밀크 초코 크림과 부드러운 화이트 밀크 크림을 투톤 스월 형태로 담아냈습니다. 나이프로 뜰 때마다 두 가지 크림이 자연스럽게 섞여 크리미한 달콤함을 두 배로 즐길 수 있습니다.',
    tastingNotes: ['투톤 초코 & 밀크 스월', '부드러운 우유 생크림향', '디저트 토핑 만능 잼'],
    sweetness: 5,
    creaminess: 5,
    crunchiness: 1,
    pairing: '와플, 바게트, 신선한 딸기·바나나 디핑',
    ingredients: '설탕, 해바라기유, 탈지분유(알프스산), 유청분말, 헤이즐넛페이스트, 저지방코코아분말, 코코아버터, 바닐라향',
    allergens: ['우유', '헤이즐넛', '대두 함유'],
    image: MILKA_IMAGES.packChocoSpread,
    badge: 'Double Swirl Spread',
    price: 8600
  },
  {
    id: 'spread-philadelphia',
    name: '밀카 × 필라델피아 초코 크림치즈 잼',
    nameEn: 'Milka × Philadelphia Choco Spread',
    category: 'spread',
    categoryLabel: '초코 잼 & 스프레드',
    collabPartner: 'PHILADELPHIA',
    weight: '175g',
    cacaoContent: '알프스 밀크 초콜릿 22% & 크림치즈',
    milkOrigin: '신선한 크림치즈 & 알프스 밀크',
    shortDesc: '부드러운 필라델피아 크림치즈의 산뜻함과 진한 밀카 초콜릿이 결합된 쿨링 디저트 초코 잼',
    description: '전 세계 브런치 테이블을 사로잡은 필라델피아와의 시그니처 콜라보 초코 잼입니다. 치즈 특유의 은은한 산미가 초콜릿의 단맛을 산뜻하게 잡아주어 베이글이나 크래커에 듬뿍 발라 먹기 좋습니다.',
    tastingNotes: ['산뜻한 크림치즈 텍스처', '리치한 알프스 초콜릿', '물리지 않는 브런치 잼'],
    sweetness: 4,
    creaminess: 5,
    crunchiness: 1,
    pairing: '노릇하게 구운 플레인 베이글 또는 통밀 크래커',
    ingredients: '크림치즈(우유, 크림), 설탕, 알프스밀크초콜릿(22%), 탈지분유, 유청분말, 소금',
    allergens: ['우유', '대두 함유'],
    image: MILKA_IMAGES.packChocoSpread,
    badge: 'MILKA × PHILADELPHIA',
    price: 6900
  },

  // 9. CHOCOLATE MILK & COCOA DRINKS
  {
    id: 'milk-alpine-original',
    name: '밀카 알프스 밀크 초코우유',
    nameEn: 'Milka Alpine Chocolate Milk Original',
    category: 'milk',
    categoryLabel: '초콜릿 우유',
    weight: '250ml',
    cacaoContent: '진짜 밀카 알프스 초콜릿 블렌드',
    milkOrigin: '100% 알프스 신선 원유',
    shortDesc: '진짜 밀카 알프스 밀크 초콜릿을 그대로 녹여내어 묵직하고 부드럽게 즐기는 오리지널 초콜릿 우유',
    description: '단순 코코아 파우더가 아닌 진짜 밀카 알프스 밀크 초콜릿과 신선한 원유를 블렌딩한 시그니처 RTD 초콜릿 우유입니다. 한 모금 마시면 입안 가득 부드러운 밀크 폼과 32°C 벨벳 초콜릿의 진한 여운이 퍼집니다.',
    tastingNotes: ['진한 알프스 밀크 초콜릿', '실키한 우유 바디감', '깔끔하고 고소한 뒷맛'],
    sweetness: 4,
    creaminess: 5,
    crunchiness: 1,
    pairing: '밀카 초코 비스킷 또는 따뜻한 크루아상',
    ingredients: '원유(알프스산 80%), 정제수, 설탕, 밀카밀크초콜릿(4.5%), 저지방코코아분말, 유청분말, 천연바닐라향',
    allergens: ['우유', '대두 함유'],
    image: MILKA_IMAGES.packChocoMilkRtd,
    badge: 'Original Chilled Milk',
    price: 2900
  },
  {
    id: 'milk-hazelnut',
    name: '밀카 헤이즐넛 초코우유',
    nameEn: 'Milka Hazelnut Chocolate Milk',
    category: 'milk',
    categoryLabel: '초콜릿 우유',
    weight: '250ml',
    cacaoContent: '로스팅 헤이즐넛 & 밀크 코코아',
    milkOrigin: '100% 알프스 원유',
    shortDesc: '노릇하게 구운 헤이즐넛 프랄린의 고소한 풍미가 부드러운 알프스 초코우유 속에 녹아든 너티 밀크',
    description: '밀카의 베스트셀러 노아젯(헤이즐넛 크림) 초콜릿의 감동을 그대로 음료에 담았습니다. 고소한 로스팅 헤이즐넛 향과 부드러운 초콜릿 우유가 어우러져 디저트처럼 깊은 만족감을 줍니다.',
    tastingNotes: ['고소한 로스팅 헤이즐넛', '부드러운 프랄린 밀크', '리치한 코코아 바디'],
    sweetness: 4,
    creaminess: 5,
    crunchiness: 1,
    pairing: '밀카 초코 웨이퍼 또는 구운 아몬드 스콘',
    ingredients: '원유(알프스산), 설탕, 밀크초콜릿, 헤이즐넛페이스트(2.5%), 저지방코코아분말, 유청분말',
    allergens: ['우유', '헤이즐넛', '대두 함유'],
    image: MILKA_IMAGES.packChocoMilkRtd,
    badge: 'Nutty Praline Milk',
    price: 3100
  },
  {
    id: 'milk-white-vanilla',
    name: '밀카 화이트 바닐라 초코우유',
    nameEn: 'Milka White Chocolate Vanilla Milk',
    category: 'milk',
    categoryLabel: '초콜릿 우유',
    weight: '250ml',
    cacaoContent: '코코아버터 화이트 초콜릿 & 바닐라빈',
    milkOrigin: '100% 알프스 원유',
    shortDesc: '순백의 알프스 화이트 초콜릿과 향긋한 바닐라빈이 어우러져 크리미하게 감기는 화이트 초코우유',
    description: '진한 코코아 대신 밀카 화이트 초콜릿의 버터리한 코코아 버터와 천연 바닐라빈의 부드러운 향을 살린 순백의 디저트 밀크입니다. 차갑게 흔들어 마시면 아이스크림 쉐이크 같은 부드러움을 느낄 수 있습니다.',
    tastingNotes: ['달콤한 화이트 초콜릿', '천연 마다가스카르 바닐라향', '생크림 같은 부드러움'],
    sweetness: 5,
    creaminess: 5,
    crunchiness: 1,
    pairing: '바삭한 오레오 쿠키 또는 에스프레소 샷 추가',
    ingredients: '원유(알프스산 82%), 설탕, 화이트초콜릿(4.2%), 탈지분유, 천연바닐라빈추출물, 유지방',
    allergens: ['우유', '대두 함유'],
    image: MILKA_IMAGES.packChocoMilkRtd,
    badge: 'Silky White Milk',
    price: 3100
  },
  {
    id: 'milk-oreo-shake',
    name: '밀카 × 오레오 초코우유 쉐이크',
    nameEn: 'Milka × OREO Choco Milk Shake',
    category: 'milk',
    categoryLabel: '초콜릿 우유',
    collabPartner: 'OREO',
    weight: '250ml',
    cacaoContent: '블랙 코코아 비스킷 & 밀크 크림',
    milkOrigin: '100% 알프스 원유',
    shortDesc: '오레오 블랙 코코아 쿠키의 쌉싸름한 풍미와 알프스 우유가 만나 탄생한 진한 쿠키앤크림 초코우유',
    description: '오레오 쿠키를 차가운 우유에 푹 담가 먹던 그 달콤한 순간을 한 병에 담아냈습니다. 진한 블랙 코코아 향과 바닐라 크림, 부드러운 알프스 밀크 초콜릿이 어우러진 프리미엄 쉐이크 타입 초코우유입니다.',
    tastingNotes: ['진한 블랙 코코아 쿠키향', '부드러운 바닐라 밀크 쉐이크', '달콤한 디저트 드링크'],
    sweetness: 5,
    creaminess: 5,
    crunchiness: 1,
    pairing: '밀카 × 오레오 샌드위치 또는 초코칩 쿠키',
    ingredients: '원유(알프스산), 설탕, 밀크초콜릿, 저지방다크코코아분말, 오레오쿠키향, 탈지분유, 유청분말',
    allergens: ['우유', '밀', '대두 함유'],
    image: MILKA_IMAGES.packChocoMilkRtd,
    badge: 'MILKA × OREO Drink',
    price: 3300
  },
  {
    id: 'milk-alpine-family',
    name: '밀카 알프스 초코우유 패밀리팩 (1L)',
    nameEn: 'Milka Alpine Chocolate Milk Family 1L',
    category: 'milk',
    categoryLabel: '초콜릿 우유',
    weight: '1,000ml (1L)',
    cacaoContent: '알프스 밀크 초콜릿 대용량 카톤',
    milkOrigin: '100% 알프스 원유',
    shortDesc: '온 가족이 아침 브런치부터 간식 타임까지 넉넉하게 즐기는 1L 대용량 밀카 알프스 초코우유',
    description: '냉장고에 두고 아이스 초코우유로 시원하게, 혹은 머그컵에 따라 따뜻하게 데워 핫초코로도 즐길 수 있는 1L 패밀리 카톤입니다. 시리얼이나 오트밀에 부어 먹어도 환상적인 초콜릿 풍미를 선사합니다.',
    tastingNotes: ['풍부한 알프스 밀크', '차가워도 따뜻해도 완벽한 맛', '온 가족 1L 패밀리 사이즈'],
    sweetness: 4,
    creaminess: 5,
    crunchiness: 1,
    pairing: '시리얼, 팬케이크, 밀카 센세이션스 쿠키',
    ingredients: '원유(알프스산 80%), 정제수, 설탕, 밀카밀크초콜릿(4.5%), 저지방코코아분말, 유지방, 바닐라향',
    allergens: ['우유', '대두 함유'],
    image: MILKA_IMAGES.packChocoMilkRtd,
    badge: 'Family Size 1L',
    price: 6400
  },
  {
    id: 'milk-hot-cocoa',
    name: '밀카 알프스 핫초코 코코아 드링크',
    nameEn: 'Milka Alpine Milk Cocoa Drink Mix',
    category: 'milk',
    categoryLabel: '초콜릿 우유',
    weight: '500g (파우더 틴/파우치)',
    cacaoContent: '지속가능 코코아 20% & 알프스 분유',
    milkOrigin: '100% 알프스 밀크 파우더',
    shortDesc: '따뜻한 우유에 3스푼 타는 순간 풍성한 밀크 거품과 함께 완성되는 스위스 정통 알프스 초코우유',
    description: '찬 우유에도, 따뜻한 스팀 밀크에도 뭉침 없이 부드럽게 녹아드는 밀카 정통 코코아 드링크 믹스입니다. 100% Cocoa Life 인증 코코아와 알프스 원유 분유를 담아 집에서도 알프스 샬레 스타일의 진한 초콜릿 우유를 즐길 수 있습니다.',
    tastingNotes: ['풍성한 벨벳 밀크 폼', '깊고 따뜻한 스위스 코코아', '아이스·핫 겸용 초코우유'],
    sweetness: 4,
    creaminess: 5,
    crunchiness: 1,
    pairing: '마시멜로우 토핑 또는 밀카 크리스마스 산타 초콜릿',
    ingredients: '설탕, 저지방코코아분말(20%), 탈지분유(알프스산), 유청분말, 포도당, 소금, 천연바닐라향',
    allergens: ['우유', '대두 함유'],
    image: MILKA_IMAGES.packHotCocoaDrink,
    badge: 'Hot & Iced Cocoa Milk',
    price: 9800
  }
];

export interface EtymologyData {
  title: string;
  word: string;
  part1: {
    de: string;
    en: string;
    kr: string;
    meaning: string;
    syllable: string;
  };
  part2: {
    de: string;
    en: string;
    kr: string;
    meaning: string;
    syllable: string;
  };
  founder: string;
  year: number;
  location: string;
  narrative: string;
  quote: string;
}

export const MILKA_ETYMOLOGY: EtymologyData = {
  title: '우유와 카카오의 완벽한 융합',
  word: 'Milka',
  part1: {
    syllable: 'MIL',
    de: 'Milch',
    en: 'Milk',
    kr: '알프스 우유',
    meaning: '100% 스위스 알프스 고지대 젖소의 신선한 원유'
  },
  part2: {
    syllable: 'KA',
    de: 'Kakao',
    en: 'Cocoa',
    kr: '카카오',
    meaning: '선별된 최상급 지속가능 코코아 버터와 매스'
  },
  founder: '필립 수샤드 (Philippe Suchard)',
  year: 1901,
  location: '스위스 뇌샤텔 (Neuchâtel, Switzerland)',
  narrative: '1901년 스위스의 쇼콜라티에 필립 수샤드는 당시 귀족들의 전유물이자 거칠고 쓴맛이 강했던 카카오에 알프스 고지대의 신선한 우유를 부드럽게 융합하는 혁신적인 콘칭 기법을 완성했습니다. 그리고 이 혁신을 가장 순수하게 표현하기 위해 독일어로 우유를 뜻하는 Milch의 앞 글자 [MIL]과 카카오를 뜻하는 Kakao의 앞 글자 [KA]를 결합하여 세상에서 가장 직관적이고 부드러운 브랜드 네임 [Milka(밀카)]를 탄생시켰습니다.',
  quote: '“가장 순수한 우유(Milch)와 가장 정직한 카카오(Kakao)가 만났을 때, 초콜릿은 단순한 디저트를 넘어 사람의 마음을 녹이는 다정함이 됩니다.”'
};

export interface CollabBrand {
  id: string;
  partnerName: string;
  logoText: string;
  partnerOrigin: string;
  tagline: string;
  concept: string;
  highlightProducts: string[];
  pairingMagic: string;
  accentColor: string;
  partnerBadge: string;
}

export const MILKA_COLLABORATIONS: CollabBrand[] = [
  {
    id: 'collab-oreo',
    partnerName: '오레오 (OREO)',
    logoText: 'OREO',
    partnerOrigin: '글로벌 No.1 비스킷 브랜드',
    tagline: '블랙 코코아 비스킷과 알프스 우유 크림의 반전',
    concept: '오레오의 상징적인 다크 코코아 크런치 쿠키와 부드러운 알프스 밀크 초콜릿이 만나 바삭함과 크리미함의 극치를 완성했습니다. 오리지널 바부터 샌드위치, 화이트 초콜릿까지 전 세계에서 가장 사랑받는 콜라보레이션입니다.',
    highlightProducts: ['밀카 × 오레오 100g', '밀카 × 오레오 샌드위치 92g', '밀카 × 오레오 화이트 100g'],
    pairingMagic: '얼음 띄운 차가운 우유에 살짝 찍어 먹는 덩크(Dunk)의 마법',
    accentColor: '#005CB9',
    partnerBadge: 'Global Best Seller'
  },
  {
    id: 'collab-daim',
    partnerName: '다임 (DAIM)',
    logoText: 'Daim',
    partnerOrigin: '스웨덴의 바삭한 아몬드 카라멜 토피',
    tagline: '황금빛 크런치 아몬드 버터 토피의 고소한 전율',
    concept: '스웨덴 북유럽의 대표 과자 Daim의 바삭바삭 부서지는 아몬드 버터스카치 토피 칩을 알프스 밀크 초콜릿 속에 가득 담았습니다. 첫맛은 달콤하고 끝맛은 고소하게 부서지는 식감의 하모니를 자랑합니다.',
    highlightProducts: ['밀카 × 다임 100g', '밀카 다임 미니 백'],
    pairingMagic: '드립 커피나 에스프레소의 크레마와 환상적인 조화',
    accentColor: '#D9222A',
    partnerBadge: 'Nordic Crunchy Heritage'
  },
  {
    id: 'collab-tuc',
    partnerName: '투크 (TUC)',
    logoText: 'TUC',
    partnerOrigin: '벨기에 & 유럽 No.1 솔티드 크래커',
    tagline: '짭조름한 소금 알갱이와 달콤한 초콜릿의 단짠 혁명',
    concept: '유럽인들이 사랑하는 바삭하고 짭조름한 TUC 골든 크래커가 밀카 초콜릿 앞뒤로 샌드되었습니다. 입안에 넣는 순간 소금의 짭조름함이 초콜릿의 단맛을 극대화시키는 완벽한 단짠 밸런스를 선물합니다.',
    highlightProducts: ['밀카 × 투크 샌드위치 87g'],
    pairingMagic: '가벼운 라거 맥주나 탄산수와 함께하는 어른들의 단짠 스낵',
    accentColor: '#FFCC00',
    partnerBadge: 'Sweet & Salty King'
  },
  {
    id: 'collab-lu',
    partnerName: '루 (LU Petit Beurre)',
    logoText: 'LU',
    partnerOrigin: '1846년 프랑스 낭트의 정통 버터 비스킷 명가',
    tagline: '프랑스 정통 쁘띠 뵈르 버터 비스킷과 즐기는 우아한 티타임',
    concept: '170년이 넘는 전통의 프랑스 국민 비스킷 LU 쁘띠 뵈르의 고소한 버터 풍미를 밀카 알프스 초콜릿과 샌드위치 형태로 결합했습니다. 오후 4시 유럽 티타임의 기품을 고스란히 느낄 수 있습니다.',
    highlightProducts: ['밀카 × 루 비스킷 샌드위치 87g'],
    pairingMagic: '향긋한 베르가못 얼그레이 홍차와 함께하는 완벽한 티푸드',
    accentColor: '#C41230',
    partnerBadge: 'French Tea Heritage'
  },
  {
    id: 'collab-philly',
    partnerName: '필라델피아 (Philadelphia)',
    logoText: 'PHILADELPHIA',
    partnerOrigin: '부드러운 크림치즈의 대명사',
    tagline: '리치한 알프스 초콜릿과 크림치즈의 실키한 스프레드',
    concept: '신선한 우유로 만든 필라델피아 크림치즈와 밀카의 알프스 밀크 초콜릿이 만나 탄생한 디저트 스프레드. 갓 구운 따뜻한 베이글이나 바게트에 발라먹으면 입안 가득 환상적인 치즈초코 풍미가 퍼집니다.',
    highlightProducts: ['밀카 필라델피아 초콜릿 스프레드 175g'],
    pairingMagic: '따뜻한 통밀 토스트 또는 바게트와의 환상적인 브런치 페어링',
    accentColor: '#004B87',
    partnerBadge: 'Cream Cheese Magic'
  }
];

export interface HeroSlide {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  productId: string;
  cacao: string;
  notes: string;
  texture: string;
}

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'slide-alpine',
    title: '알프스 밀크 오리지널',
    subtitle: 'Since 1901 · 100% Alpine Milk',
    description: '눈 덮인 스위스 알프스 목초지에서 온 신선한 원유와 부드러운 카카오 버터의 황금비율',
    productId: 'alpine-milk',
    cacao: '33% Cacao',
    notes: '실키 바닐라 & 캐러멜',
    texture: '32°C 사르르 녹아내리는 벨벳 멜트'
  },
  {
    id: 'slide-oreo',
    title: '밀카 오레오 크런치',
    subtitle: 'Crunchy Black Cookie & Milk Cream',
    description: '진한 다크 코코아 오레오 비스킷과 폭신한 알프스 우유 크림이 선사하는 반전 매력',
    productId: 'oreo-bar',
    cacao: '30% Cacao',
    notes: '다크 코코아 & 바닐라 크림',
    texture: '경쾌한 크런치와 크림의 레이어드'
  },
  {
    id: 'slide-hazelnut',
    title: '밀카 홀 하젤넛',
    subtitle: 'Whole Roasted Mountain Hazelnuts',
    description: '알프스 바람을 맞고 자란 듯 오독오독 씹히는 로스팅 통 헤이즐넛의 고소한 전율',
    productId: 'hazelnut-bar',
    cacao: '33% Cacao',
    notes: '구운 헤이즐넛 & 리치 밀크',
    texture: '묵직하고 고소한 오독 바삭함'
  }
];

export interface AuditItem {
  category: string;
  asIs: string;
  toBe: string;
  designerRationale: string;
}

export const RENEWAL_AUDIT_DATA: AuditItem[] = [
  {
    category: '브랜드 컬러 & 비주얼 톤앤매너',
    asIs: '채도가 강한 원색 보라색(#6b389c)의 과도한 배경 사용으로 시각적 피로도 유발 및 현대적 프리미엄 감성 부족',
    toBe: '정교하게 조색된 밀카 시그니처 라일락(#73589B)을 포인트로 삼고, 60% 클린 오프화이트/크림(#FAF7FD)과 30% 딥 플럼 뉴트럴(#3F295B)로 60-30-10 황금비율 구축',
    designerRationale: '밀카의 가장 강력한 자산인 라일락 컬러를 현대적 럭셔리 푸드 브랜드 톤으로 재해석하여 프리미엄 디저트로서의 가치를 격상시켰습니다.'
  },
  {
    category: '브랜드 어원 & 헤리티지 서사',
    asIs: '밀카가 왜 "Milka"인지 모르는 고객이 대다수이며, 1901년 필립 수샤드의 유산과 어원이 웹사이트 상에 누락됨',
    toBe: 'Milch(우유) + Kakao(카카오) = Milka의 어원 인터랙티브 블록 및 글로벌 콜라보레이션(오레오, 다임, 투크, 루) 아카이브 신설',
    designerRationale: '밀카 브랜드의 정체성(Identity)을 명확히 전달하고, 세계적 비스킷 명가들과의 콜라보 라인업을 통해 브랜드 친밀도와 신뢰를 높였습니다.'
  },
  {
    category: '전 상품 라인업 소개 & 탐색 UX',
    asIs: '단편적인 2~3종 인기 상품만 나열되어 밀카의 풍부한 카테고리(클래식, 콜라보, 너트, 비스킷) 전체를 조망하기 어려움',
    toBe: '클래식 태블릿부터 글로벌 콜라보, 에어레이션 버블리, 베이커리 쿠키까지 18종 전 상품 라인업 아카이빙 및 실시간 필터/검색 엔진 구축',
    designerRationale: '소비자가 자신의 취향에 맞는 세부 플레이버를 손쉽게 발견하고 테이스팅 박스로 직접 담을 수 있도록 풀 카탈로그 UX를 완성했습니다.'
  },
  {
    category: '브랜드 무브먼트 & 감성 연결',
    asIs: '"Tenderness is on the inside"라는 세계적인 슬로건이 웹사이트 상에서 일방향 슬로건 텍스트에 그침',
    toBe: '소중한 사람에게 알프스 라일락 엽서와 따뜻한 마음을 직접 적어 전달하는 인터랙티브 "다정함 엽서(Tenderness Postcard)" 기능 구현',
    designerRationale: '초콜릿이 가진 감성적 선물 가치를 디지털 플랫폼에서 직접 경험하고 바이럴할 수 있는 인터랙티브 장치를 마련했습니다.'
  }
];
