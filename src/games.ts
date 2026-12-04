import type { GameCategory, MiniGame } from './games/types';
import { createPlaceholderGame } from './games/placeholder';
import { covers } from './games/covers';

/** 필터 칩 순서 */
export const categories: GameCategory[] = ['퍼즐', '액션', '반응속도', '기억력'];

/**
 * 사이트에 표시되는 게임 목록. 새 게임은 여기에 추가한다.
 * (지금은 모두 임시 게임 — 2단계부터 실제 게임으로 교체)
 */
export const games: MiniGame[] = [
  createPlaceholderGame({
    id: 'snake',
    title: '스네이크',
    description: '먹이를 먹고 몸을 길게 키워요',
    category: '액션',
    icon: '🐍',
    color: '#c8f53c',
    cover: covers.snake,
    badge: 'HOT',
    higherIsBetter: true,
  }),
  createPlaceholderGame({
    id: '2048',
    title: '2048',
    description: '같은 숫자를 합쳐 2048을 만들어요',
    category: '퍼즐',
    icon: '🔢',
    color: '#ff8a3d',
    cover: covers['2048'],
    higherIsBetter: true,
  }),
  createPlaceholderGame({
    id: 'memory',
    title: '카드 짝 맞추기',
    description: '같은 그림 카드 두 장을 찾아요',
    category: '기억력',
    icon: '🃏',
    color: '#b9a6ff',
    cover: covers.memory,
    higherIsBetter: true,
  }),
  createPlaceholderGame({
    id: 'reaction',
    title: '반응 속도',
    description: '신호가 바뀌면 최대한 빨리 클릭해요',
    category: '반응속도',
    icon: '⚡',
    color: '#ff6b6b',
    cover: covers.reaction,
    badge: 'NEW',
    higherIsBetter: false,
  }),
];

export function findGame(id: string): MiniGame | undefined {
  return games.find((game) => game.id === id);
}
