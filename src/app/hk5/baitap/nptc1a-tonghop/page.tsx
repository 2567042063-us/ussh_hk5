import { Metadata } from "next";
import Link from "next/link";
import { UndoDot } from "lucide-react";

import Footer from "@shared/components/common/Footer";
import Header from "@shared/components/common/Header";

import BaiTapTabs from "./BaiTapTabs";

export const metadata: Metadata = {
  title: "nptc1a tổng hợp",
  description: "nptc1a tổng hợp",
};

export default function Page() {
  return (
    <div className="flex flex-col">
      <Header />
      <div className="mx-auto w-full max-w-3xl flex-1">
        <BaiTapTabs />

        <Link
          href="https://drive.google.com/file/d/1XOy04sVlmXe8stn_cog089_7hs0ECi0q/view?usp=drive_link"
          target="_blank"
          rel="noopener noreferrer"
          className="mt-4 inline-block text-sky-700 hover:underline"
        >
          Đối chiếu với file đáp án gốc PDF
        </Link>
      </div>
      <Footer />
    </div>
  );
}
