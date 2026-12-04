# Tiny Arcade (minigame-hub)

> 사이트 이름: **Tiny Arcade** · 부제: 미니게임 모음
> 저장소/폴더 이름은 `minigame-hub` 그대로 사용한다.

여러 미니게임을 한곳에 모아 놓은 웹사이트.
메인 화면에 게임 카드가 나열되어 있고, 카드를 누르면 해당 게임을 플레이한다.
로그인한 사용자는 게임별로 점수가 저장되고 순위표에 오른다.

- 저장소: https://github.com/SSjae/minigame-hub

---

## 1. 기술 스택

| 구분 | 사용 기술 | 역할 |
|---|---|---|
| 언어 | TypeScript 7 | 프론트엔드 전체 (게임 포함) |
| 빌드/개발 서버 | Vite 8 | 개발 중 자동 새로고침, 배포용 빌드 |
| 화면 전환 | 해시 라우팅 (직접 구현) | `#/`, `#/play/<게임id>` — 별도 서버 설정 없이 어디든 배포 가능 |
| 폰트 | `Pretendard`(본문, jsDelivr) · `Bricolage Grotesque`(로고·표지·큰 숫자, Google Fonts) | |
| 게임 그리기 | HTML Canvas / DOM | 게임 화면 |
| 로그인 | Supabase Auth | 이메일 로그인, 소셜 로그인(구글 등) |
| 데이터베이스 | Supabase (PostgreSQL) | 점수 저장, 순위 조회 |
| 배포 | Vercel 또는 Netlify (예정) | 정적 사이트 호스팅 |

### 이 조합을 고른 이유
- 브라우저 게임은 어차피 JavaScript로 만들어야 하므로 **언어를 하나로 통일**한다.
- Supabase가 로그인과 DB를 맡아 주므로 **서버 코드를 직접 작성할 필요가 거의 없다**.
- 표 형태 DB(PostgreSQL)라서 "게임별 상위 N명" 같은 **순위 조회가 쉽다**.

---

## 2. 화면 흐름

```
[메인 화면] 게임 카드 목록
     │  카드 클릭
     ▼
[게임 화면] 플레이 → 게임 오버 → 점수 전송(로그인 시)
     │
     ▼
[순위 화면] 해당 게임의 순위표
```

| 화면 | 내용 |
|---|---|
| 공통 헤더 | 로고, 메뉴(게임 / 랭킹), 게임 검색, 로그인 · 회원가입 |
| 메인 | 카테고리 필터 칩, 게임 카드 그리드(표지, 이름, 배지, 카테고리) |
| 로그인 | 이메일 / 소셜 로그인 |
| 게임 | 게임 플레이 영역, 현재 점수, 다시 하기 / 다른 게임 |
| 순위 | 게임별 TOP 순위, 내 순위 |

### 디자인 방향 — 갤러리 스타일
- 작품 갤러리 사이트를 참고한 구성: **UI는 흰 배경에 조용하게, 색과 개성은 게임 표지가 담당**
- 얇은 헤더 + 가운데 검색창, 회색 바 안의 **카테고리 필터 칩**(전체 / 퍼즐 / 액션 / 반응속도 / 기억력)
- **4열 그리드, 4:3 표지**(태블릿 3열 → 모바일 2열 → 좁은 폰 1열)
- 표지 아래 한 줄 정보: 아이콘 동그라미 + 이름 + `HOT`/`NEW` 배지 + 카테고리
- 마우스를 올리면 표지가 살짝 확대되고 "플레이 ▶" 표시
- 게임 표지는 `src/games/covers.ts`에서 SVG로 그린다 (큰 영문 타이포 + 게임 상징 도형). 실제 게임이 완성되면 캡처 이미지로 바꿔도 된다
- 검색은 헤더 검색창에서 이름 · 설명 · 카테고리로 바로 걸러진다
- 라이트 테마 하나만 사용, 색 값은 `src/style.css` 맨 위 `:root` 변수에 모여 있다

---

## 3. 폴더 구조

