import type { MiniGame } from './types';

type GameInfo = Omit<MiniGame, 'start' | 'stop'>;

/**
 * 아직 만들지 않은 게임 자리를 채우는 임시 게임.
 * 점수를 올리고 게임 오버를 눌러 화면 흐름을 시험할 수 있다.
 */
export function createPlaceholderGame(info: GameInfo): MiniGame {
  return {
    ...info,
    start(container, onGameOver) {
      let score = 0;
      container.innerHTML = `
        <div class="placeholder">
          <span class="tag">준비 중</span>
          <p class="placeholder__text">아직 만들고 있는 게임이에요.<br />아래 버튼으로 점수 흐름만 시험해 볼 수 있어요.</p>
          <p class="placeholder__score">0</p>
          <div class="btn-row">
            <button class="btn btn--dark" data-action="add">+10점</button>
            <button class="btn btn--outline" data-action="end">게임 오버</button>
          </div>
        </div>`;

      const scoreEl = container.querySelector<HTMLElement>('.placeholder__score')!;
      container.querySelector('[data-action="add"]')!.addEventListener('click', () => {
        score += 10;
        scoreEl.textContent = String(score);
      });
      container.querySelector('[data-action="end"]')!.addEventListener('click', () => {
        onGameOver(score);
      });
    },
    stop() {
      // 타이머나 전역 이벤트가 없으므로 정리할 것이 없다.
    },
  };
}
