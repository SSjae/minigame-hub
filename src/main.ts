import './style.css';
import { renderHome } from './pages/home';
import { renderPlay } from './pages/play';

const app = document.querySelector<HTMLDivElement>('#app')!;

app.innerHTML = `
  <header class="site-header">
    <div class="site-header__inner">
      <a class="logo" href="#/" aria-label="Tiny Arcade 홈">
        <span class="logo__mark" aria-hidden="true"></span><span>tiny arcade<span class="logo__dot">.</span></span>
      </a>
      <nav class="nav" aria-label="주요 메뉴">
        <a class="nav__link is-active" href="#/">게임</a>
        <span class="nav__link is-soon" title="4단계에서 추가 예정">랭킹<em>곧</em></span>
      </nav>
      <label class="search">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>
        <input id="search" type="search" placeholder="게임 검색" autocomplete="off" aria-label="게임 검색" />
      </label>
      <div class="auth">
        <button class="btn btn--text" disabled title="3단계에서 추가 예정">로그인</button>
        <button class="btn btn--dark" disabled title="3단계에서 추가 예정">회원가입</button>
      </div>
    </div>
  </header>
  <main class="container" id="view"></main>`;

const view = document.querySelector<HTMLElement>('#view')!;
const search = document.querySelector<HTMLInputElement>('#search')!;

/** 현재 화면을 떠날 때 실행할 정리 함수 (게임 타이머 정지 등) */
let cleanup: (() => void) | null = null;

function isHome(): boolean {
  return (location.hash.slice(1) || '/') === '/';
}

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
    cleanup = renderHome(view, search);
  }
  window.scrollTo(0, 0);
}

// 게임 화면에서 검색을 시작하면 메인 화면으로 돌아가 결과를 보여 준다.
search.addEventListener('input', () => {
  if (!isHome()) location.hash = '#/';
});

window.addEventListener('hashchange', route);
route();
