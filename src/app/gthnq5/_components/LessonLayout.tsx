import Footer from "@shared/components/common/Footer";
import Header from "@shared/components/common/Header";

import { lessons } from "../_lessons";
import type { LessonConfig } from "../_lessons/types";
import LessonHeader from "./LessonHeader";
import LessonSidebar from "./LessonSidebar";

export default function LessonLayout({
  children,
  lesson,
  hideHeader,
}: {
  children: React.ReactNode;
  lesson: LessonConfig;
  hideHeader?: boolean;
}) {
  return (
    <div className="flex min-h-screen flex-col items-center dark:bg-slate-800">
      <Header />
      <LessonSidebar lesson={lesson} lessons={lessons}>
        <div className="w-full min-w-0">
          {!hideHeader && lesson.header && (
            <LessonHeader lesson={lesson.header} />
          )}
          {children}
        </div>
      </LessonSidebar>
      <Footer />
    </div>
  );
}
