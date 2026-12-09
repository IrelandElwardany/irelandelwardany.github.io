// 新しい型（101〜136）のページで動く共通の小さな仕組み。build.py が /v2/assets/<hash>.js に置き、本文の最後で読む。
// 最初の画面の紹介動画は本番と同じく preload="none" で、画面に入ったら data-src を src にして音なしで流す。
(() => {
  const videos = [...document.querySelectorAll('video[data-src]')];
  if (!videos.length) return;
  const start = (video) => {
    if (!video.getAttribute('src')) video.src = video.dataset.src;
    video.play().catch(() => { /* 自動再生を止められたときはポスターのまま */ });
  };
  if (!('IntersectionObserver' in window)) { videos.forEach(start); return; }
  const seen = new IntersectionObserver((entries) => entries.forEach((entry) => {
    if (entry.isIntersecting) start(entry.target);
    else if (entry.target.getAttribute('src')) entry.target.pause();
  }), { threshold: 0.25 });
  videos.forEach((video) => seen.observe(video));
})();
