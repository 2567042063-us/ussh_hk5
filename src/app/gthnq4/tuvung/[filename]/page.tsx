import { notFound } from "next/navigation";

import VocabSetWorkspace from "../_components/VocabSetWorkspace";
import LessonLayout from "../../LessonLayout";
import { tuvungq4 } from "../../lessons/tuvung";
import { getVocabSet } from "../data";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ filename: string }>;
}) {
  const { filename } = await params;
  const vocabSet = getVocabSet(filename);
  return {
    title: vocabSet
      ? `Từ vựng - ${vocabSet.title}`
      : "Không tìm thấy bộ từ vựng",
  };
}

export default async function Page({
  params,
}: {
  params: Promise<{ filename: string }>;
}) {
  const { filename } = await params;
  const vocabSet = getVocabSet(filename);
  if (!vocabSet) notFound();

  return (
    <LessonLayout lesson={tuvungq4} hideHeader>
      <VocabSetWorkspace vocabSet={vocabSet} />
    </LessonLayout>
  );
}
