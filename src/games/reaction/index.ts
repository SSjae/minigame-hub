import type { MiniGame } from '../types';
import { covers } from '../covers';
import './style.css';

/** 라운드 수 */
const ROUNDS = 5;
/** 빨간 화면이 유지되는 시간 범위 (무작위) */
const MIN_DELAY_MS = 1500;
const MAX_DELAY_MS = 4000;
/** 이보다 빠른 반응은 사람이 신호를 보고 누른 것으로 볼 수 없다 → 부정 출발 처리 */
const MIN_HUMAN_MS = 100;

/**
 * 화면 상태
 *  ready   : 시작 전 ("눌러서 시작")
 *  waiting : 빨강 — 기다리는 중
 *  go      : 초록 — 지금 누르기
 *  result  : 이번 라운드 기록 표시
 *  early   : 부정 출발
 *  done    : 5라운드 끝
 */
type Phase = 'ready' | 'waiting' | 'go' | 'result' | 'early' | 'done';

const TEXT: Record<Phase, { icon: string; title: string; sub: string }> = {
  ready: { icon: '⚡', title: '눌러서 시작', sub: `빨간 화면이 초록으로 바뀌면 최대한 빨리 누르세요 · ${ROUNDS}라운드` },
  waiting: { icon: '✋', title: '기다리세요…', sub: '초록색이 되면 바로 누르세요' },
  go: { icon: '👆', title: '지금 누르세요!', sub: '' },
  result: { icon: '⏱️', title: '', sub: '눌러서 다음 라운드' },
  early: { icon: '⚠️', title: '너무 빨라요!', sub: '초록색이 된 다음에 누르세요 · 눌러서 이 라운드 다시 하기' },
  done: { icon: '🏁', title: '', sub: '' },
};

const fmt = (ms: number) => `${Math.round(ms)}ms`;

/** stop()에서 정리할 현재 판의 타이머 */
let timerId: number | undefined;
let rafId: number | undefined;

function clearTimers(): void {
  if (timerId !== undefined) clearTimeout(timerId);
  if (rafId !== undefined) cancelAnimationFrame(rafId);
  timerId = undefined;
  rafId = undefined;
}

const reaction: MiniGame = {
  id: 'reaction',
  title: '반응 속도',
  description: '빨간 화면이 초록으로 바뀌는 순간 최대한 빨리 눌러요',
  category: '반응속도',
  icon: '⚡',
  color: '#ff6b6b',
  cover: covers.reaction,
  badge: 'NEW',
  higherIsBetter: false,
  formatScore: fmt,

  start(container, onGameOver) {
    clearTimers();

    const times: number[] = [];
    let falseStarts = 0;
    let phase: Phase = 'ready';
    /** 초록 화면이 그려진 시각 (performance.now 기준) */
    let goAt = 0;

    container.innerHTML = `
      <div class="rx">
        <div class="rx__top">
          <ol class="rx__dots" aria-hidden="true">${'<li></li>'.repeat(ROUNDS)}</ol>
          <span class="rx__round"></span>
        </div>
        <div class="rx__pad" role="button" aria-label="반응 속도 패드">
          <span class="rx__icon" aria-hidden="true"></span>
          <span class="rx__title" aria-live="assertive"></span>
          <span class="rx__sub"></span>
        </div>
        <ul class="rx__history" aria-label="라운드 기록"></ul>
      </div>`;

    const pad = container.querySelector<HTMLElement>('.rx__pad')!;
    const icon = container.querySelector<HTMLElement>('.rx__icon')!;
    const title = container.querySelector<HTMLElement>('.rx__title')!;
    const sub = container.querySelector<HTMLElement>('.rx__sub')!;
    const round = container.querySelector<HTMLElement>('.rx__round')!;
    const dots = [...container.querySelectorAll<HTMLElement>('.rx__dots li')];
    const history = container.querySelector<HTMLElement>('.rx__history')!;

    function render(next: Phase, override: Partial<(typeof TEXT)[Phase]> = {}): void {
      phase = next;
      const text = { ...TEXT[next], ...override };
      pad.dataset.phase = next;
      icon.textContent = text.icon;
      title.textContent = text.title;
      sub.textContent = text.sub;

      const current = Math.min(times.length + 1, ROUNDS);
      round.textContent = next === 'done' ? `${ROUNDS}라운드 완료` : `라운드 ${current} / ${ROUNDS}`;
      dots.forEach((dot, i) => {
        dot.className = i < times.length ? 'is-done' : i === times.length && next !== 'done' ? 'is-current' : '';
      });
      history.innerHTML =
        times.map((t, i) => `<li><span>${i + 1}회</span>${fmt(t)}</li>`).join('') +
        (falseStarts ? `<li class="is-warn"><span>부정 출발</span>${falseStarts}회</li>` : '');
    }

    function startWaiting(): void {
      render('waiting');
      const delay = MIN_DELAY_MS + Math.random() * (MAX_DELAY_MS - MIN_DELAY_MS);
      timerId = window.setTimeout(() => {
        timerId = undefined;
        // 다음 프레임에 초록으로 바꾸고, 그 프레임이 그려지는 시점부터 잰다.
        rafId = requestAnimationFrame(() => {
          rafId = undefined;
          render('go');
          goAt = performance.now();
        });
      }, delay);
    }

    function falseStart(): void {
      clearTimers();
      falseStarts++;
      render('early');
    }

    function finish(): void {
      const avg = times.reduce((a, b) => a + b, 0) / times.length;
      const best = Math.min(...times);
      render('done', {
        title: `평균 ${fmt(avg)}`,
        sub: `최고 ${fmt(best)} · 부정 출발 ${falseStarts}회`,
      });
      onGameOver(Math.round(avg));
    }

    function handlePress(event: PointerEvent): void {
      // 마우스는 왼쪽 버튼만. 터치와 펜은 그대로 받는다.
      if (event.pointerType === 'mouse' && event.button !== 0) return;
      event.preventDefault();

      switch (phase) {
        case 'ready':
        case 'early':
        case 'result':
          startWaiting();
          break;
        case 'waiting':
          falseStart();
          break;
        case 'go': {
          // 누른 순간의 시각은 이벤트가 발생한 시점(event.timeStamp)으로 잰다.
          const ms = event.timeStamp - goAt;
          if (ms < MIN_HUMAN_MS) {
            falseStart();
            break;
          }
          times.push(ms);
          if (times.length >= ROUNDS) {
            finish();
          } else {
            render('result', { title: fmt(ms) });
          }
          break;
        }
        case 'done':
          break;
      }
    }

    pad.addEventListener('pointerdown', handlePress);
    // 모바일에서 길게 눌렀을 때 메뉴가 뜨지 않게
    pad.addEventListener('contextmenu', (e) => e.preventDefault());

    render('ready');
  },

  stop() {
    clearTimers();
  },
};

export default reaction;
