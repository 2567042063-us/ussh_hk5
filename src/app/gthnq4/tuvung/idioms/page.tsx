// import Footer from "@shared/components/common/Footer";
// import Header from "@shared/components/common/Header";
// import LayoutGrbt from "@shared/components/common/LayoutGrbt";
// import StickyFloatingButtons from "@shared/components/common/StickyFloatingButtons";
import LessonLayout from "../../LessonLayout";
import { tuvungq4 } from "../../lessons/tuvung";
import Idioms from "./Idioms";

export function generateMetadata() {
  return {
    title: "Từ vựng - Thành ngữ",
    alternates: {
      canonical: "https://ussh-hk5-neon.vercel.app/ghtnq4/tuvung/idioms",
    },
  };
}

export default function Page() {
  return (
    <LessonLayout lesson={tuvungq4} hideHeader>
      <Idioms />
    </LessonLayout>
  );
}