```
minigame-hub/
├─ index.html
├─ package.json
├─ tsconfig.json
├─ .gitignore
├─ .env                    ← Supabase 주소/anon 키 (git에 올리지 않음)
├─ .env.example            ← .env 양식 (값은 비워 두고 git에 올림)
├─ public/
│   └─ favicon.svg
└─ src/
   ├─ main.ts              ← 시작점, 공통 헤더, 화면 전환(해시 라우팅)
   ├─ style.css            ← 공통 스타일 (갤러리 디자인, 색 변수)
   ├─ games.ts             ← 게임 목록 등록, 카테고리 목록
   ├─ lib/                 ← (3단계~)
   │   ├─ supabase.ts      ← Supabase 연결
   │   ├─ auth.ts          ← 로그인/로그아웃, 현재 사용자
   │   └─ scores.ts        ← 점수 저장, 순위 조회
   ├─ pages/
   │   ├─ home.ts          ← 카테고리 필터, 검색, 게임 카드 그리드
   │   ├─ play.ts          ← 게임을 불러와 실행, 게임 오버 결과 표시
   │   ├─ login.ts         ← (3단계)
   │   └─ ranking.ts       ← (4단계) 게임별 순위표
   └─ games/
       ├─ types.ts         ← 게임 공통 규칙 (MiniGame 인터페이스, 카테고리)
       ├─ covers.ts        ← 게임 카드 표지 그림 (SVG, 예정 게임 표지도 미리 그려 둠)
       ├─ reaction/        ← 반응 속도 (완성) — 게임마다 폴더 하나
       │   ├─ index.ts     ← 게임 로직
       │   └─ style.css    ← 게임 전용 스타일
       └─ ...              ← snake/, 2048/, memory/ (예정)
```

> 표시가 `(N단계)`인 파일은 아직 만들지 않은 것.

---

## 4. 게임 공통 규칙

모든 게임은 같은 형태를 따른다. 새 게임을 추가할 때는
`src/games/` 아래에 폴더를 만들고 `src/games.ts`에 등록만 하면 된다.

```ts
// src/games/types.ts
export interface MiniGame {
  id: string;              // 'snake' — 주소(#/play/snake)와 DB의 games.id에 쓰임
  title: string;           // '스네이크'
  description: string;     // 한 줄 설명 (게임 화면, 검색에 쓰임)
  category: GameCategory;  // '퍼즐' | '액션' | '반응속도' | '기억력'
  icon: string;            // 작은 아이콘 이모지 (카드 아래 동그라미, 게임 화면 제목 옆)
  color: string;           // 대표색 (아이콘 동그라미 배경)
  cover: string;           // 카드 표지 그림 (SVG 마크업, 4:3) — covers.ts
  badge?: string;          // 카드 배지 (예: 'NEW', 'HOT')
  higherIsBetter: boolean; // 점수가 높을수록 좋은지 (반응 속도처럼 낮을수록 좋으면 false)
  formatScore?: (score: number) => string; // 점수 표시 형식 (예: 245 → '245ms'). 없으면 '245점'
  start(container: HTMLElement, onGameOver: (score: number) => void): void;
  stop(): void;            // 타이머, 이벤트 리스너 정리. 여러 번 호출돼도 안전해야 함
}
```

```ts
// src/games.ts
import reaction from './games/reaction';
export const games: MiniGame[] = [reaction /*, 새 게임 추가 */];
```

- 게임 화면(`pages/play.ts`)이 `start()`를 부르고, 게임이 `onGameOver(점수)`를 부르면
  결과 화면(점수, 다시 하기, 다른 게임)을 보여 준다.
- 화면을 떠나거나 다시 하기를 누르면 `stop()`이 호출된다.
- **완성된 게임만 목록에 올린다.** 아직 만들지 않은 게임은 등록하지 않는다.
- 메인 화면의 카테고리 칩은 게임이 하나 이상 있는 카테고리만 보인다.

---

## 5. 데이터베이스 설계 (Supabase)

사용자 계정은 Supabase Auth가 관리한다(`auth.users`).

### profiles — 사용자 공개 정보
| 컬럼 | 타입 | 설명 |
|---|---|---|
| id | uuid (PK, auth.users.id 참조) | 사용자 ID |
| nickname | text (unique) | 순위표에 보이는 이름 |
| created_at | timestamptz | 가입일 |

### games — 게임 목록
| 컬럼 | 타입 | 설명 |
|---|---|---|
| id | text (PK) | 'snake', '2048' 등 |
| title | text | 표시 이름 |
| higher_is_better | boolean | 점수 정렬 방향 |
| min_score | int (nullable) | 비정상 점수 거부용 하한 (예: 반응 속도 100ms 미만 거부) |
| max_score | int (nullable) | 비정상 점수 거부용 상한 |

### scores — 플레이 기록
| 컬럼 | 타입 | 설명 |
|---|---|---|
| id | bigint (PK) | |
| user_id | uuid (profiles.id 참조) | 누가 |
| game_id | text (games.id 참조) | 어떤 게임에서 |
| score | int | 몇 점 |
| created_at | timestamptz | 언제 |

