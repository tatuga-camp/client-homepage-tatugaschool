import { HowToDataLanguage } from "./languages/howTo";
import type { Language } from "./languages/subscription";

export type HowToTopicId =
  | "first-subject"
  | "take-attendance"
  | "assign-and-grade"
  | "give-points"
  | "subject-tools"
  | "grades-and-reports";

export type HowToTopic = {
  id: HowToTopicId;
  title: (language: Language) => string;
  summary: (language: Language) => string;
  /** Roughly how long the topic takes, shown on the card. */
  minutes: number;
};

/**
 * Topics that are live in the teacher app's demo mode, in the order shown.
 * Add a topic here only once `/demo/<id>` exists in the teacher app.
 */
export const HOW_TO_TOPICS: HowToTopic[] = [
  {
    id: "first-subject",
    title: HowToDataLanguage.first_subject_title,
    summary: HowToDataLanguage.first_subject_summary,
    minutes: 5,
  },
  {
    id: "take-attendance",
    title: HowToDataLanguage.take_attendance_title,
    summary: HowToDataLanguage.take_attendance_summary,
    minutes: 3,
  },
  {
    id: "assign-and-grade",
    title: HowToDataLanguage.assign_and_grade_title,
    summary: HowToDataLanguage.assign_and_grade_summary,
    minutes: 5,
  },
  {
    id: "give-points",
    title: HowToDataLanguage.give_points_title,
    summary: HowToDataLanguage.give_points_summary,
    minutes: 3,
  },
  {
    id: "subject-tools",
    title: HowToDataLanguage.subject_tools_title,
    summary: HowToDataLanguage.subject_tools_summary,
    minutes: 3,
  },
  {
    id: "grades-and-reports",
    title: HowToDataLanguage.grades_and_reports_title,
    summary: HowToDataLanguage.grades_and_reports_summary,
    minutes: 4,
  },
];

/** Where a topic card goes: the topic's demo in the teacher app. */
export function howToDemoUrl(id: HowToTopic["id"], language: Language): string {
  return `${process.env.NEXT_PUBLIC_MAIN_CLIENT_URL}/demo/${id}?lang=${language}`;
}
