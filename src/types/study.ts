export type DomainId = 1 | 2 | 3 | 4 | 5;

export interface DomainInfo {
  id: DomainId;
  code: string;
  title: string;
  weight: number;
  description: string;
}

export interface Objective {
  id: string;
  domainId: DomainId;
  title: string;
  keyTopics: string[];
}

export interface Question {
  id: string;
  domainId: DomainId;
  objectiveId: string;
  stem: string;
  options: [string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3;
  optionExplanations: [string, string, string, string];
  difficulty: "foundational" | "intermediate" | "scenario";
  tags?: string[];
}

export interface Flashcard {
  id: string;
  domainId: DomainId;
  objectiveId: string;
  category: "concept" | "port" | "protocol" | "term";
  front: string;
  back: string;
  hint?: string;
}

export interface Acronym {
  id: string;
  acronym: string;
  fullName: string;
  domainId: DomainId;
  objectiveId: string;
  note?: string;
}

export interface PBQBase {
  id: string;
  domainId: DomainId;
  objectiveId: string;
  title: string;
  scenario: string;
  explanation: string;
}

export interface PBQMatching extends PBQBase {
  type: "matching";
  pairs: { id: string; prompt: string; answer: string }[];
}

export interface PBQOrdering extends PBQBase {
  type: "ordering";
  items: { id: string; label: string }[];
  correctOrder: string[];
}

export interface FirewallRule {
  id: string;
  action: "ALLOW" | "DENY";
  protocol: "TCP" | "UDP" | "ICMP" | "ANY";
  port: string;
  source: string;
  destination: string;
}

export interface PBQFirewall extends PBQBase {
  type: "firewall";
  initialRules: FirewallRule[];
  expectedRules: Omit<FirewallRule, "id">[];
  options: {
    protocols: FirewallRule["protocol"][];
    ports: string[];
    sources: string[];
    destinations: string[];
  };
}

export interface PBQLogAnalysis extends PBQBase {
  type: "log-analysis";
  logs: string[];
  prompts: {
    id: string;
    question: string;
    options: string[];
    correctIndex: number;
  }[];
}

export interface PBQNetworkDiagram extends PBQBase {
  type: "network-diagram";
  zones: { id: string; label: string; description: string }[];
  devices: { id: string; label: string; correctZoneId: string }[];
}

export type PBQTask =
  | PBQMatching
  | PBQOrdering
  | PBQFirewall
  | PBQLogAnalysis
  | PBQNetworkDiagram;

export interface SRSState {
  interval: number;
  repetition: number;
  efactor: number;
  nextReview: number;
}

export interface ExamAttempt {
  id: string;
  date: string;
  totalQuestions: number;
  correctCount: number;
  pbqCount: number;
  pbqCorrect: number;
  estimatedScaledScore: number;
  durationSeconds: number;
  domainBreakdown: Record<DomainId, { correct: number; total: number }>;
}

export interface QuestionAnswerRecord {
  selectedIndex: number;
  correct: boolean;
  timestamp: number;
}

export interface UserProgress {
  version: number;
  theme: "dark" | "light";
  examDate: string | null;
  answeredQuestions: Record<string, QuestionAnswerRecord>;
  bookmarkedQuestions: string[];
  bookmarkedPBQs: string[];
  completedPBQs: Record<string, boolean>;
  completedObjectives: string[];
  flashcardSRS: Record<string, SRSState>;
  examHistory: ExamAttempt[];
  studyPlanCompleted: Record<string, boolean>;
}
