export type Task={id:string;en:string;ko:string;start:number;end:number;done:boolean;kind:string;sourceUrl?:string;channels?:string[];steps?:string[];stepsKo?:string[];status?:"planned"|"active"|"approval"|"waiting";progressDay?:number;phase?:number;milestones?:{day:number;en:string;ko:string}[];dependsOn?:string[];repeatEvery?:number;workDays?:number};
export const roadmapPhases:string[][]=[
  [
    "Foundation",
    "초기 세팅"
  ],
  [
    "Acquisition",
    "유입 확대"
  ],
  [
    "Conversion & retention",
    "전환 및 재방문"
  ],
  [
    "Growth operations",
    "성과 관리"
  ]
];
export const initial:Task[]=[
  {
    "id": "product-preview",
    "phase": 0,
    "start": 1,
    "end": 1,
    "kind": "research",
    "en": "Preview the Eigent workspace",
    "ko": "Eigent 워크스페이스 체험",
    "channels": [
      "product",
      "docs"
    ],
    "steps": [
      "Run one real task end to end in the desktop app.",
      "Note where a run stalls or needs approval."
    ],
    "stepsKo": [
      "데스크톱 앱에서 실제 작업 하나를 끝까지 실행합니다.",
      "작업이 멈추거나 승인이 필요한 지점을 메모합니다."
    ],
    "status": "planned",
    "done": true
  },
  {
    "id": "eval-rubric",
    "phase": 0,
    "start": 5,
    "end": 16,
    "kind": "documentation",
    "en": "Write the task success rubric",
    "ko": "작업 성공 기준 루브릭 작성",
    "channels": [
      "docs",
      "product"
    ],
    "steps": [
      "Define pass, partial and fail criteria for five tasks.",
      "Store it beside the eval set so reviewers score the same way."
    ],
    "stepsKo": [
      "대표 작업 다섯 개의 통과·부분·실패 기준을 정합니다.",
      "리뷰어가 같게 채점하도록 평가 세트 옆에 둡니다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "task-taxonomy"
    ]
  },
  {
    "id": "task-taxonomy",
    "phase": 0,
    "start": 1,
    "end": 8,
    "kind": "research",
    "en": "Map high-value agent use cases",
    "ko": "고가치 에이전트 사용 사례 정리",
    "channels": [
      "github",
      "product"
    ],
    "steps": [
      "Collect 20 real user tasks from issues and community.",
      "Cluster them by job, frequency and where agents fail."
    ],
    "stepsKo": [
      "이슈와 커뮤니티에서 실제 작업 20개를 모읍니다.",
      "목적, 빈도, 실패 지점 기준으로 묶습니다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "product-preview"
    ]
  },
  {
    "id": "failure-tags",
    "phase": 0,
    "start": 9,
    "end": 22,
    "kind": "research",
    "en": "Tag failure cases from live runs",
    "ko": "실행 실패 사례 유형화",
    "channels": [
      "product",
      "analytics"
    ],
    "steps": [
      "Label 100 failed or corrected runs by failure type.",
      "Group them into a short taxonomy the team can reuse."
    ],
    "stepsKo": [
      "실패하거나 사람이 고친 실행 100건을 라벨링합니다.",
      "팀이 재사용할 짧은 실패 유형으로 묶습니다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "task-taxonomy",
      "eval-rubric"
    ]
  },
  {
    "id": "funnel-baseline",
    "phase": 0,
    "start": 3,
    "end": 10,
    "kind": "analytics",
    "en": "Instrument the task funnel",
    "ko": "작업 퍼널 이벤트 계측",
    "channels": [
      "analytics",
      "docs"
    ],
    "steps": [
      "Define events from install to first completed task.",
      "Ship the tracking plan in PostHog and confirm events arrive."
    ],
    "stepsKo": [
      "설치부터 첫 작업 완료까지 이벤트를 정의합니다.",
      "PostHog 추적 계획을 배포하고 수집을 확인합니다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "product-preview"
    ]
  },
  {
    "id": "use-case-pages",
    "phase": 1,
    "start": 12,
    "end": 30,
    "kind": "building",
    "en": "Ship use case landing pages",
    "ko": "사용 사례 랜딩 페이지 제작",
    "channels": [
      "analytics"
    ],
    "steps": [
      "Publish three pages built from real finished tasks.",
      "Each page shows the prompt, the agent steps and the result."
    ],
    "stepsKo": [
      "실제로 끝낸 작업 세 개로 페이지를 만듭니다.",
      "프롬프트, 에이전트 단계, 결과물을 함께 보여 줍니다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "task-taxonomy",
      "funnel-baseline"
    ]
  },
  {
    "id": "quickstart-rewrite",
    "phase": 1,
    "start": 18,
    "end": 36,
    "kind": "documentation",
    "en": "Rewrite the first-run quickstart",
    "ko": "첫 실행 가이드 다시 쓰기",
    "channels": [
      "docs",
      "product"
    ],
    "steps": [
      "Rewrite setup as five steps to a finished task.",
      "Cut any step the first successful run does not need."
    ],
    "stepsKo": [
      "설치를 작업 완료까지 다섯 단계로 다시 씁니다.",
      "첫 성공에 필요 없는 단계는 덜어 냅니다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "task-taxonomy",
      "funnel-baseline"
    ]
  },
  {
    "id": "community-seed",
    "phase": 1,
    "start": 12,
    "end": 20,
    "kind": "seeding",
    "en": "Seed launch posts in agent communities",
    "ko": "에이전트 커뮤니티에 글 시딩",
    "channels": [
      "reddit",
      "discord"
    ],
    "steps": [
      "Share one honest build story in two communities.",
      "Answer every comment and log the repeated questions."
    ],
    "stepsKo": [
      "두 커뮤니티에 솔직한 제작기를 하나씩 올립니다.",
      "모든 댓글에 답하고 반복 질문을 기록합니다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "task-taxonomy"
    ]
  },
  {
    "id": "demo-video",
    "phase": 1,
    "start": 14,
    "end": 26,
    "kind": "video",
    "en": "Record a three-minute task demo",
    "ko": "3분 작업 데모 영상 제작",
    "channels": [
      "youtube",
      "product"
    ],
    "steps": [
      "Record one task from prompt to finished file.",
      "Cut it to three minutes and put it on the homepage."
    ],
    "stepsKo": [
      "프롬프트부터 결과물까지 한 작업을 녹화합니다.",
      "3분으로 편집해 홈페이지에 올립니다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "use-case-pages",
      "task-taxonomy"
    ]
  },
  {
    "id": "weekly-eval",
    "phase": 2,
    "start": 22,
    "end": 90,
    "kind": "testing",
    "en": "Run the weekly agent eval",
    "ko": "주간 에이전트 평가 실행",
    "channels": [
      "product",
      "slack"
    ],
    "steps": [
      "Score this week's sample of runs on the rubric.",
      "Publish the pass rate and top failure types to the team."
    ],
    "stepsKo": [
      "이번 주 실행 표본을 루브릭으로 채점합니다.",
      "통과율과 주요 실패 유형을 팀에 공유합니다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "eval-rubric",
      "failure-tags"
    ],
    "repeatEvery": 7
  },
  {
    "id": "correction-queue",
    "phase": 2,
    "start": 30,
    "end": 58,
    "kind": "building",
    "en": "Launch the human correction queue",
    "ko": "사람 수정 데이터 수집 큐 구축",
    "channels": [
      "product",
      "analytics"
    ],
    "steps": [
      "Let users flag a run and rewrite the wrong step.",
      "Route corrections into one queue with quality checks."
    ],
    "stepsKo": [
      "사용자가 실행을 신고하고 틀린 단계를 고쳐 씁니다.",
      "수정 데이터를 품질 검사와 함께 한 큐로 모읍니다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "failure-tags",
      "eval-rubric"
    ]
  },
  {
    "id": "onboarding-checklist",
    "phase": 2,
    "start": 25,
    "end": 42,
    "kind": "building",
    "en": "Add a first-task checklist",
    "ko": "첫 작업 체크리스트 추가",
    "channels": [
      "product",
      "analytics"
    ],
    "steps": [
      "Guide new users to one finished task in five steps.",
      "Show it only until the first task completes."
    ],
    "stepsKo": [
      "신규 사용자를 다섯 단계로 첫 작업 완료까지 안내합니다.",
      "첫 작업이 끝나면 체크리스트를 숨깁니다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "funnel-baseline",
      "task-taxonomy"
    ]
  },
  {
    "id": "upgrade-prompt",
    "phase": 2,
    "start": 46,
    "end": 68,
    "kind": "conversion",
    "en": "Test an in-flow upgrade prompt",
    "ko": "업그레이드 유도 문구 실험",
    "channels": [
      "product",
      "analytics"
    ],
    "steps": [
      "Show a plan prompt when a task hits the limit.",
      "Compare a usage-based message against the current one."
    ],
    "stepsKo": [
      "작업이 한도에 닿을 때 요금제 안내를 보여 줍니다.",
      "사용량 기준 문구와 현재 문구를 비교합니다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "funnel-baseline",
      "onboarding-checklist"
    ]
  },
  {
    "id": "retry-experiment",
    "phase": 2,
    "start": 30,
    "end": 52,
    "kind": "experiment",
    "en": "Test guided retry on failed runs",
    "ko": "실패 실행 재시도 안내 실험",
    "channels": [
      "product",
      "analytics"
    ],
    "steps": [
      "Offer a one-click retry with the failure hint shown.",
      "A/B test it on failed runs and compare completion rate."
    ],
    "stepsKo": [
      "실패 이유를 보여 주고 원클릭 재시도를 제공합니다.",
      "실패 실행에서 A/B 테스트로 완료율을 비교합니다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "failure-tags",
      "eval-rubric"
    ]
  },
  {
    "id": "weekly-review",
    "phase": 3,
    "start": 8,
    "end": 90,
    "kind": "monitoring",
    "en": "Review funnel metrics weekly",
    "ko": "매주 퍼널 지표 점검",
    "channels": [
      "analytics",
      "slack"
    ],
    "steps": [
      "Review activation, task success and return rate.",
      "Pick one bottleneck and one fix for the next week."
    ],
    "stepsKo": [
      "활성화, 작업 성공률, 재방문율을 확인합니다.",
      "다음 주에 고칠 병목 하나와 해결책을 정합니다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "funnel-baseline"
    ],
    "repeatEvery": 7
  },
  {
    "id": "pricing-test",
    "phase": 3,
    "start": 55,
    "end": 78,
    "kind": "campaign",
    "en": "Test packaging for the pro plan",
    "ko": "프로 요금제 구성 실험",
    "channels": [
      "analytics"
    ],
    "steps": [
      "Compare two task-limit tiers on the pricing page.",
      "Split traffic for two weeks and read conversion."
    ],
    "stepsKo": [
      "가격 페이지에서 작업 한도 기준 두 안을 비교합니다.",
      "2주간 트래픽을 나눠 전환율을 확인합니다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "weekly-review",
      "funnel-baseline"
    ]
  },
  {
    "id": "monthly-report",
    "phase": 3,
    "start": 30,
    "end": 90,
    "kind": "documentation",
    "en": "Publish the monthly flywheel report",
    "ko": "월간 플라이휠 리포트 발행",
    "channels": [
      "docs",
      "analytics"
    ],
    "steps": [
      "Summarize usage, failures and fixes shipped.",
      "Share what the data changed in the roadmap."
    ],
    "stepsKo": [
      "사용량, 실패 유형, 반영한 개선을 요약합니다.",
      "데이터가 로드맵을 어떻게 바꿨는지 공유합니다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "weekly-review",
      "funnel-baseline"
    ],
    "repeatEvery": 30
  },
  {
    "id": "roadmap-review",
    "phase": 3,
    "start": 62,
    "end": 90,
    "kind": "planning",
    "en": "Set the next quarter roadmap",
    "ko": "다음 분기 로드맵 확정",
    "channels": [
      "docs",
      "slack"
    ],
    "steps": [
      "Prioritize the top failure types by impact.",
      "Bring one PRD and a metric per item to review."
    ],
    "stepsKo": [
      "임팩트가 큰 실패 유형부터 우선순위를 정합니다.",
      "항목마다 PRD 한 장과 지표를 붙여 검토합니다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "weekly-eval",
      "monthly-report"
    ]
  },
  {
    "id": "partner-pilots",
    "phase": 3,
    "start": 50,
    "end": 84,
    "kind": "partner",
    "en": "Recruit three design partner teams",
    "ko": "디자인 파트너 팀 세 곳 모집",
    "channels": [
      "gmail",
      "slack"
    ],
    "steps": [
      "Invite three teams to run weekly real tasks.",
      "Trade feedback calls for early access to new features."
    ],
    "stepsKo": [
      "세 팀을 초대해 매주 실제 작업을 돌려 보게 합니다.",
      "피드백 미팅 대신 새 기능을 먼저 제공합니다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "use-case-pages",
      "task-taxonomy"
    ]
  }
];

