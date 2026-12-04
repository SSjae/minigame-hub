import { categories, games } from '../games';
import type { MiniGame } from '../games/types';

const ALL = '전체';

/**
 * 메인 화면: 카테고리 필터 + 게임 카드 그리드.
 * 헤더의 검색창(search) 입력에 따라 목록을 거른다.
 * 화면을 떠날 때 호출할 정리 함수를 돌려준다.
 */
export function renderHome(view: HTMLElement, search: HTMLInputElement): () => void {
  let category = ALL;

  view.innerHTML = `
    <div class="filter-bar">
      <div class="chips" aria-label="카테고리"></div>
      <button class="filter-reset" type="button">필터 초기화</button>
    </div>
    <div class="list-head">
      <h1 class="list-head__title"><span class="list-head__label"></span><span class="count"></span></h1>
      <p class="list-head__desc">가볍게 한 판, <strong>Tiny Arcade</strong>의 미니게임 모음</p>
    </div>
    <ul class="game-grid"></ul>
    <p class="empty" hidden>조건에 맞는 게임이 없어요.</p>`;

  const chips = view.querySelector<HTMLElement>('.chips')!;
  const reset = view.querySelector<HTMLButtonElement>('.filter-reset')!;
  const label = view.querySelector<HTMLElement>('.list-head__label')!;
  const count = view.querySelector<HTMLElement>('.count')!;
  const grid = view.querySelector<HTMLElement>('.game-grid')!;
  const empty = view.querySelector<HTMLElement>('.empty')!;

  // 카테고리 칩 (각 카테고리의 게임 수 표시, 게임이 없는 카테고리는 숨김)
  for (const name of [ALL, ...categories]) {
    const total = name === ALL ? games.length : games.filter((g) => g.category === name).length;
    if (total === 0) continue;
    const chip = document.createElement('button');
    chip.type = 'button';
    chip.className = 'chip';
    chip.dataset.category = name;
    chip.innerHTML = `${name}<span class="chip__count">${total}</span>`;
    chip.addEventListener('click', () => {
      category = name;
      update();
    });
    chips.append(chip);
  }

  function matches(game: MiniGame, query: string): boolean {
    if (category !== ALL && game.category !== category) return false;
    if (!query) return true;
    return `${game.title} ${game.description} ${game.category}`.toLowerCase().includes(query);
  }

  function update(): void {
    const query = search.value.trim().toLowerCase();
    const list = games.filter((game) => matches(game, query));

    for (const chip of chips.querySelectorAll<HTMLButtonElement>('.chip')) {
      chip.setAttribute('aria-pressed', String(chip.dataset.category === category));
    }
    reset.disabled = category === ALL && !query;
    label.textContent = query ? `‘${search.value.trim()}’ 검색 결과` : category === ALL ? '전체 게임' : category;
    count.textContent = String(list.length);
    empty.hidden = list.length > 0;
    grid.innerHTML = list.map(cardHtml).join('');
  }

  reset.addEventListener('click', () => {
    category = ALL;
    search.value = '';
    update();
  });

  search.addEventListener('input', update);
  update();

  return () => search.removeEventListener('input', update);
}

function cardHtml(game: MiniGame): string {
  return `
    <li>
      <a class="game-card" href="#/play/${game.id}">
        <div class="game-card__thumb">
          ${game.cover}
          <span class="game-card__play">플레이 ▶</span>
        </div>
        <div class="game-card__meta">
          <span class="avatar" style="--c: ${game.color}" aria-hidden="true">${game.icon}</span>
          <span class="game-card__title">${game.title}</span>
          ${game.badge ? `<span class="tag">${game.badge}</span>` : ''}
          <span class="game-card__cat">${game.category}</span>
        </div>
      </a>
    </li>`;
}
