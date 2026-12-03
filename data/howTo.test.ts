import { test } from "node:test";
import assert from "node:assert/strict";
import { HOW_TO_TOPICS, howToDemoUrl } from "./howTo";

test("a topic card links to that topic's demo in the visitor's language", () => {
  assert.ok(
    howToDemoUrl("first-subject", "th").endsWith("/demo/first-subject?lang=th"),
  );
  assert.ok(
    howToDemoUrl("first-subject", "en").endsWith("/demo/first-subject?lang=en"),
  );
});

test("the demo link points at the teacher app", () => {
  const before = process.env.NEXT_PUBLIC_MAIN_CLIENT_URL;
  process.env.NEXT_PUBLIC_MAIN_CLIENT_URL = "https://app.example.test";
  try {
    assert.equal(
      howToDemoUrl("first-subject", "en"),
      "https://app.example.test/demo/first-subject?lang=en",
    );
  } finally {
    if (before === undefined) delete process.env.NEXT_PUBLIC_MAIN_CLIENT_URL;
    else process.env.NEXT_PUBLIC_MAIN_CLIENT_URL = before;
  }
});

test("only live topics are listed, each with text in both languages", () => {
  assert.deepEqual(
    HOW_TO_TOPICS.map((topic) => topic.id),
    [
      "first-subject",
      "take-attendance",
      "assign-and-grade",
      "make-a-quiz",
      "give-points",
      "subject-tools",
      "grades-and-reports",
      "what-students-see",
      "hand-in-work",
    ],
  );
  for (const topic of HOW_TO_TOPICS) {
    for (const language of ["en", "th"] as const) {
      assert.ok(topic.title(language).length > 0);
      assert.ok(topic.summary(language).length > 0);
    }
    assert.notEqual(topic.title("en"), topic.title("th"));
    assert.ok(Number.isInteger(topic.minutes) && topic.minutes > 0);
  }
  const titles = HOW_TO_TOPICS.map((topic) => topic.title("en"));
  assert.equal(new Set(titles).size, titles.length);
});

test("student-view topics link to the student app, the rest to the teacher app", () => {
  const before = {
    main: process.env.NEXT_PUBLIC_MAIN_CLIENT_URL,
    student: process.env.NEXT_PUBLIC_STUDENT_CLIENT_URL,
  };
  process.env.NEXT_PUBLIC_MAIN_CLIENT_URL = "https://app.example.test";
  process.env.NEXT_PUBLIC_STUDENT_CLIENT_URL = "https://student.example.test";
  try {
    assert.equal(
      howToDemoUrl("make-a-quiz", "th"),
      "https://app.example.test/demo/make-a-quiz?lang=th",
    );
    assert.equal(
      howToDemoUrl("what-students-see", "en"),
      "https://student.example.test/demo/what-students-see?lang=en",
    );
    assert.equal(
      howToDemoUrl("hand-in-work", "th"),
      "https://student.example.test/demo/hand-in-work?lang=th",
    );
    assert.deepEqual(
      HOW_TO_TOPICS.filter((topic) => topic.app === "student").map((topic) => topic.id),
      ["what-students-see", "hand-in-work"],
    );
  } finally {
    for (const [key, value] of [
      ["NEXT_PUBLIC_MAIN_CLIENT_URL", before.main],
      ["NEXT_PUBLIC_STUDENT_CLIENT_URL", before.student],
    ] as const) {
      if (value === undefined) delete process.env[key];
      else process.env[key] = value;
    }
  }
});
