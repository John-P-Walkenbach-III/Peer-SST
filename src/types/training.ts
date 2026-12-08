export type UserRole = "student" | "instructor" | "admin";

export type MemberStatus = "active" | "graduated" | "quit";

export interface UserProfile {
  uid: string;
  email: string;
  displayName: string;
  role: UserRole;
  memberStatus?: MemberStatus;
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
  themeTags?: string[];
}

export interface CurriculumVideo {
  id: string;
  weekNumber: number; // 1..12
  secondaryWeekNumber?: number; // e.g., Week 12 tie-in
  order: number;
  title: string;
  speaker: string;
  eventLabel: string;
  durationLabel: string;
  youtubeUrl: string;
  youtubeId: string;
  topicLabel: string;
  summary: string;
  peerFramingNote: string;
  christCenteredNote: string;
  reflectionPrompt: string;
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
  videoReflections?: Record<string, string>;
  lastAccessedLessonId?: string;
  quizAttempts: {
    quizId: string;
    scorePercent: number;
    passed: boolean;
    completedAt: number;
  }[];
  updatedAt: number;
}