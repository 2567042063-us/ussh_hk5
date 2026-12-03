"use client";

import SentenceOrderingExercise from "../sentence-ordering/SentenceOrderingExercise";
import { questions } from "./data";

export default function BaiTapSapXepCauSBT02() {
  return (
    <SentenceOrderingExercise
      questions={questions}
      title="Sắp xếp câu - SBT02"
      description="Chạm từ để xếp câu, chạm lại để gỡ. Câu sai sẽ được đưa xuống cuối để làm lại."
      shuffleWords
      retryWrong
      groupFilterLabel="Bộ bài:"
    />
  );
}
