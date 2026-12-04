/**
 * 게임 카드 표지 그림 (SVG, 4:3).
 * 실제 게임을 완성하면 게임 화면 캡처 이미지로 바꿔도 된다.
 * snake / 2048 / memory 표지는 아직 만들지 않은 게임용으로 미리 그려 둔 것.
 */

const FONT = `font-family="'Bricolage Grotesque', 'Pretendard Variable', sans-serif" font-weight="800"`;

function svg(body: string, label: string): string {
  return `<svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice" role="img" aria-label="${label}">${body}</svg>`;
}

const snake = svg(
  `<rect width="400" height="300" fill="#c8f53c"/>
   <g fill="#0f3d1e" opacity=".08">
     ${Array.from({ length: 10 }, (_, i) => `<rect x="${i * 40}" y="0" width="1.5" height="300"/>`).join('')}
     ${Array.from({ length: 8 }, (_, i) => `<rect x="0" y="${i * 40}" width="400" height="1.5"/>`).join('')}
   </g>
   <text x="22" y="98" ${FONT} font-size="100" letter-spacing="-5" fill="#0f3d1e">SNAKE</text>
   <path d="M30 252 H170 V196 H300 V150" stroke="#0f3d1e" stroke-width="24" fill="none" stroke-linejoin="miter" stroke-linecap="square"/>
   <circle cx="303" cy="146" r="4" fill="#c8f53c"/>
   <rect x="338" y="138" width="24" height="24" rx="4" fill="#ff4d3d"/>`,
  '스네이크 표지',
);

const tiles: [string, string, string][] = [
  ['2', '#fff3e6', '#3b1d00'],
  ['4', '#ffe2c4', '#3b1d00'],
  ['8', '#ffc58f', '#3b1d00'],
  ['16', '#ffffff', '#ff6a00'],
  ['32', '#3b1d00', '#ffffff'],
];

const game2048 = svg(
  `<rect width="400" height="300" fill="#ff8a3d"/>
   ${tiles
     .map(
       ([n, bg, fg], i) => `
     <rect x="${26 + i * 72}" y="34" width="62" height="62" rx="10" fill="${bg}"/>
     <text x="${57 + i * 72}" y="76" ${FONT} font-size="${n.length > 1 ? 24 : 28}" text-anchor="middle" fill="${fg}">${n}</text>`,
     )
     .join('')}
   <text x="18" y="262" ${FONT} font-size="150" letter-spacing="-8" fill="#3b1d00">2048</text>`,
  '2048 표지',
);

const memory = svg(
  `<rect width="400" height="300" fill="#6e4bff"/>
   <g transform="translate(150 118) rotate(-18)">
     <rect x="-46" y="-62" width="92" height="124" rx="10" fill="#fff"/>
     <text y="20" ${FONT} font-size="58" text-anchor="middle" fill="#ff4f7b">♥</text>
   </g>
   <g transform="translate(330 112) rotate(14)">
     <rect x="-46" y="-62" width="92" height="124" rx="10" fill="#ffd84d" stroke="#1b1240" stroke-width="4"/>
     <rect x="-32" y="-48" width="64" height="96" rx="6" fill="none" stroke="#1b1240" stroke-width="3" stroke-dasharray="6 6"/>
   </g>
   <g transform="translate(240 104) rotate(-2)">
     <rect x="-46" y="-62" width="92" height="124" rx="10" fill="#fff"/>
     <text y="20" ${FONT} font-size="58" text-anchor="middle" fill="#6e4bff">★</text>
   </g>
   <text x="22" y="272" ${FONT} font-size="78" letter-spacing="-4" fill="#ffffff">MEMORY</text>`,
  '카드 짝 맞추기 표지',
);

const reaction = svg(
  `<rect width="400" height="300" fill="#111111"/>
   <circle cx="292" cy="118" r="114" fill="none" stroke="#ff3b3b" stroke-width="2" opacity=".15"/>
   <circle cx="292" cy="118" r="92" fill="none" stroke="#ff3b3b" stroke-width="3" opacity=".35"/>
   <circle cx="292" cy="118" r="70" fill="#ff3b3b"/>
   <polygon points="300,66 262,126 290,126 280,170 322,104 294,104" fill="#ffe14d"/>
   <text x="26" y="56" font-family="ui-monospace, Consolas, monospace" font-size="18" fill="#8a8a8a">BEST 212ms</text>
   <text x="22" y="266" ${FONT} font-size="104" letter-spacing="-5" fill="#ffffff">REACT</text>`,
  '반응 속도 표지',
);

export const covers = {
  snake,
  '2048': game2048,
  memory,
  reaction,
};
