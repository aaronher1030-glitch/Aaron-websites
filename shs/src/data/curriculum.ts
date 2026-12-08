import type { Lesson, Question, Subject, SubjectId, Topic } from "./types";
import {
  lessons as genmathLessons,
  subject as genmathSubject,
  topics as genmathTopics,
} from "./subjects/genmath";
import { questions as genmathQuestions } from "./questions/genmath";
import {
  lessons as statsLessons,
  subject as statsSubject,
  topics as statsTopics,
} from "./subjects/stats";
import { questions as statsQuestions } from "./questions/stats";
import {
  lessons as gensciLessons,
  subject as gensciSubject,
  topics as gensciTopics,
} from "./subjects/gensci";
import { questions as gensciQuestions } from "./questions/gensci";
import {
  lessons as chemLessons,
  subject as chemSubject,
  topics as chemTopics,
} from "./subjects/chem";
import { questions as chemQuestions } from "./questions/chem";

export const SUBJECTS: Subject[] = [genmathSubject, statsSubject, gensciSubject, chemSubject];

export const TOPICS: Topic[] = [
  ...genmathTopics,
  ...statsTopics,
  ...gensciTopics,
  ...chemTopics,
];

export const LESSONS: Lesson[] = [
  ...genmathLessons,
  ...statsLessons,
  ...gensciLessons,
  ...chemLessons,
];

export const QUESTIONS: Question[] = [
  ...genmathQuestions,
  ...statsQuestions,
  ...gensciQuestions,
  ...chemQuestions,
];

function indexById<T extends { id: string }>(items: T[]): Map<string, T> {
  return new Map(items.map((item) => [item.id, item]));
}

export const SUBJECT_BY_ID = indexById<Subject>(SUBJECTS);
export const TOPIC_BY_ID = indexById<Topic>(TOPICS);
export const LESSON_BY_ID = indexById<Lesson>(LESSONS);
export const QUESTION_BY_ID = indexById<Question>(QUESTIONS);

const TOPICS_BY_SUBJECT = new Map<SubjectId, Topic[]>();
for (const topic of TOPICS) {
  const list = TOPICS_BY_SUBJECT.get(topic.subjectId) ?? [];
  list.push(topic);
  TOPICS_BY_SUBJECT.set(topic.subjectId, list);
}

const LESSONS_BY_TOPIC = new Map<string, Lesson[]>();
for (const lesson of LESSONS) {
  const list = LESSONS_BY_TOPIC.get(lesson.topicId) ?? [];
  list.push(lesson);
  LESSONS_BY_TOPIC.set(lesson.topicId, list);
}

const QUESTIONS_BY_TOPIC = new Map<string, Question[]>();
const QUESTIONS_BY_SUBJECT = new Map<SubjectId, Question[]>();
for (const question of QUESTIONS) {
  const topicList = QUESTIONS_BY_TOPIC.get(question.topicId) ?? [];
  topicList.push(question);
  QUESTIONS_BY_TOPIC.set(question.topicId, topicList);

  const subjectList = QUESTIONS_BY_SUBJECT.get(question.subjectId) ?? [];
  subjectList.push(question);
  QUESTIONS_BY_SUBJECT.set(question.subjectId, subjectList);
}

export function isSubjectId(value: string | undefined): value is SubjectId {
  return value === "genmath" || value === "stats" || value === "gensci" || value === "chem";
}

export function topicsForSubject(subjectId: SubjectId): Topic[] {
  return TOPICS_BY_SUBJECT.get(subjectId) ?? [];
}

export function lessonsForTopic(topicId: string): Lesson[] {
  return LESSONS_BY_TOPIC.get(topicId) ?? [];
}

export function questionsForTopic(topicId: string): Question[] {
  return QUESTIONS_BY_TOPIC.get(topicId) ?? [];
}

export function questionsForSubject(subjectId: SubjectId): Question[] {
  return QUESTIONS_BY_SUBJECT.get(subjectId) ?? [];
}

export function questionCountForTopic(topicId: string): number {
  return questionsForTopic(topicId).length;
}

export function questionCountForSubject(subjectId: SubjectId): number {
  return questionsForSubject(subjectId).length;
}

export function lessonNeighbours(lessonId: string): {
  previous?: Lesson;
  next?: Lesson;
} {
  const lesson = LESSON_BY_ID.get(lessonId);
  if (!lesson) return {};
  const siblings = LESSONS.filter((entry) => entry.subjectId === lesson.subjectId);
  const index = siblings.findIndex((entry) => entry.id === lessonId);
  if (index < 0) return {};
  return {
    previous: index > 0 ? siblings[index - 1] : undefined,
    next: index < siblings.length - 1 ? siblings[index + 1] : undefined,
  };
}
