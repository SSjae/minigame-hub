import './style.css';
import { renderHome } from './pages/home';
import { renderPlay } from './pages/play';

const app = document.querySelector<HTMLDivElement>('#app')!;

app.innerHTML = `
  <header class="site-header">
    <div class="site-header__inner">
      <a class="logo" href="#/">🎮 미니게임 허브</a>
      <button class="btn btn--ghost btn--sm" disabled title="3단계에서 추가 예정">로그인</button>
    </div>
  </header>
  <main class="container" id="view"></main>`;

const view = document.querySelector<HTMLElement>('#view')!;

/** 현재 화면을 떠날 때 실행할 정리 함수 (게임 타이머 정지 등) */
let cleanup: (() => void) | null = null;

/**
 * 주소의 # 뒷부분으로 화면을 고른다. (해시 라우팅)
 *   #/            → 메인 화면
 *   #/play/snake  → 스네이크 게임 화면
 */
function route(): void {
  cleanup?.();
  cleanup = null;

  const [, page, id] = (location.hash.slice(1) || '/').split('/');

  if (page === 'play' && id) {
    cleanup = renderPlay(view, decodeURIComponent(id));
  } else {
    renderHome(view);
  }
  window.scrollTo(0, 0);
}

window.addEventListener('hashchange', route);
route();
