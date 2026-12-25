## 첫 접속과 화면 전환

- 웹 작업과 브라우저 검수는 Codex 내장 브라우저(@Browser)를 우선 사용한다. 사용자 요청 없이 외부 Chrome이나 Chrome for Testing 창을 실행하지 않는다.
- 로컬 링크를 전달하기 전에 해당 포트에서 정상 서버를 시작하고 Overview, Creator Scout, Plan, Growth Research를 미리 요청한다. 이전 빌드나 다른 프로젝트가 그 포트에서 응답하는지도 확인한다.
- 첫 HTML 응답부터 실제 탐색 메뉴와 요청한 화면의 본문을 렌더링한다. 핵심 데이터는 서버에서 먼저 읽고 브라우저가 전체 데이터를 다시 가져올 때까지 기다리게 하지 않는다. 별도 전체 화면 로더, 임시 메뉴, 가짜 데이터, 고정 지연을 넣지 않는다.
- 캐시·세션이 없는 첫 접속과 새로고침, 주요 화면 전환을 내장 브라우저에서 확인한다. 로딩·성공·실패 상태와 좁은 화면에서 오류 오버레이, 메뉴·레이아웃 깜빡임, 금지 라벨과 접힘 DOM을 확인한다.

## 사용자 화면의 내부 평가 정보

- 평가 근거, 확인 범위, 조사 범위, 근거 확인율, 신뢰도, 검증률, 평가 완료 및 이런 의미의 수치·라벨·카운트를 어떤 상태에서도 사용자 UI에 표시하지 않는다. 접힘 요소, 툴팁, 카드, 배지, 보조 문구에도 넣지 않는다.
- 실제 지원 적합도 점수와 구체적인 적합·부족 경험만 필요한 곳에 표시한다. 개인별 필수 조건은 확인된 상태에 맞춰 표시하고 내부 평가 차원, coverage, 출처와 불확실성 기록은 백엔드에 둔다.

## 제품 리서치 화면의 작성 기준

- AI 에이전트의 첫 화면은 현재 제품 기회를 한데 소개한다. 귀사 또는 경쟁 제품의 사용자 경험에서 언급된 불편을 자연스러운 한 단락으로 설명하고, 그에 대응하는 개선안을 나열한다. 누가 어떤 불편을 언급했는지 보관 자료에 맞춰 표현한다.
- 요약 다음에는 서로 다른 관점의 후속 질문 두 개를 보여준다. 각 질문에 구체적인 답을 바로 제공하고, 세부 설계가 필요한 경우 기존 제품 기회로 연결한다. 기회가 바뀌면 공개 제품 리서치 데이터의 요약과 후속 답변을 함께 업데이트한다.
- 한국어와 영어를 각각 자연스럽게 작성한다. 한 카드에서는 사용자가 막히는 상황 한 가지와 그에 맞는 기능을 다룬다. 대화체 서문과 장식용 번호를 줄이고, 각 선택지에서 할 수 있는 행동과 그 결과를 바로 읽을 수 있게 쓴다.
- 실패 복구에서는 완료한 결과와 수정 보존, 변경 반영 여부 확인, 실패한 단계부터 재시도를 구체적으로 설명한다. 사용료 이야기는 비용 기회에서 다룬다. 제품 제안은 실제 동작이나 실험 결과처럼 단정하지 않는다.
- 리뷰 원문, 외부 평가 점수, 출처 목록은 서버에 보관한다. 초기 HTML, 공개 JSON, 에이전트 API 응답, 접힘 요소와 툴팁에 포함하지 않는다. 후속 질문, 로딩, 성공, 실패에도 같은 문구 기준을 적용한다.
- 실패한 요청의 재시도는 해당 요청을 다시 실행하고 이전 답변과 성공한 변경을 유지한다. 수정 후에는 영어와 한국어, 좁은 화면, 선택지 전환, 재시도를 내장 브라우저에서 확인한다.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
