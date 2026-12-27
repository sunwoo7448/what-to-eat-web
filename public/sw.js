/**
 * 뭐 먹을래? 독립 웹앱(PWA) 서비스 워커
 * - 홈 화면 설치(PWA) 조건을 채우기 위한 최소 서비스 워커입니다.
 * - 캐시에 저장하지 않고 매번 네트워크에서 최신 파일을 받아오므로,
 *   배포를 새로 올리면 방문자는 바로 최신 버전을 봅니다.
 */
self.addEventListener('install', () => {
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(self.clients.claim());
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  event.respondWith(fetch(event.request));
});
