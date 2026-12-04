export type UserRole = "student" | "instructor" | "admin";
export type MemberStatus = "active" | "graduated" | "quit";

export interface UserProfile {
  uid: string;
  email: string;
  displayName: string;
  role: UserRole;
  memberStatus?: MemberStatus; // defaults to "active" if omitted
  cohortId?: string;
  createdAt: number;
}

export interface Lesson {
  id: string;
  weekNumber: number; // 1..12
  order: number;
  title: string;
  subtitle: string;
  estimatedMinutes: number;
  summary: string;
  sections: {
    heading: string;
    body: string; // Markdown or rich paragraphs
    reflectionPrompt?: string;
  }[];
  keyTakeaways: string[];
  themeTags?: string[]; // Great place to tag spiritual/faith themes later
}

export interface QuizQuestion {
  id: string;
  prompt: string;
  type: "single-choice" | "multi-select" | "true-false";
  options: { id: string; label: string }[];
  correctOptionIds: string[];
  explanation: string;
}

export interface Quiz {
  id: string;
  weekNumber: number;
  title: string;
  passingScorePercent: number;
  questions: QuizQuestion[];
}

export interface StudentProgress {
  userId: string;
  completedLessonIds: string[];
  lessonNotes: Record<string, string>;
  lastAccessedLessonId?: string;
  quizAttempts: {
    quizId: string;
    scorePercent: number;
    passed: boolean;
    completedAt: number;
  }[];
  updatedAt: number;
}