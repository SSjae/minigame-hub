import { findGame } from '../games';

/**
 * 게임 화면: 게임을 불러와 실행하고, 끝나면 결과를 보여 준다.
 * 화면을 떠날 때 호출할 정리 함수를 돌려준다.
 */
export function renderPlay(view: HTMLElement, gameId: string): () => void {
  const game = findGame(gameId);
  if (!game) {
    view.innerHTML = `
      <div class="empty">
        <p>게임을 찾을 수 없어요.</p>
        <a class="btn" href="#/">목록으로</a>
      </div>`;
    return () => {};
  }

  view.innerHTML = `
    <div class="play-header">
      <a class="btn btn--ghost btn--sm" href="#/">← 목록</a>
      <h1 class="play-header__title">${game.icon} ${game.title}</h1>
    </div>
    <div class="game-stage"></div>
    <div class="result" hidden>
      <p class="result__label">게임 오버</p>
      <p class="result__score"></p>
      <div class="btn-row">
        <button class="btn" data-action="retry">다시 하기</button>
        <a class="btn btn--ghost" href="#/">목록으로</a>
      </div>
    </div>`;

  const stage = view.querySelector<HTMLElement>('.game-stage')!;
  const result = view.querySelector<HTMLElement>('.result')!;
  const resultScore = view.querySelector<HTMLElement>('.result__score')!;

  const handleGameOver = (score: number) => {
    game.stop();
    resultScore.textContent = `${score}점`;
    result.hidden = false;
    // 4단계: 로그인 상태면 여기서 점수를 저장한다.
  };

  const start = () => {
    game.stop();
    result.hidden = true;
    stage.innerHTML = '';
    game.start(stage, handleGameOver);
  };

  view.querySelector('[data-action="retry"]')!.addEventListener('click', start);
  start();

  return () => game.stop();
}
