import { describe, expect, it } from "vitest";
import {
  LESSONS,
  QUESTIONS,
  SUBJECTS,
  SUBJECT_BY_ID,
  TOPICS,
  TOPIC_BY_ID,
} from "../src/data/curriculum";
import { DIFFICULTIES } from "../src/data/types";

describe("curriculum integrity", () => {
  it("has four subjects", () => {
    expect(SUBJECTS).toHaveLength(4);
  });

  it("uses unique ids everywhere", () => {
    for (const collection of [SUBJECTS, TOPICS, LESSONS, QUESTIONS]) {
      const ids = collection.map((entry) => entry.id);
      expect(new Set(ids).size).toBe(ids.length);
    }
  });

  it("links every topic to a real subject", () => {
    for (const topic of TOPICS) {
      expect(SUBJECT_BY_ID.has(topic.subjectId)).toBe(true);
    }
  });

  it("links every lesson to a real subject and topic", () => {
    for (const lesson of LESSONS) {
      expect(SUBJECT_BY_ID.has(lesson.subjectId)).toBe(true);
      const topic = TOPIC_BY_ID.get(lesson.topicId);
      expect(topic, lesson.id).toBeTruthy();
      expect(topic?.subjectId).toBe(lesson.subjectId);
      expect(lesson.objectives.length).toBeGreaterThan(0);
      expect(lesson.keyPoints.length).toBeGreaterThan(0);
    }
  });

  it("gives every topic at least one lesson and one question", () => {
    for (const topic of TOPICS) {
      expect(LESSONS.some((lesson) => lesson.topicId === topic.id), topic.id).toBe(true);
      expect(QUESTIONS.some((question) => question.topicId === topic.id), topic.id).toBe(true);
    }
  });

  it("keeps every question well formed", () => {
    for (const question of QUESTIONS) {
      const topic = TOPIC_BY_ID.get(question.topicId);
      expect(topic, question.id).toBeTruthy();
      expect(topic?.subjectId).toBe(question.subjectId);
      expect(question.choices).toHaveLength(4);
      expect(question.choices.every((choice) => choice.trim().length > 0)).toBe(true);
      expect([0, 1, 2, 3]).toContain(question.answer);
      expect(DIFFICULTIES).toContain(question.difficulty);
      expect(question.stem.trim().length).toBeGreaterThan(0);
      expect(question.explanation.trim().length).toBeGreaterThan(0);
    }
  });

  it("has at least 90 explained questions per subject", () => {
    for (const subject of SUBJECTS) {
      const count = QUESTIONS.filter((question) => question.subjectId === subject.id).length;
      expect(count, subject.id).toBeGreaterThanOrEqual(90);
    }
  });

  it("does not repeat a question word for word", () => {
    const seen = new Map<string, string>();
    for (const question of QUESTIONS) {
      const key = question.stem.trim().toLowerCase();
      const previous = seen.get(key);
      expect(previous, `${question.id} repeats ${previous}`).toBeUndefined();
      seen.set(key, question.id);
    }
  });

  it("gives each question four different choices", () => {
    for (const question of QUESTIONS) {
      const choices = question.choices.map((choice) => choice.trim().toLowerCase());
      expect(new Set(choices).size, question.id).toBe(4);
    }
  });

  it("does not concentrate correct answers in one position", () => {
    for (const subject of SUBJECTS) {
      const counts = [0, 0, 0, 0];
      for (const question of QUESTIONS) {
        if (question.subjectId === subject.id) counts[question.answer] += 1;
      }
      expect(counts.reduce((total, count) => total + count, 0), subject.id).toBe(100);
      for (const count of counts) {
        expect(count, subject.id).toBeGreaterThanOrEqual(15);
      }
    }
  });
});
