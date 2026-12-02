# ASCEND · 66일 각성 프로그램

게임처럼 레벨업하는 개인용 자기계발 웹앱입니다.
처음에 질문에 답하면 나에게 맞는 일일 퀘스트가 주어지고, 퀘스트를 인증하면 경험치와 스탯이 오르고 랭크(E → S)에 따라 캐릭터가 진화합니다.

- 파일 1개(`index.html`)로 동작합니다. 서버·DB가 필요 없습니다.
- 모든 기록은 **이 기기의 브라우저(localStorage)에만** 저장됩니다.

## 주요 기능

| 기능 | 설명 |
|---|---|
| 온보딩 | 3개 챕터, 약 20개 질문 (현재 상태 → 바꾸고 싶은 것 → 도전 방식) |
| 플레이어 분석 | 초기 스탯 레이더, 강점·약점, 위험 패턴, If-Then 계획, 66일 로드맵 |
| 일일 퀘스트 | 수면 핵심 습관 → 끊고 싶은 습관 → 1순위 영역 순으로 자동 구성, 하루는 새벽 4시에 바뀜 |
| 메인 퀘스트 | 내가 적은 목표를 매일 집중 타이머로 진행 (D-day 표시) |
| 인증 방식 | 확인 / 앱 내 타이머 완료 / 최소 글자수 기록 |
| 난이도 | Lv1~4, 도전 방식에 따라 7~21일마다 상승, 최근 7일 달성률 50% 미만이면 자동으로 하향 |
| 실패 처리 | 하루 놓치면 회복 퀘스트, 이틀 연속이면 연속 기록 초기화, Hard Mode는 XP 패널티 |
| 충동 대응 | 3분 충동 파도타기(urge surfing) + 미리 정한 대체 행동 |
| 기록 | 14일 달성 그래프, 스탯별 횟수, CSV 내보내기, 백업/복원 |
| 캐릭터 | 오리지널 SVG 캐릭터, 6단계 랭크(E·D·C·B·A·S)마다 외형 진화 |

## 설계 근거

| 앱 규칙 | 근거 |
|---|---|
| 66일 프로그램, 하루 놓쳐도 회복 가능 | Lally et al. (2010) 습관 자동화 평균 66일, 개인차 18~254일, 한 번 놓친 것은 큰 영향 없음 |
| 모든 퀘스트에 IF-THEN 표시 | Gollwitzer & Sheeran (2006) 실행 의도 메타분석 |
| 목표 장애물 질문 → 계획 | Oettingen의 WOOP / MCII |
| Lv1을 아주 쉽게 | Fogg Behavior Model (B = MAP) |
| 나쁜 습관은 환경·마찰부터 | Wendy Wood, 습관은 맥락을 바꿀 때 변함 |
| 충동 파도타기 | Marlatt · Bowen, Mindfulness-Based Relapse Prevention |
| 회복 퀘스트 | Breines & Chen (2012), 자기 연민이 개선 동기를 높임 |
| 새 주·새 달 알림 | Dai, Milkman & Riis (2014), Fresh Start Effect |
| 즐거운 활동 퀘스트 | 행동 활성화(Behavioral Activation) |
| 수면 퀘스트 | CBT-I 자극 조절 (일정한 기상 시간, 침대 = 잠) |

> 이 앱은 의료·심리 치료를 대신하지 않습니다.

## 파일 구성

```
ascend/
├── index.html        앱 전체
├── manifest.json     앱 이름·아이콘 (홈 화면 설치용)
├── sw.js             오프라인 실행용 service worker
├── icons/            앱 아이콘 (192, 512, maskable, apple-touch-icon)
├── chars/            랭크별 캐릭터 이미지 (rank-E ~ rank-S.webp)
└── README.md
```

## GitHub Pages로 배포하기

1. GitHub에서 새 repository를 만듭니다 (예: `ascend`).
2. 압축을 푼 `ascend` 폴더 **안의 파일과 `icons` 폴더를 전부** 업로드합니다 (**Add file → Upload files**에 드래그). `icons` 폴더가 빠지면 아이콘이 안 나와요.
3. **Settings → Pages → Build and deployment**에서 Source를 `Deploy from a branch`, Branch를 `main` / `(root)`로 설정하고 Save를 누릅니다.
4. 1~2분 뒤 `https://<내아이디>.github.io/ascend/` 에서 열립니다.
5. 휴대폰에서 열고 앱으로 설치합니다. 앱 안의 **설정 탭 → INSTALL**에도 같은 안내가 있습니다.
   - 안드로이드: Chrome → ⋮ 메뉴 → **앱 설치** (또는 홈 화면에 추가)
   - 아이폰: **Safari** → 공유 버튼 → **홈 화면에 추가**
   - 카카오톡으로 받은 링크는 카톡 안 브라우저로 열리기 때문에, "다른 브라우저로 열기"로 Chrome/Safari에서 열어야 설치할 수 있어요.

## 앱을 수정한 뒤 다시 올릴 때

`sw.js` 맨 위의 `VERSION = 'ascend-v1'`을 `ascend-v2`처럼 바꿔서 함께 올려주세요. 그래야 이미 설치한 사람들의 저장된 파일도 새 버전으로 바뀝니다. 기록(localStorage)은 그대로 유지됩니다.

> repository를 public으로 두면 누구나 주소로 앱에 들어올 수 있지만, 기록은 각자의 브라우저에만 저장되기 때문에 내 기록을 다른 사람이 볼 수는 없습니다.

## 데이터 구조 (분석용)

CSV 내보내기 컬럼: `date, quest_id, quest, stat, xp, timestamp`
→ 요일별·시간대별 달성률, 스탯별 성장 같은 분석에 바로 쓸 수 있습니다.

## 커스터마이징

- 미션 추가·수정: `index.html`의 `MISSIONS` 배열 (영역, 스탯, 시간대, 인증 방식, 4단계 난이도)
- 질문 수정: `Q` 배열
- 레벨 곡선: `need(lv)` 함수 / 랭크 구간: `RANKS`
- 캐릭터 이미지: `chars/rank-E.webp` ~ `rank-S.webp`를 같은 이름의 새 이미지로 바꾸면 됩니다 (투명 배경, 세로 2:3 비율 권장). 이미지를 못 불러오면 `charSVG()`로 그린 기본 캐릭터가 대신 나옵니다.
