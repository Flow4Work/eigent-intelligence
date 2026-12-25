type Copy = [string, string];
export type Workflow = {id:string; name:Copy; steps:Copy; measurement:Copy; channels:string[]};

export const workflows: Workflow[] = [
  {
    "id": "usecase-eval",
    "name": [
      "Use case to eval loop",
      "사용 사례에서 평가까지 루프"
    ],
    "steps": [
      "Take a high-value task, write its success rubric, then score a weekly sample of live runs against it.",
      "고가치 작업을 골라 성공 루브릭을 쓰고, 매주 실제 실행 표본을 그 기준으로 채점합니다."
    ],
    "measurement": [
      "Pass rate and failure mix per use case",
      "사용 사례별 통과율과 실패 유형 비중"
    ],
    "channels": [
      "product",
      "docs",
      "analytics"
    ]
  },
  {
    "id": "failure-fix",
    "name": [
      "Failure to fix loop",
      "실패에서 수정까지 루프"
    ],
    "steps": [
      "Tag failed runs, route human corrections into one queue, and turn the top failure type into a prompt or model fix.",
      "실패 실행을 라벨링하고 사람 수정을 한 큐로 모아, 최다 실패 유형을 프롬프트나 모델 개선으로 연결합니다."
    ],
    "measurement": [
      "Failure rate by failure type week over week",
      "실패 유형별 실패율의 주간 변화"
    ],
    "channels": [
      "product",
      "analytics",
      "github"
    ]
  },
  {
    "id": "first-task",
    "name": [
      "First task activation loop",
      "첫 작업 활성화 루프"
    ],
    "steps": [
      "Watch where new users stall before their first finished task and remove one step at a time.",
      "신규 사용자가 첫 작업을 끝내기 전에 멈추는 곳을 보고 단계를 하나씩 줄입니다."
    ],
    "measurement": [
      "Install to first completed task rate",
      "설치 대비 첫 작업 완료율"
    ],
    "channels": [
      "analytics",
      "product"
    ]
  },
  {
    "id": "community-loop",
    "name": [
      "Community feedback loop",
      "커뮤니티 피드백 루프"
    ],
    "steps": [
      "Post real finished-task stories, collect repeated questions from replies, and feed them into the use case map.",
      "실제로 끝낸 작업 사례를 올리고 댓글의 반복 질문을 모아 사용 사례 지도에 반영합니다."
    ],
    "measurement": [
      "Qualified replies and repeat questions per post",
      "게시물당 유의미한 댓글과 반복 질문 수"
    ],
    "channels": [
      "reddit",
      "discord",
      "docs"
    ]
  },
  {
    "id": "flywheel-report",
    "name": [
      "Monthly flywheel review",
      "월간 플라이휠 리뷰"
    ],
    "steps": [
      "Review usage, eval results and shipped fixes together, then re-rank the roadmap by impact.",
      "사용량, 평가 결과, 반영한 개선을 함께 보고 임팩트 순으로 로드맵을 다시 정합니다."
    ],
    "measurement": [
      "Insights that became shipped fixes per month",
      "월간 인사이트에서 개선 반영까지 이어진 건수"
    ],
    "channels": [
      "analytics",
      "docs",
      "slack"
    ]
  }
];

const taskWorkflows: Record<string,string> = {
  "product-preview": "usecase-eval",
  "task-taxonomy": "usecase-eval",
  "eval-rubric": "usecase-eval",
  "weekly-eval": "usecase-eval",
  "partner-pilots": "usecase-eval",
  "failure-tags": "failure-fix",
  "correction-queue": "failure-fix",
  "retry-experiment": "failure-fix",
  "funnel-baseline": "first-task",
  "onboarding-checklist": "first-task",
  "quickstart-rewrite": "first-task",
  "upgrade-prompt": "first-task",
  "use-case-pages": "community-loop",
  "community-seed": "community-loop",
  "demo-video": "community-loop",
  "weekly-review": "flywheel-report",
  "monthly-report": "flywheel-report",
  "pricing-test": "flywheel-report",
  "roadmap-review": "flywheel-report"
};

export function workflowForTask(id:string) {
  return workflows.find(workflow => workflow.id === taskWorkflows[id]);
}
