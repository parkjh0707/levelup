/* ASCEND service worker
   - 앱 파일을 저장해 두고 인터넷이 없어도 실행
   - 인터넷이 있으면 항상 최신 index.html을 받아옴 (업데이트가 바로 반영)
   - 앱을 수정해서 다시 올릴 때는 아래 VERSION 숫자를 올려주세요 */
const VERSION = 'ascend-v2';
const FONT_CACHE = 'ascend-fonts';
const APP_FILES = [
  './',
  './index.html',
  './manifest.json',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/maskable-512.png',
  './icons/apple-touch-icon.png',
  './chars/rank-E.webp', './chars/rank-D.webp', './chars/rank-C.webp',
  './chars/rank-B.webp', './chars/rank-A.webp', './chars/rank-S.webp',
];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(APP_FILES)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== VERSION && k !== FONT_CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);

  // 웹폰트: 한 번 받으면 저장해 두고 계속 사용
  if (url.hostname === 'fonts.googleapis.com' || url.hostname === 'fonts.gstatic.com') {
    e.respondWith(
      caches.open(FONT_CACHE).then(c => c.match(req).then(hit => hit || fetch(req).then(res => { c.put(req, res.clone()); return res; })))
    );
    return;
  }
  if (url.origin !== location.origin) return;

  // 페이지: 네트워크 우선 → 실패하면 저장본
  if (req.mode === 'navigate') {
    e.respondWith(
      fetch(req)
        .then(res => { const copy = res.clone(); caches.open(VERSION).then(c => c.put('./index.html', copy)); return res; })
        .catch(() => caches.match('./index.html'))
    );
    return;
  }

  // 아이콘 등: 저장본 우선
  e.respondWith(caches.match(req).then(hit => hit || fetch(req)));
});
