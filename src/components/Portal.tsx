import { createContext, useContext, type ReactNode } from 'react';
import { createPortal } from 'react-dom';

interface PortalProps {
  children: ReactNode;
}

/**
 * 모달·바텀시트가 렌더링될 포털 컨테이너입니다.
 * 데스크톱에서는 앱 화면이 폰 프레임(`transform` 조상) 안에 있으므로,
 * `document.body`가 아니라 프레임 안의 포털 루트로 렌더링해야
 * `position: fixed` 모달도 프레임 안에 머뭅니다.
 */
export const PortalRootContext = createContext<HTMLElement | null>(null);

/**
 * `position: fixed` 모달·바텀시트를 포털 루트로 렌더링합니다.
 * 페이저 트랙(`transform` 조상) 안에 갇혀 fixed 기준이 트랙으로 바뀌는 것을 막습니다.
 * 포털 루트가 아직 없으면(첫 렌더링 등) 인라인으로 그대로 렌더링합니다.
 */
export function Portal({ children }: PortalProps) {
  const root = useContext(PortalRootContext);
  if (!root) {
    return <>{children}</>;
  }
  return createPortal(children, root);
}
