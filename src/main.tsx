import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';
import './index.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);

// PWA 서비스 워커 등록(프로덕션 빌드만). 캐시 없이 네트워크에서 최신 파일을 받아옵니다.
if (import.meta.env.PROD && 'serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    void navigator.serviceWorker
      .register(`${import.meta.env.BASE_URL}sw.js`)
      .catch(() => {
        /* 서비스 워커를 지원하지 않거나 등록이 막힌 환경에서는 조용히 넘어갑니다. */
      });
  });
}
