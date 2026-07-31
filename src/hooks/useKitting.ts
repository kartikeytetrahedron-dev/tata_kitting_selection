import { useState } from "react";

export const useKitting = (kit: any) => {
  const [picked, setPicked] = useState<Record<string, number>>({});
  const [errors, setErrors] = useState(0);

  // 🔥 NEW: scoring states
  const [score, setScore] = useState(0);
  const [wrong, setWrong] = useState(0);

  const pickPart = (partId: string) => {
    const part = kit.parts.find((p: any) => p.id === partId);

    // ❌ invalid part
    if (!part) {
      setErrors((e) => e + 1);
      setWrong((w) => w + 1);
      setScore((s) => s - 5);
      return false;
    }

    const current = picked[partId] || 0;

    // ❌ over picking
    if (current >= part.qty) {
      setErrors((e) => e + 1);
      setWrong((w) => w + 1);
      setScore((s) => s - 5);
      return false;
    }

    // ✅ correct pick
    setPicked((prev) => ({
      ...prev,
      [partId]: current + 1,
    }));

    setScore((s) => s + 10);

    return true;
  };

  const isComplete = () => {
    return kit.parts.every(
      (p: any) => (picked[p.id] || 0) === p.qty
    );
  };

  // 🔥 FINAL RESULT CALCULATION
  const getFinalScore = () => {
    let finalScore = score;

    if (isComplete()) {
      finalScore += 50; // completion bonus
    }

    const totalParts = kit.parts.reduce(
      (acc: number, p: any) => acc + p.qty,
      0
    );

    const accuracy =
      totalParts === 0
        ? 0
        : Math.max(
            0,
            Math.round(((totalParts - wrong) / totalParts) * 100)
          );

    return {
      score: finalScore,
      wrong,
      errors,
      totalParts,
      accuracy,
    };
  };

  return {
    picked,
    pickPart,
    isComplete,
    errors,

    // 🔥 NEW EXPORTS
    score,
    wrong,
    getFinalScore,
  };
};