const roadmapVersion = "20261223-eigent-v1";

/** Reads the saved plan only when it belongs to this roadmap revision; otherwise restores the generated defaults. */
export function readStoredStrategyTasks(): Task[] {
  try {
    const key = 'eigent-growth-strategy-v1';
    const revisionKey = 'eigent-growth-strategy-revision';
    const raw = localStorage.getItem(key);
    if (raw && localStorage.getItem(revisionKey) === roadmapVersion) {
      const saved: Task[] = JSON.parse(raw);
      if (Array.isArray(saved) && saved.every(task => task && typeof task.id === 'string' &&
        typeof task.en === 'string' && Number.isFinite(task.start) && Number.isFinite(task.end))) return saved;
    }
    localStorage.setItem(key, JSON.stringify(initial));
    localStorage.setItem(revisionKey, roadmapVersion);
  } catch { /* Use defaults if the saved plan is unreadable. */ }
  return initial;
}

export const planDetails:Record<string,{priority:string;evidence:string;evidenceKo:string;hypothesis:string;hypothesisKo:string;brief:string;briefKo:string;kpi:string;kpiKo:string;gate:string;gateKo:string;url:string}>=
{
  "product-preview": {
    "priority": "",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Install Eigent, connect a model and finish one real multi-step task to feel the agent loop and approval flow first hand.",
    "briefKo": "Eigent를 설치하고 모델을 연결해 멀티스텝 작업 하나를 끝까지 해 보며 에이전트 루프와 승인 흐름을 직접 느낍니다.",
    "kpi": "1 real task finished, with notes on blockers",
    "kpiKo": "실제 작업 1건 완료와 막힌 지점 메모",
    "gate": "",
    "gateKo": "",
    "url": "/"
  },
  "eval-rubric": {
    "priority": "P0",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Turn the use case map into a scoring rubric that separates a successful task from a partial or failed run, so evaluation results can become training signal.",
    "briefKo": "사용 사례 지도를 채점 루브릭으로 바꿔 성공·부분 성공·실패를 구분하고, 평가 결과가 학습 신호로 쓰일 수 있게 합니다.",
    "kpi": "Rubric covers 5 tasks with 3 scoring levels",
    "kpiKo": "작업 5개에 대한 3단계 채점 기준 완성",
    "gate": "Reviewed with research before the first eval run",
    "gateKo": "첫 평가 실행 전 리서치 팀과 검토",
    "url": "/market-research/search"
  },
  "task-taxonomy": {
    "priority": "P0",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Collect real tasks users attempt, then abstract which general-purpose agent use cases are high value and worth product focus.",
    "briefKo": "사용자가 실제로 시도하는 작업을 모아, 어떤 범용 에이전트 사용 사례가 가치 있고 제품이 집중할 만한지 정리합니다.",
    "kpi": "20 tasks clustered into 5 or fewer use case families",
    "kpiKo": "작업 20개를 5개 이하 사용 사례군으로 묶음",
    "gate": "",
    "gateKo": "",
    "url": "/market-research/opportunities"
  },
  "failure-tags": {
    "priority": "P0",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Read failed and human-corrected runs and label why they broke, building the failure taxonomy the eval and training loops both depend on.",
    "briefKo": "실패하거나 사람이 고친 실행을 읽고 왜 깨졌는지 라벨을 붙여, 평가와 학습 루프가 함께 쓰는 실패 분류를 만듭니다.",
    "kpi": "100 runs labelled across a reusable failure taxonomy",
    "kpiKo": "실행 100건 라벨링과 재사용 가능한 실패 유형 정리",
    "gate": "",
    "gateKo": "",
    "url": "/market-research/competitors"
  },
  "funnel-baseline": {
    "priority": "P0",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Define and ship the event plan that follows a user from install to the first completed task, so every later test has a baseline.",
    "briefKo": "설치부터 첫 작업 완료까지 사용자를 따라가는 이벤트 계획을 세우고 배포해, 이후 모든 실험의 기준선을 만듭니다.",
    "kpi": "All funnel events live and verified in PostHog",
    "kpiKo": "퍼널 이벤트 전부 배포 및 PostHog 수집 확인",
    "gate": "Events verified before any experiment reads data",
    "gateKo": "실험 데이터 사용 전 이벤트 수집 검증",
    "url": "/market-research/channels"
  },
  "use-case-pages": {
    "priority": "P1",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Publish landing pages built from tasks the agent actually finished, each showing the prompt, the steps and the deliverable.",
    "briefKo": "에이전트가 실제로 끝낸 작업으로 랜딩 페이지를 만들어 프롬프트, 실행 단계, 결과물을 함께 보여 줍니다.",
    "kpi": "3 pages live and indexed",
    "kpiKo": "페이지 3개 게시 및 검색 색인",
    "gate": "Published only after the task is reproduced twice",
    "gateKo": "작업을 두 번 재현한 뒤에만 게시",
    "url": "/"
  },
  "quickstart-rewrite": {
    "priority": "P1",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Rewrite the first-run guide around one finished task, removing every setup step that the first success does not need.",
    "briefKo": "첫 실행 가이드를 작업 하나를 끝내는 흐름으로 다시 쓰고, 첫 성공에 필요 없는 설치 단계는 덜어 냅니다.",
    "kpi": "5-step path to first completed task",
    "kpiKo": "첫 작업 완료까지 5단계 경로",
    "gate": "",
    "gateKo": "",
    "url": "/"
  },
  "community-seed": {
    "priority": "P1",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Share an honest build story where agent users already gather, then turn the repeated questions into product and content input.",
    "briefKo": "에이전트 사용자가 모이는 곳에 솔직한 제작기를 공유하고, 반복 질문을 제품과 콘텐츠 입력으로 바꿉니다.",
    "kpi": "2 posts live, all comments answered, 10 questions logged",
    "kpiKo": "게시물 2건, 댓글 전부 응답, 질문 10개 기록",
    "gate": "",
    "gateKo": "",
    "url": "/market-research/channels"
  },
  "demo-video": {
    "priority": "P1",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Record one real task from prompt to finished file, cut it to three minutes and place it where new visitors decide.",
    "briefKo": "프롬프트부터 결과물까지 실제 작업 하나를 녹화해 3분으로 편집하고, 신규 방문자가 결정하는 자리에 둡니다.",
    "kpi": "1 demo video under 3 minutes on the homepage",
    "kpiKo": "3분 이내 데모 영상 1편 홈페이지 게시",
    "gate": "",
    "gateKo": "",
    "url": "/"
  },
  "weekly-eval": {
    "priority": "P0",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Score a weekly sample of live runs on the rubric, publish the pass rate and the top failure types, and keep the eval set growing.",
    "briefKo": "매주 실제 실행 표본을 루브릭으로 채점해 통과율과 주요 실패 유형을 공유하고, 평가 세트를 계속 키웁니다.",
    "kpi": "Weekly pass rate and failure mix published",
    "kpiKo": "주간 통과율과 실패 유형 비중 공유",
    "gate": "",
    "gateKo": "",
    "url": "/market-research/search"
  },
  "correction-queue": {
    "priority": "P0",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Let users flag a run and rewrite the wrong step, then route those human corrections into one reviewed queue of training-ready data.",
    "briefKo": "사용자가 실행을 신고하고 틀린 단계를 고쳐 쓰게 한 뒤, 사람 수정 데이터를 검수된 학습용 큐 하나로 모읍니다.",
    "kpi": "Corrections per week reaching the reviewed queue",
    "kpiKo": "주간 검수 큐에 도달한 수정 데이터 수",
    "gate": "Quality check passes before any correction is used for training",
    "gateKo": "학습에 쓰기 전 품질 검사 통과",
    "url": "/market-research/opportunities"
  },
  "onboarding-checklist": {
    "priority": "P0",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Add a checklist that walks a new user through one finished task, visible only until that first task completes.",
    "briefKo": "신규 사용자가 첫 작업 하나를 끝낼 때까지 보이는 체크리스트를 추가하고, 완료되면 숨깁니다.",
    "kpi": "Install to first completed task rate",
    "kpiKo": "설치 대비 첫 작업 완료율",
    "gate": "",
    "gateKo": "",
    "url": "/"
  },
  "upgrade-prompt": {
    "priority": "P1",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Show a plan prompt at the moment a task hits the usage limit, and test whether a usage-based message converts better.",
    "briefKo": "작업이 사용 한도에 닿는 순간 요금제 안내를 보여 주고, 사용량 기준 문구가 더 잘 전환되는지 실험합니다.",
    "kpi": "Upgrade rate from the limit moment",
    "kpiKo": "한도 도달 시점의 업그레이드 전환율",
    "gate": "Only after funnel events are verified",
    "gateKo": "퍼널 이벤트 검증 이후에만 실행",
    "url": "/market-research/channels"
  },
  "retry-experiment": {
    "priority": "P1",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "On failed runs, show the failing step and offer one-click retry, then measure whether recovery beats starting over.",
    "briefKo": "실패한 실행에서 문제 단계를 보여 주고 원클릭 재시도를 제공한 뒤, 다시 시작하는 것보다 회복이 나은지 측정합니다.",
    "kpi": "Failed-run recovery rate",
    "kpiKo": "실패 실행 회복률",
    "gate": "",
    "gateKo": "",
    "url": "/market-research/competitors"
  },
  "weekly-review": {
    "priority": "P0",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "A standing weekly review of activation, task success and return rate that ends with one bottleneck and one fix for next week.",
    "briefKo": "활성화, 작업 성공률, 재방문율을 매주 보고 다음 주에 고칠 병목 하나와 해결책을 정하는 정례 리뷰입니다.",
    "kpi": "Weekly review held with one fix chosen",
    "kpiKo": "매주 리뷰 진행과 개선안 1건 확정",
    "gate": "",
    "gateKo": "",
    "url": "/market-research/channels"
  },
  "pricing-test": {
    "priority": "P2",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Compare two task-limit tiers on the pricing page and split traffic for two weeks to see which packaging converts.",
    "briefKo": "가격 페이지에서 작업 한도 기준 두 요금 구성을 비교하고 2주간 트래픽을 나눠 전환율을 확인합니다.",
    "kpi": "Paid conversion rate by variant",
    "kpiKo": "버전별 유료 전환율",
    "gate": "Needs enough weekly signups to split traffic",
    "gateKo": "트래픽 분할에 충분한 주간 가입자 확보 후",
    "url": "/market-research/channels"
  },
  "monthly-report": {
    "priority": "P1",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "A monthly summary of usage, failures and shipped fixes that shows what the data actually changed in the roadmap.",
    "briefKo": "사용량, 실패 유형, 반영한 개선을 월간으로 요약해 데이터가 로드맵을 어떻게 바꿨는지 보여 줍니다.",
    "kpi": "1 report per month with data-to-fix links",
    "kpiKo": "월 1회 리포트와 데이터→개선 연결",
    "gate": "",
    "gateKo": "",
    "url": "/market-research/search"
  },
  "roadmap-review": {
    "priority": "P1",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Re-rank the roadmap from failure impact and eval results, bringing one PRD and one metric per item.",
    "briefKo": "실패 임팩트와 평가 결과로 로드맵 우선순위를 다시 정하고, 항목마다 PRD 한 장과 지표를 붙입니다.",
    "kpi": "Roadmap items each tied to one metric",
    "kpiKo": "로드맵 항목마다 지표 1개 연결",
    "gate": "",
    "gateKo": "",
    "url": "/market-research/opportunities"
  },
  "partner-pilots": {
    "priority": "P2",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Recruit three design partner teams that run real tasks every week and trade structured feedback for early access.",
    "briefKo": "매주 실제 작업을 돌리는 디자인 파트너 팀 세 곳을 모집해 구조화된 피드백과 우선 체험을 교환합니다.",
    "kpi": "3 partner teams running weekly tasks",
    "kpiKo": "주간 작업을 돌리는 파트너 팀 3곳",
    "gate": "",
    "gateKo": "",
    "url": "/creator-scout"
  }
};