- 순위: `scores`에서 `game_id`로 거른 뒤 사용자별 최고 점수를 정렬한다.
- 인덱스: `(game_id, score)`

### 접속 정보 (.env)
```
VITE_SUPABASE_URL=https://xxxx.supabase.co
VITE_SUPABASE_ANON_KEY=eyJ...
```
- `anon` 키는 브라우저 코드에 포함되어 **공개되는 키**다. 데이터 보호는 아래 RLS 규칙이 맡는다.
- `service_role` 키는 모든 권한을 가진 관리자 키이므로 **프론트엔드 코드나 .env에 절대 넣지 않는다.**
- 배포 시에는 Vercel/Netlify 대시보드의 환경 변수 설정에 같은 값을 입력한다.

### 보안 (Row Level Security)
- `scores`: 누구나 조회 가능, **자기 자신의 기록만** 추가 가능, 수정/삭제 불가
- `profiles`: 누구나 조회 가능, 자기 것만 수정 가능
- `games`: 조회만 가능

---

## 6. 점수 조작 대응

브라우저에서 계산한 점수는 조작할 수 있다. 단계별로 대응한다.

1. **초기**: DB에서 `min_score` ~ `max_score` 범위를 벗어난 점수 거부, 너무 짧은 간격의 연속 제출 제한
2. **나중에 필요하면**: Supabase Edge Function으로 점수를 받아 서버에서 검증
   (플레이 시간, 입력 기록 등 확인)

---

## 7. 개발 순서

- [x] **1단계 — 뼈대**: Vite + TypeScript 프로젝트 생성, 메인 화면 카드 목록, 화면 전환
  (당시 임시 게임 4개로 시작 → 2단계 이후 완성 안 된 임시 게임은 제거)
- [x] **2단계 — 첫 게임**: 게임 공통 규칙 정의, 첫 미니게임 1개 완성 (로그인 없이)
  → **반응 속도** 완성 (아래 "완성된 게임" 참고)
- [ ] **3단계 — 로그인**: Supabase 프로젝트 생성, 로그인/로그아웃, 닉네임 설정
- [ ] **4단계 — 점수/순위**: 점수 저장, 게임별 순위표, 내 최고 점수 표시
- [ ] **5단계 — 게임 추가**: 미니게임 2~3개 더 추가
- [ ] **6단계 — 배포**: Vercel/Netlify에 배포, 도메인 연결
- [ ] **나중에 — 보드게임**: 혼자 하는 미니게임을 충분히 갖춘 뒤 추가 (아래 참고)

### 완성된 게임

**반응 속도** (`src/games/reaction/`)
- 5라운드, 점수 = 5회 평균 반응 시간(ms), **낮을수록 좋음**
- 빨간 화면 "기다리세요…" → 1.5~4초 뒤 무작위로 초록 "지금 누르세요!" → 누른 시간 기록
- 부정 출발: 빨간 화면에서 누르거나 100ms 미만으로 누르면 그 라운드만 다시
- 입력: **마우스 클릭, 모바일 터치만** (키보드 입력 없음). 누르는 순간(`pointerdown`)을 기록
- 정확도: 초록 화면이 그려지는 프레임 시각부터, 이벤트 발생 시각(`event.timeStamp`)까지 잰다
- 결과: 평균, 최고 기록, 부정 출발 횟수

### 후보 미니게임
- 스네이크
- 2048
- 카드 짝 맞추기 (메모리)
- 반응 속도 테스트
- 지뢰찾기
- 플래피 스타일 점프 게임

> 당분간은 **혼자 할 수 있는 미니게임**만 만든다.

### 나중에 — 보드게임 계획
- 루미큐브, 티츄, 렉시오 같은 방식의 게임을 참고하되, **상표인 이름 · 로고 · 카드/타일 디자인은 쓰지 않고**
  규칙 방식만 참고한 자체 게임으로 만든다. (예: 숫자 타일 조합 게임, 패 털기 카드 게임)
- 순서: **AI(봇) 대전 먼저** → 규칙 엔진이 안정되면 온라인 실시간 대전
- 온라인 대전에 필요한 것: Supabase Realtime, 서버에서 카드 섞기 · 분배 · 규칙 검사(상대 패 숨기기), 방/대기실, 재접속 처리
- 순위는 최고 점수 대신 승률 또는 레이팅
- 카테고리에 `보드게임` 추가

---

## 8. 실행 방법

필요한 것: Node.js, Git

```powershell
npm install      # 처음 한 번 (패키지 설치)
npm run dev      # 개발 서버 실행 → http://localhost:5173
npm run build    # 타입 검사 + 배포용 파일 생성 (dist/)
```
