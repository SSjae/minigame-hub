/** 모든 미니게임이 따라야 하는 형태 */
export interface MiniGame {
  /** 고유 ID. 주소(#/play/<id>)와 DB의 games.id에 쓰인다. */
  id: string;
  /** 표시 이름 */
  title: string;
  /** 카드에 보이는 한 줄 설명 */
  description: string;
  /** 카드 썸네일 자리에 보일 이모지 */
  icon: string;
  /** 카드 썸네일 배경색 */
  color: string;
  /** 점수가 높을수록 좋은지 (반응 속도처럼 낮을수록 좋으면 false) */
  higherIsBetter: boolean;
  /** container 안에 게임을 그리고 시작한다. 끝나면 onGameOver(점수)를 호출한다. */
  start(container: HTMLElement, onGameOver: (score: number) => void): void;
  /** 타이머, 이벤트 리스너 등을 정리한다. 여러 번 호출돼도 안전해야 한다. */
  stop(): void;
}
