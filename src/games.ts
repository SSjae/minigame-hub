import type { MiniGame } from './games/types';
import { createPlaceholderGame } from './games/placeholder';

/**
 * 사이트에 표시되는 게임 목록. 새 게임은 여기에 추가한다.
 * (지금은 모두 임시 게임 — 2단계부터 실제 게임으로 교체)
 */
export const games: MiniGame[] = [
  createPlaceholderGame({
    id: 'snake',
    title: '스네이크',
    description: '먹이를 먹고 몸을 길게 키워요',
    icon: '🐍',
    color: '#22c55e',
    higherIsBetter: true,
  }),
  createPlaceholderGame({
    id: '2048',
    title: '2048',
    description: '같은 숫자를 합쳐 2048을 만들어요',
    icon: '🔢',
    color: '#f59e0b',
    higherIsBetter: true,
  }),
  createPlaceholderGame({
    id: 'memory',
    title: '카드 짝 맞추기',
    description: '같은 그림 카드 두 장을 찾아요',
    icon: '🃏',
    color: '#8b5cf6',
    higherIsBetter: true,
  }),
  createPlaceholderGame({
    id: 'reaction',
    title: '반응 속도',
    description: '신호가 바뀌면 최대한 빨리 클릭해요',
    icon: '⚡',
    color: '#ef4444',
    higherIsBetter: false,
  }),
];

export function findGame(id: string): MiniGame | undefined {
  return games.find((game) => game.id === id);
}
