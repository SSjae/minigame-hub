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
        <a class="btn btn--dark" href="#/">전체 게임 보기</a>
      </div>`;
    return () => {};
  }

  view.innerHTML = `
    <a class="back" href="#/">← 전체 게임</a>
    <div class="play-title">
      <span class="avatar avatar--lg" style="--c: ${game.color}" aria-hidden="true">${game.icon}</span>
      <h1>${game.title}</h1>
      <span class="tag">${game.category}</span>
    </div>
    <p class="play-desc">${game.description}</p>
    <div class="game-stage"></div>
    <div class="result" hidden>
      <p class="result__label">Game Over</p>
      <p class="result__score"></p>
      <div class="btn-row">
        <button class="btn btn--dark" data-action="retry">다시 하기</button>
        <a class="btn btn--outline" href="#/">다른 게임</a>
      </div>
    </div>`;

  const stage = view.querySelector<HTMLElement>('.game-stage')!;
  const result = view.querySelector<HTMLElement>('.result')!;
  const resultScore = view.querySelector<HTMLElement>('.result__score')!;

  const handleGameOver = (score: number) => {
    game.stop();
    resultScore.textContent = game.formatScore ? game.formatScore(score) : `${score}점`;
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
