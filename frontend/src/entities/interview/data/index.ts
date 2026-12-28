import {
  staticInterviewQuestions,
  type InterviewQuestion as LegacyInterviewQuestion,
} from "@/shared/data/staticData";
import type { StructuredInterviewQuestion } from "../model/types";
import { INTERVIEW_ROADMAP, getRoadmapTopicById } from "./roadmap";
import { webAndFrontendQuestions } from "./topics/webAndFrontend";
import { jsAndReactQuestions } from "./topics/jsAndReact";
import { backendAndDbQuestions } from "./topics/backendAndDb";
import { fullstackDsaHrQuestions } from "./topics/fullstackDsaHr";
import { WORKBOOK_EXTRAS_WEB_JS } from "./workbookExtrasWebJs";
import { WORKBOOK_EXTRAS_BACKEND } from "./workbookExtrasBackend";

const ALL_EXTRAS = {
  ...WORKBOOK_EXTRAS_WEB_JS,
  ...WORKBOOK_EXTRAS_BACKEND,
};

const STRUCTURED_QUESTIONS: StructuredInterviewQuestion[] = [
  ...webAndFrontendQuestions,
  ...jsAndReactQuestions,
  ...backendAndDbQuestions,
  ...fullstackDsaHrQuestions,
].map((q) => {
  const extra = ALL_EXTRAS[q._id];
  if (!extra) return q;
  return {
    ...q,
    visualExplanation: q.visualExplanation ?? extra.visualExplanation,
    howItWorks: q.howItWorks ?? extra.howItWorks,
    commonMistakes: q.commonMistakes ?? extra.commonMistakes,
    practiceTasks: q.practiceTasks ?? extra.practiceTasks,
  };
});

function mapLegacyToRoadmapId(q: LegacyInterviewQuestion): string {
  const cat = q.category.trim().toLowerCase();
  const text = `${q.question} ${q.answer}`.toLowerCase();

  if (cat === "web fundamentals" || cat === "rest api & graphql") return "web-fundamentals";
  if (cat === "html") return "html";
  if (cat === "css") return "css";
  if (cat === "html & css") {
    return /\b(html|semantic|form|input|aria|doctype|seo|accessibility)\b/.test(text)
      ? "html"
      : "css";
  }
  if (cat === "javascript") return "javascript";
  if (cat === "typescript") return "typescript";
  if (cat === "react.js" || cat === "react" || cat === "next.js" || cat === "redux & state management") {
    return "react";
  }
  if (cat === "node & express") {
    return /\b(express|middleware|req\.|res\.|router|routing|cors|helmet|mvc|cookie|jwt)\b/.test(text)
      ? "expressjs"
      : "nodejs";
  }
  if (cat === "auth & security") return "expressjs";
  if (cat === "mongodb") return "mongodb";
  if (cat === "sql & databases") return "mysql-sql";
  if (cat === "dsa") return "dsa-coding";
  if (cat === "git") return "git-deployment";
  if (cat === "hr") return "hr-interview";
  return "fullstack-mern";
}

function normalizeQuestionKey(text: string): string {
  return text.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
}

const structuredKeys = new Set(
  STRUCTURED_QUESTIONS.map((q) => normalizeQuestionKey(q.question))
);

const legacyMappedQuestions: StructuredInterviewQuestion[] = staticInterviewQuestions
  .filter((q) => !structuredKeys.has(normalizeQuestionKey(q.question)))
  .map((q) => {
    const roadmapId = mapLegacyToRoadmapId(q);
    const topic = getRoadmapTopicById(roadmapId);
    return {
      ...q,
      roadmapId,
      category: topic ? topic.shortTitle : q.category,
      isStructured: false,
    };
  });

export const ALL_INTERVIEW_QUESTIONS: StructuredInterviewQuestion[] = [
  ...STRUCTURED_QUESTIONS,
  ...legacyMappedQuestions,
];

export { INTERVIEW_ROADMAP, getRoadmapTopicById, STRUCTURED_QUESTIONS };
