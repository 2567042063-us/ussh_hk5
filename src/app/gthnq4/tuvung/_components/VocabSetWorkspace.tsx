"use client";

import { useMemo, useState, type ReactNode } from "react";
import { BookOpen, Gamepad2, PenLine } from "lucide-react";

import type { VocabSetConfig } from "../data";
import HanziReview from "./HanziReview";
import HoctuvungGame from "./HoctuvungGame";
import VocabGrid from "./VocabGrid";

export type WorkspaceTab = "list" | "review" | "game";

export default function VocabSetWorkspace({
  vocabSet,
  activeTab: controlledTab,
  onTabChange,
  rightSlot,
}: {
  vocabSet: VocabSetConfig;
  activeTab?: WorkspaceTab;
  onTabChange?: (tab: WorkspaceTab) => void;
  rightSlot?: ReactNode;
}) {
  const [internalTab, setInternalTab] = useState<WorkspaceTab>("list");
  const hasGame = Boolean(vocabSet.gameWords && vocabSet.gameWords.length > 0);
  const rawTab = controlledTab ?? internalTab;
  const tab: WorkspaceTab = rawTab === "game" && !hasGame ? "list" : rawTab;

  const setTab = (next: WorkspaceTab) => {
    setInternalTab(next);
    onTabChange?.(next);
  };

  const groupCount = useMemo(
    () =>
      new Set(
        vocabSet.words.map((w) =>
          w.pos
            .split("/")[0]
            .trim()
            .replace(/ ly hợp$/, ""),
        ),
      ).size,
    [vocabSet.words],
  );

  const tabs: {
    id: WorkspaceTab;
    label: string;
    icon: typeof BookOpen;
  }[] = [
    { id: "list", label: vocabSet.title, icon: BookOpen },
    { id: "review", label: "Ôn viết Hán tự", icon: PenLine },
    ...(hasGame
      ? [{ id: "game" as const, label: "Game từ vựng bộ 扌", icon: Gamepad2 }]
      : []),
  ];

  return (
    <section className="mx-auto w-full max-w-5xl px-4 pb-6 sm:px-6 sm:pb-8">
      {/* Thanh chuyển chế độ trong bộ từ */}
      <div className="mb-2 flex flex-wrap items-center justify-between gap-4 pb-2">
        <div
          role="tablist"
          aria-label={`Chế độ học ${vocabSet.title}`}
          className="inline-flex flex-wrap items-center gap-1 rounded-xl border border-slate-200 bg-slate-100/80 p-1"
        >
          {tabs.map((item) => {
            const Icon = item.icon;
            const isActive = tab === item.id;
            return (
              <button
                key={item.id}
                role="tab"
                type="button"
                aria-selected={isActive}
                onClick={() => setTab(item.id)}
                className={`inline-flex shrink-0 cursor-pointer items-center gap-2 whitespace-nowrap rounded-lg px-3.5 py-2 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 ${
                  isActive
                    ? "bg-white text-slate-900 shadow-sm"
                    : "text-slate-600 hover:text-slate-900"
                }`}
              >
                <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-3">
          {rightSlot}
          <div className="flex items-center gap-2 font-mono text-xs text-slate-500">
            <span>{vocabSet.words.length} từ</span>
            {groupCount > 1 && (
              <>
                <span aria-hidden="true">·</span>
                <span>{groupCount} nhóm</span>
              </>
            )}
          </div>
        </div>
      </div>

      {tab === "list" && (
        <VocabGrid
          key={vocabSet.id}
          // subtitle={vocabSet.subtitle}
          words={vocabSet.words}
        />
      )}

      {tab === "review" && (
        <HanziReview
          key={vocabSet.id}
          setId={vocabSet.id}
          setTitle={vocabSet.title}
          words={vocabSet.words}
        />
      )}

      {tab === "game" && vocabSet.gameWords && (
        <HoctuvungGame
          key={vocabSet.id}
          title={vocabSet.gameTitle ?? `Game ${vocabSet.title}`}
          words={vocabSet.gameWords}
        />
      )}
    </section>
  );
}
