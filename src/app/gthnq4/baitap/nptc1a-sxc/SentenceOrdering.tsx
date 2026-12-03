"use client";

import SentenceOrderingExercise from "../sentence-ordering/SentenceOrderingExercise";
import { questions } from "./data";

export default function SentenceOrdering() {
  return (
    <SentenceOrderingExercise
      questions={questions}
      title="Sắp xếp câu NPTC1A"
      description="Chạm vào các từ để xếp câu; chạm lại vào từ đã chọn để gỡ."
    />
  );
}
