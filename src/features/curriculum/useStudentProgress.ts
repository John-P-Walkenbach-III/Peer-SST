import { useEffect, useState, useCallback } from "react";
import { doc, onSnapshot, setDoc } from "firebase/firestore";
import { db } from "../../lib/firebase";
import { useAuth } from "../auth/AuthContext";
import type { StudentProgress } from "../../types/training";

const EMPTY_PROGRESS = (userId: string): StudentProgress => ({
  userId,
  completedLessonIds: [],
  lessonNotes: {},
  quizAttempts: [],
  updatedAt: Date.now(),
});

export function useStudentProgress() {
  const { user } = useAuth();
  const [progress, setProgress] = useState<StudentProgress | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) {
      setProgress(null);
      setLoading(false);
      return;
    }

    const ref = doc(db, "progress", user.uid);
    const unsub = onSnapshot(
      ref,
      (snap) => {
        if (snap.exists()) {
          setProgress(snap.data() as StudentProgress);
        } else {
          setProgress(EMPTY_PROGRESS(user.uid));
        }
        setLoading(false);
      },
      (err) => {
        console.error("Progress subscription error:", err);
        setProgress(EMPTY_PROGRESS(user.uid));
        setLoading(false);
      }
    );

    return unsub;
  }, [user]);

  const saveProgress = useCallback(
    async (updater: (prev: StudentProgress) => StudentProgress) => {
      if (!user) return;
      const base = progress ?? EMPTY_PROGRESS(user.uid);
      const next: StudentProgress = {
        ...updater(base),
        userId: user.uid,
        updatedAt: Date.now(),
      };
      setProgress(next);
      await setDoc(doc(db, "progress", user.uid), next, { merge: true });
    },
    [user, progress]
  );

  const toggleLessonComplete = useCallback(
    async (lessonId: string) => {
      await saveProgress((prev) => {
        const exists = prev.completedLessonIds.includes(lessonId);
        return {
          ...prev,
          completedLessonIds: exists
            ? prev.completedLessonIds.filter((id) => id !== lessonId)
            : [...prev.completedLessonIds, lessonId],
          lastAccessedLessonId: lessonId,
        };
      });
    },
    [saveProgress]
  );

  const saveLessonNote = useCallback(
    async (lessonId: string, note: string) => {
      await saveProgress((prev) => ({
        ...prev,
        lessonNotes: {
          ...prev.lessonNotes,
          [lessonId]: note,
        },
        lastAccessedLessonId: lessonId,
      }));
    },
    [saveProgress]
  );

  return {
    progress,
    loading,
    toggleLessonComplete,
    saveLessonNote,
    saveProgress,
  };
}