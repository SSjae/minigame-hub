import type { GameCategory, MiniGame } from './games/types';
import reaction from './games/reaction';

/** 필터 칩 순서 (게임이 하나도 없는 카테고리는 메인 화면에 표시되지 않는다) */
export const categories: GameCategory[] = ['퍼즐', '액션', '반응속도', '기억력'];

/** 사이트에 표시되는 게임 목록. 새 게임은 여기에 추가한다. */
export const games: MiniGame[] = [reaction];

export function findGame(id: string): MiniGame | undefined {
  return games.find((game) => game.id === id);
}
