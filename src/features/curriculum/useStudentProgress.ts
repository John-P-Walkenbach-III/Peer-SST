import { useCallback, useEffect, useState } from "react";
import { doc, onSnapshot, serverTimestamp, setDoc } from "firebase/firestore";
import { db } from "../../lib/firebase";
import { useAuth } from "../auth/AuthContext";
import type { StudentProgress } from "../../types/training";

const emptyProgress = (userId: string): StudentProgress => ({
  userId,
  completedLessonIds: [],
  lessonNotes: {},
  videoReflections: {},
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
          setProgress({ ...emptyProgress(user.uid), ...snap.data() } as StudentProgress);
        } else {
          setProgress(emptyProgress(user.uid));
        }
        setLoading(false);
      },
      () => {
        setProgress(emptyProgress(user.uid));
        setLoading(false);
      }
    );

    return unsub;
  }, [user]);

  const saveProgress = useCallback(
    async (updater: (prev: StudentProgress) => StudentProgress) => {
      if (!user) return;
      const current = progress ?? emptyProgress(user.uid);
      const next = updater(current);
      setProgress(next);

      await setDoc(
        doc(db, "progress", user.uid),
        {
          ...next,
          userId: user.uid,
          updatedAt: Date.now(),
          serverUpdatedAt: serverTimestamp(),
        },
        { merge: true }
      );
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
          ...(prev.lessonNotes ?? {}),
          [lessonId]: note,
        },
      }));
    },
    [saveProgress]
  );

  const saveVideoReflection = useCallback(
    async (videoId: string, reflection: string) => {
      await saveProgress((prev) => ({
        ...prev,
        videoReflections: {
          ...(prev.videoReflections ?? {}),
          [videoId]: reflection,
        },
      }));
    },
    [saveProgress]
  );

  return {
    progress,
    loading,
    saveProgress,
    toggleLessonComplete,
    saveLessonNote,
    saveVideoReflection,
  };
}