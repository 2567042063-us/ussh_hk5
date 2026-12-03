"use client";

import { useEffect, useState } from "react";
import { ExternalLink, HardDriveDownload } from "lucide-react";

import {
  exportLessonToPdf,
  openLessonPdfInNewTab,
  preloadPdfFont,
} from "./exportLessonPdf";

interface ExportPdfButtonProps {
  lesson: Lesson;
  title?: string;
  className?: string;
}

export default function ExportPdfButton({
  lesson,
  title,
  className,
}: ExportPdfButtonProps) {
  const [loadingAction, setLoadingAction] = useState<
    "download" | "preview" | null
  >(null);

  // Tải ngầm font sau khi giao diện trang đã render xong
  useEffect(() => {
    let idleId: number | undefined;
    let timeoutId: ReturnType<typeof setTimeout> | undefined;

    const startPreload = () => {
      preloadPdfFont();
    };

    if (typeof window !== "undefined" && "requestIdleCallback" in window) {
      idleId = window.requestIdleCallback(startPreload, { timeout: 3000 });
    } else {
      timeoutId = setTimeout(startPreload, 1500);
    }

    return () => {
      if (idleId !== undefined && "cancelIdleCallback" in window) {
        window.cancelIdleCallback(idleId);
      }
      if (timeoutId !== undefined) {
        clearTimeout(timeoutId);
      }
    };
  }, []);

  const handleDownload = async () => {
    if (loadingAction) return;
    setLoadingAction("download");
    try {
      await exportLessonToPdf(lesson, title);
    } finally {
      setLoadingAction(null);
    }
  };

  const handlePreview = async () => {
    if (loadingAction) return;
    setLoadingAction("preview");
    try {
      await openLessonPdfInNewTab(lesson, title);
    } finally {
      setLoadingAction(null);
    }
  };

  const isDisabled = loadingAction !== null || lesson.items.length === 0;

  return (
    <div className="inline-flex flex-wrap items-center gap-5 text-sm">
      <button
        type="button"
        className="flex items-center gap-2 text-sky-800 hover:text-amber-600"
        disabled={isDisabled}
        onClick={handlePreview}
      >
        <ExternalLink className="h-5 w-5" />
        {loadingAction === "preview" ? "Đang mở PDF..." : "Mở PDF"}
      </button>

      <button
        type="button"
        className="flex items-center gap-2 text-sky-800 hover:text-amber-600"
        disabled={isDisabled}
        onClick={handleDownload}
      >
        <HardDriveDownload className="h-5 w-5" />
        {loadingAction === "download" ? "Đang tải PDF..." : "Tải PDF"}
      </button>
    </div>
  );
}
