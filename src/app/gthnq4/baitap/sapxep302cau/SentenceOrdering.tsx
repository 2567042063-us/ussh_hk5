"use client";

import SentenceOrderingExercise from "../sentence-ordering/SentenceOrderingExercise";
import { questions } from "./data";

export default function SentenceOrdering() {
  return (
    <SentenceOrderingExercise
      questions={questions}
      title="Sắp xếp câu tiếng Trung HSK 3-4-5"
      description="Chạm từ để xếp câu, chạm lại để gỡ. Câu sai sẽ được đưa xuống cuối để làm lại."
      shuffleWords
      retryWrong
      groupFilterLabel="Nhóm câu:"
    />
  );
}
