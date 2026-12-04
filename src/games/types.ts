/** 게임 카테고리 (메인 화면 필터 칩) */
export type GameCategory = '퍼즐' | '액션' | '반응속도' | '기억력';

/** 모든 미니게임이 따라야 하는 형태 */
export interface MiniGame {
  /** 고유 ID. 주소(#/play/<id>)와 DB의 games.id에 쓰인다. */
  id: string;
  /** 표시 이름 */
  title: string;
  /** 한 줄 설명 (게임 화면, 검색에 쓰임) */
  description: string;
  /** 카테고리 */
  category: GameCategory;
  /** 작은 아이콘(이모지). 카드 아래 동그라미와 게임 화면 제목 옆에 쓰인다. */
  icon: string;
  /** 대표색. 아이콘 동그라미 배경 */
  color: string;
  /** 카드 표지 그림 (SVG 마크업, 4:3 비율) */
  cover: string;
  /** 카드에 붙는 작은 배지 (예: 'NEW', 'HOT') */
  badge?: string;
  /** 점수가 높을수록 좋은지 (반응 속도처럼 낮을수록 좋으면 false) */
  higherIsBetter: boolean;
  /** 점수를 화면에 보여 줄 형식 (예: 245 → '245ms'). 없으면 '245점' */
  formatScore?: (score: number) => string;
  /** container 안에 게임을 그리고 시작한다. 끝나면 onGameOver(점수)를 호출한다. */
  start(container: HTMLElement, onGameOver: (score: number) => void): void;
  /** 타이머, 이벤트 리스너 등을 정리한다. 여러 번 호출돼도 안전해야 한다. */
  stop(): void;
}
