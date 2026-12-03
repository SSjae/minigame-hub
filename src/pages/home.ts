import { games } from '../games';

/** 메인 화면: 게임 카드 목록 */
export function renderHome(view: HTMLElement): void {
  view.innerHTML = `
    <h1 class="page-title">미니게임</h1>
    <p class="subtitle">플레이할 게임을 골라 보세요</p>
    <ul class="game-grid"></ul>`;

  const grid = view.querySelector('.game-grid')!;
  for (const game of games) {
    const item = document.createElement('li');
    item.innerHTML = `
      <a class="game-card" href="#/play/${game.id}">
        <span class="game-card__thumb" style="--card-color: ${game.color}">${game.icon}</span>
        <span class="game-card__body">
          <span class="game-card__title">${game.title}</span>
          <span class="game-card__desc">${game.description}</span>
        </span>
      </a>`;
    grid.append(item);
  }
}
