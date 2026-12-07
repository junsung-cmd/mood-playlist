// data.js : 노래 데이터 
// 노래 하나 = { 제목, 가수, 어울리는 날씨들, 어울리는 기분들 }
// 날씨: sunny(맑음) cloudy(흐림) rainy(비) snowy(눈)
// 기분: happy(신남) flutter(설렘) calm(차분) sad(우울)
// ===============================================
// 화면에 보여줄 한글 이름표
const WEATHER_LABELS = {
  sunny: "☀️ 맑은 날",
  cloudy: "☁️ 흐린 날",
  rainy: "🌧️ 비 오는 날",
  snowy: "❄️ 눈 오는 날"
};
const MOOD_LABELS = {
  happy: "😆 신나는",
  flutter: "💗 설레는",
  calm: "🍵 차분한",
  sad: "😢 우울한"
};
// 노래 목록
const songs = [
  // ---- 맑은 날 ----
  { title: "좋은 날", artist: "아이유", weather: ["sunny"], mood: ["happy", "flutter"] },
  { title: "우주를 줄게", artist: "볼빨간사춘기", weather: ["sunny"], mood: ["flutter", "happy"] },
  { title: "여행", artist: "볼빨간사춘기", weather: ["sunny"], mood: ["happy"] },
  { title: "Dynamite", artist: "BTS", weather: ["sunny"], mood: ["happy"] },
  { title: "한 페이지가 될 수 있게", artist: "DAY6", weather: ["sunny"], mood: ["happy", "flutter"] },
  { title: "모든 날, 모든 순간", artist: "폴킴", weather: ["sunny", "cloudy"], mood: ["flutter", "calm"] },
  { title: "봄봄봄", artist: "로이킴", weather: ["sunny"], mood: ["flutter"] },
  { title: "흔들리는 꽃들 속에서 네 샴푸향이 느껴진거야", artist: "장범준", weather: ["sunny"], mood: ["flutter"] },
  { title: "Square (2017)", artist: "백예린", weather: ["sunny", "cloudy"], mood: ["calm", "flutter"] },
  { title: "아무노래", artist: "지코", weather: ["sunny", "cloudy"], mood: ["happy"] },
  { title: "빨간 맛", artist: "레드벨벳", weather: ["sunny"], mood: ["happy"] },
   { title: "벚꽃 엔딩", artist: "버스커 버스커", weather: ["sunny"], mood: ["flutter", "happy"] },
  { title: "Hype Boy", artist: "NewJeans", weather: ["sunny"], mood: ["happy", "flutter"] },
  { title: "Super Shy", artist: "NewJeans", weather: ["sunny", "cloudy"], mood: ["happy", "flutter"] },
  { title: "LILAC", artist: "아이유", weather: ["sunny"], mood: ["happy"] },
  { title: "Blueming", artist: "아이유", weather: ["sunny"], mood: ["flutter"] },
  { title: "200%", artist: "악동뮤지션", weather: ["sunny"], mood: ["happy", "flutter"] },
  { title: "여수 밤바다", artist: "버스커 버스커", weather: ["sunny", "cloudy"], mood: ["calm"] },
  { title: "Happy", artist: "Pharrell Williams", weather: ["sunny"], mood: ["happy"] },
  // ---- 흐린 날 ----
  { title: "밤편지", artist: "아이유", weather: ["cloudy"], mood: ["calm", "flutter"] },
  { title: "주저하는 연인들을 위해", artist: "잔나비", weather: ["cloudy"], mood: ["calm", "flutter"] },
  { title: "11:11", artist: "태연", weather: ["cloudy", "rainy"], mood: ["calm", "sad"] },
  { title: "거리에서", artist: "성시경", weather: ["cloudy"], mood: ["sad", "calm"] },
  { title: "한숨", artist: "이하이", weather: ["cloudy", "rainy"], mood: ["sad", "calm"] },
  { title: "흐린 가을 하늘에 편지를 써", artist: "김광석", weather: ["cloudy"], mood: ["calm", "sad"] },
  { title: "사건의 지평선", artist: "윤하", weather: ["cloudy"], mood: ["calm", "sad"] },
  { title: "서른 즈음에", artist: "김광석", weather: ["cloudy"], mood: ["sad", "calm"] },
  { title: "위잉위잉", artist: "혁오", weather: ["cloudy"], mood: ["calm"] },
  { title: "오랜 날 오랜 밤", artist: "악동뮤지션", weather: ["cloudy", "snowy"], mood: ["sad"] },
  { title: "Love wins all", artist: "아이유", weather: ["cloudy", "rainy"], mood: ["sad", "calm"] },
  { title: "Weekend", artist: "태연", weather: ["sunny", "cloudy"], mood: ["happy"] },
  // ---- 비 오는 날 ----
  { title: "우산 (Feat. 윤하)", artist: "에픽하이", weather: ["rainy"], mood: ["sad", "calm"] },
  { title: "비", artist: "폴킴", weather: ["rainy"], mood: ["sad", "calm"] },
  { title: "비도 오고 그래서 (Feat. 신용재)", artist: "헤이즈", weather: ["rainy"], mood: ["sad", "calm"] },
  { title: "기억을 걷는 시간", artist: "넬", weather: ["rainy", "cloudy"], mood: ["sad"] },
  { title: "비가 오는 날엔", artist: "비스트", weather: ["rainy"], mood: ["sad"] },
  { title: "예뻤어", artist: "DAY6", weather: ["rainy"], mood: ["sad"] },
  { title: "Rain", artist: "태연", weather: ["rainy"], mood: ["sad", "calm"] },
  { title: "Umbrella", artist: "Rihanna", weather: ["rainy"], mood: ["happy", "flutter"] },
  { title: "Singin' in the Rain", artist: "Gene Kelly", weather: ["rainy"], mood: ["happy", "flutter"] },
  { title: "Fix You", artist: "Coldplay", weather: ["rainy"], mood: ["sad", "calm"] },
  // ---- 눈 오는 날 ----
  { title: "첫 눈", artist: "EXO", weather: ["snowy"], mood: ["flutter", "happy"] },
  { title: "첫눈처럼 너에게 가겠다", artist: "에일리", weather: ["snowy"], mood: ["flutter", "sad"] },
  { title: "Beautiful", artist: "크러쉬", weather: ["snowy"], mood: ["calm", "flutter"] },
  { title: "Ditto", artist: "NewJeans", weather: ["snowy", "cloudy"], mood: ["flutter", "calm"] },
  { title: "눈사람", artist: "정승환", weather: ["snowy"], mood: ["sad", "calm"] },
  { title: "눈의 꽃", artist: "박효신", weather: ["snowy"], mood: ["sad", "calm"] },
    { title: "All I Want for Christmas Is You", artist: "Mariah Carey", weather: ["snowy"], mood: ["happy", "flutter"] },
  { title: "미리 메리 크리스마스 (Feat. 천둥)", artist: "아이유", weather: ["snowy"], mood: ["flutter", "happy"] },
  { title: "Last Christmas", artist: "Wham!", weather: ["snowy"], mood: ["flutter", "sad"] },
  { title: "Snowman", artist: "Sia", weather: ["snowy"], mood: ["calm", "flutter"] },
  { title: "눈 (Feat. 이문세)", artist: "자이언티", weather: ["snowy"], mood: ["calm", "sad"] },
  { title: "봄날", artist: "BTS", weather: ["snowy"], mood: ["sad", "calm"] },
  // ---- 차분한 노래 보강 ----
  { title: "너의 의미 (Feat. 김창완)", artist: "아이유", weather: ["sunny", "cloudy"], mood: ["calm"] },
  { title: "Palette (Feat. G-DRAGON)", artist: "아이유", weather: ["sunny"], mood: ["calm"] },
  { title: "오래된 노래", artist: "스탠딩 에그", weather: ["cloudy"], mood: ["calm", "flutter"] },
  { title: "나의 사춘기에게", artist: "볼빨간사춘기", weather: ["cloudy"], mood: ["sad", "calm"] },
  { title: "좋니", artist: "윤종신", weather: ["cloudy", "rainy"], mood: ["sad"] },
  { title: "꽃길만 걷게 해줄게", artist: "데이브레이크", weather: ["sunny"], mood: ["happy", "flutter"] },
  { title: "신호등", artist: "이무진", weather: ["sunny"], mood: ["happy", "calm"] },
  // ---- 신나는 노래 보강 ----
  { title: "Butter", artist: "BTS", weather: ["sunny"], mood: ["happy"] },
  { title: "붐바야 (BOOMBAYAH)", artist: "BLACKPINK", weather: ["sunny"], mood: ["happy"] },
  { title: "Next Level", artist: "aespa", weather: ["sunny", "cloudy"], mood: ["happy"] },
  { title: "사랑을 했다 (LOVE SCENARIO)", artist: "iKON", weather: ["sunny", "cloudy"], mood: ["happy", "flutter"] },
  { title: "Celebrity", artist: "아이유", weather: ["sunny"], mood: ["happy"] },
  { title: "Dance The Night Away", artist: "TWICE", weather: ["sunny"], mood: ["happy", "flutter"] },
  { title: "강남스타일", artist: "싸이", weather: ["sunny"], mood: ["happy"] },
  // ---- 해외 팝송 ----
  { title: "Uptown Funk (Feat. Bruno Mars)", artist: "Mark Ronson", weather: ["sunny"], mood: ["happy"] },
  { title: "Shape of You", artist: "Ed Sheeran", weather: ["sunny"], mood: ["happy", "flutter"] },
  { title: "Perfect", artist: "Ed Sheeran", weather: ["snowy"], mood: ["flutter", "calm"] },
  { title: "Here Comes the Sun", artist: "The Beatles", weather: ["sunny"], mood: ["happy", "calm"] },
  { title: "Viva La Vida", artist: "Coldplay", weather: ["sunny", "cloudy"], mood: ["flutter"] },
  { title: "Someone Like You", artist: "Adele", weather: ["rainy", "cloudy"], mood: ["sad"] },
  { title: "Let It Snow! Let It Snow! Let It Snow!", artist: "Dean Martin", weather: ["snowy"], mood: ["happy", "calm"] },
  // ---- 드라마 OST ----
  { title: "Stay With Me", artist: "찬열, 펀치", weather: ["snowy"], mood: ["flutter", "calm"] },
  { title: "너의 모든 순간", artist: "성시경", weather: ["cloudy", "snowy"], mood: ["flutter", "calm"] },
  { title: "시작", artist: "가호", weather: ["sunny"], mood: ["happy"] },
  { title: "사랑인가 봐", artist: "멜로망스", weather: ["sunny"], mood: ["flutter"] },
  { title: "안녕", artist: "폴킴", weather: ["cloudy", "rainy"], mood: ["sad"] },
  { title: "사랑은 늘 도망가", artist: "임영웅", weather: ["rainy", "cloudy"], mood: ["sad", "calm"] },
    // ---- 비어 있던 조합 보강 (맑음+우울, 비+신남·설렘, 흐림·눈+신남) ----
  { title: "에잇 (Prod.&Feat. SUGA of BTS)", artist: "아이유", weather: ["sunny"], mood: ["sad", "flutter"] },
  { title: "봄이 좋냐??", artist: "10cm", weather: ["sunny"], mood: ["sad", "happy"] },
  { title: "어떻게 이별까지 사랑하겠어, 널 사랑하는 거지", artist: "악동뮤지션", weather: ["sunny", "cloudy"], mood: ["sad"] },
  { title: "Love poem", artist: "아이유", weather: ["sunny"], mood: ["sad", "calm"] },
  { title: "Rain On Me", artist: "Lady Gaga, Ariana Grande", weather: ["rainy"], mood: ["happy"] },
  { title: "Rainism", artist: "비", weather: ["rainy"], mood: ["happy"] },
  { title: "소나기", artist: "아이오아이", weather: ["rainy"], mood: ["flutter", "sad"] },
  { title: "Have You Ever Seen the Rain", artist: "Creedence Clearwater Revival", weather: ["rainy"], mood: ["calm", "happy"] },
  { title: "Cupid", artist: "FIFTY FIFTY", weather: ["cloudy"], mood: ["happy", "flutter"] },
  { title: "LOVE DIVE", artist: "IVE", weather: ["cloudy"], mood: ["happy"] },
  { title: "Seven (feat. Latto)", artist: "정국", weather: ["cloudy", "sunny"], mood: ["happy", "flutter"] },
  { title: "Santa Tell Me", artist: "Ariana Grande", weather: ["snowy"], mood: ["happy", "flutter"] },
  { title: "Jingle Bell Rock", artist: "Bobby Helms", weather: ["snowy"], mood: ["happy"] },
  { title: "Feliz Navidad", artist: "José Feliciano", weather: ["snowy"], mood: ["happy"] },
];
