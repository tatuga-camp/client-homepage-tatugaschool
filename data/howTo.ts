import { HowToDataLanguage } from "./languages/howTo";
import type { Language } from "./languages/subscription";

export type HowToTopicId =
  | "first-subject"
  | "take-attendance"
  | "assign-and-grade"
  | "give-points"
  | "subject-tools"
  | "grades-and-reports"
  | "make-a-quiz"
  | "what-students-see"
  | "hand-in-work";

export type HowToTopic = {
  id: HowToTopicId;
  title: (language: Language) => string;
  summary: (language: Language) => string;
  /** Roughly how long the topic takes, shown on the card. */
  minutes: number;
  /** Which app the demo runs in. Student-app topics get a "Student view" label. */
  app: "teacher" | "student";
};

/**
 * Topics that are live in a demo mode, in the order shown.
 * Add a topic here only once `/demo/<id>` exists in the teacher app.
 */
export const HOW_TO_TOPICS: HowToTopic[] = [
  {
    id: "first-subject",
    title: HowToDataLanguage.first_subject_title,
    summary: HowToDataLanguage.first_subject_summary,
    minutes: 5,
    app: "teacher",
  },
  {
    id: "take-attendance",
    title: HowToDataLanguage.take_attendance_title,
    summary: HowToDataLanguage.take_attendance_summary,
    minutes: 3,
    app: "teacher",
  },
  {
    id: "assign-and-grade",
    title: HowToDataLanguage.assign_and_grade_title,
    summary: HowToDataLanguage.assign_and_grade_summary,
    minutes: 5,
    app: "teacher",
  },
  {
    id: "make-a-quiz",
    title: HowToDataLanguage.make_a_quiz_title,
    summary: HowToDataLanguage.make_a_quiz_summary,
    minutes: 5,
    app: "teacher",
  },
  {
    id: "give-points",
    title: HowToDataLanguage.give_points_title,
    summary: HowToDataLanguage.give_points_summary,
    minutes: 3,
    app: "teacher",
  },
  {
    id: "subject-tools",
    title: HowToDataLanguage.subject_tools_title,
    summary: HowToDataLanguage.subject_tools_summary,
    minutes: 3,
    app: "teacher",
  },
  {
    id: "grades-and-reports",
    title: HowToDataLanguage.grades_and_reports_title,
    summary: HowToDataLanguage.grades_and_reports_summary,
    minutes: 4,
    app: "teacher",
  },
  {
    id: "what-students-see",
    title: HowToDataLanguage.what_students_see_title,
    summary: HowToDataLanguage.what_students_see_summary,
    minutes: 3,
    app: "student",
  },
  {
    id: "hand-in-work",
    title: HowToDataLanguage.hand_in_work_title,
    summary: HowToDataLanguage.hand_in_work_summary,
    minutes: 3,
    app: "student",
  },
];

/** Where a topic card goes: the topic's demo in the teacher or the student app. */
export function howToDemoUrl(id: HowToTopic["id"], language: Language): string {
  const topic = HOW_TO_TOPICS.find((candidate) => candidate.id === id);
  const base =
    topic?.app === "student"
      ? process.env.NEXT_PUBLIC_STUDENT_CLIENT_URL
      : process.env.NEXT_PUBLIC_MAIN_CLIENT_URL;
  return `${base}/demo/${id}?lang=${language}`;
}
