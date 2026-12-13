// ===============================================
// render.js : 결과 화면 그리기 (E 담당)
// 하는 일: 추천된 노래 목록을 받아서 카드 모양으로 화면에 보여줌
// ===============================================

// 노래를 유튜브에서 검색하는 주소 만들기
// (encodeURIComponent : 한글·띄어쓰기를 주소에 쓸 수 있는 글자로 바꿔줌)
function makeYoutubeLink(song) {
  return "https://www.youtube.com/results?search_query=" +
    encodeURIComponent(song.artist + " " + song.title);
}

// 결과 그리기 함수 (script.js가 호출함)
// list: 노래 목록, weather/mood: 고른 값, onRetry: '다시 추천' 눌렀을 때 실행할 함수
function renderResults(list, weather, mood, onRetry) {
  const result = document.getElementById("result");

  if (list.length === 0) {
    result.innerHTML = '<p class="empty">어울리는 노래를 찾지 못했어요 😢</p>';
  } else {
    // 노래 하나당 카드 하나(<li>)를 만들어서 이어 붙임
    let cards = "";
    list.forEach(function (song, index) {
      cards +=
                '<li class="song-card animate__animated animate__fadeInUp" style="animation-delay: ' + (index * 100) + 'ms">' +
          '<span class="song-number">' + (index + 1) + '</span>' +
          '<div class="song-info">' +
            '<p class="song-title">' + song.title + '</p>' +
            '<p class="song-artist">' + song.artist + '</p>' +
          '</div>' +
          '<a class="play-link" href="' + makeYoutubeLink(song) + '" target="_blank" rel="noopener">▶ 듣기</a>' +
        '</li>';
    });

    result.innerHTML =
      '<h2 class="result-title">' + WEATHER_LABELS[weather] + ', ' + MOOD_LABELS[mood] + ' 플레이리스트</h2>' +
      '<ul class="song-list">' + cards + '</ul>' +
      '<button type="button" id="retry-btn" class="retry-btn">🔄 다른 노래로 다시 추천</button>';

    document.getElementById("retry-btn").addEventListener("click", onRetry);
  }

  // 숨겨져 있던 결과 영역을 보이게 하고, 그 위치로 화면을 스르륵 이동
  result.classList.remove("hidden");
  result.scrollIntoView({ behavior: "smooth", block: "start" });
}
