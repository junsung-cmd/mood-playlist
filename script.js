// ===============================================
// script.js : 선택 & 추천 기능
// 하는 일: ① 버튼 선택 처리 ② 날씨에 따라 배경 바꾸기
//          ③ 선택값에 맞는 노래 골라내기 ④ render.js에 결과 넘기기
// ===============================================

// 사용자가 고른 값을 기억해 두는 변수 (처음엔 아무것도 안 고름 = null)
let selectedWeather = null;
let selectedMood = null;

const recommendBtn = document.getElementById("recommend-btn");

// 선택지 버튼 묶음에 "클릭하면 선택되게" 기능을 붙이는 함수
function setupOptions(containerId, onSelect) {
  const buttons = document.querySelectorAll("#" + containerId + " .option");

  buttons.forEach(function (button) {
    button.addEventListener("click", function () {
      // 같은 묶음의 다른 버튼은 선택 해제하고, 누른 버튼만 선택 표시
      buttons.forEach(function (b) { b.classList.remove("selected"); });
      button.classList.add("selected");

      onSelect(button.dataset.value); // data-value 값 전달
      updateRecommendButton();
      // 선택을 바꾸면 이전 추천 결과는 숨김 (새 선택과 맞지 않으니까)
      document.getElementById("result").classList.add("hidden");

    });
  });
}

// 날씨와 기분을 둘 다 골랐을 때만 추천 버튼을 누를 수 있게 함
function updateRecommendButton() {
  recommendBtn.disabled = !(selectedWeather && selectedMood);
}

// 배열 순서를 무작위로 섞는 함수 (누를 때마다 다른 노래가 나오게)
function shuffle(array) {
  for (let i = array.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [array[i], array[j]] = [array[j], array[i]];
  }
  return array;
}

// 추천 핵심 로직 : 노래마다 점수를 매겨서 높은 순으로 고름
//  - 기분이 맞으면 +2점, 날씨가 맞으면 +1점 (기분을 더 중요하게 봄)
//  - 둘 다 맞는 노래(3점)가 맨 앞, 하나만 맞는 노래가 그 뒤
function recommend(weather, mood, count) {
  const scored = songs.map(function (song) {
    let score = 0;
    if (song.mood.includes(mood)) score += 2;
    if (song.weather.includes(weather)) score += 1;
    return { song: song, score: score };
  }).filter(function (item) {
    return item.score > 0; // 하나도 안 맞는 노래는 제외
  });

  shuffle(scored);                                     // 같은 점수끼리는 무작위
  scored.sort(function (a, b) { return b.score - a.score; }); // 점수 높은 순

  return scored.slice(0, count).map(function (item) { return item.song; });
}

// 추천 버튼을 눌렀을 때 실행
function showRecommendation() {
  const list = recommend(selectedWeather, selectedMood, 5);
  renderResults(list, selectedWeather, selectedMood, showRecommendation); // render.js 함수
}

// ---- 실제로 기능 연결 ----
setupOptions("weather-options", function (value) {
  selectedWeather = value;
  document.body.className = "weather-" + value; // 날씨별 배경색 (style.css에 정의)
});

setupOptions("mood-options", function (value) {
  selectedMood = value;
});

recommendBtn.addEventListener("click", showRecommendation);
