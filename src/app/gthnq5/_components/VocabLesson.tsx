"use client";

import React, {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import {
  BookOpen,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  Eye,
  EyeOff,
  Headphones,
  ListTree,
  Pause,
  Play,
  RotateCcw,
  Search,
  Volume2,
  X,
} from "lucide-react";

import {
  buildFallbackCues,
  fetchAndAlignAudio,
  findActiveCueIndex,
  formatCueTime,
  type SubTextItem,
  type TimedCue,
} from "@shared/components/audiosub/audioSubAlign";

/* ========================== STRUCTURAL TYPES ==========================
   Tương thích 100% với Gthnq5VocabSection / Gthnq5VocabEntry trong
   @shared/types/gthnq5 mà không phụ thuộc path alias.
   ===================================================================== */

export interface VocabSentence {
  zh: string;
  py: string;
  vi: string;
  hl?: string[];
  hlPy?: string[];
  hlVi?: string[];
  added?: boolean;
  tag?: string;
}

export interface VocabPhrase {
  zh: string;
  py: string;
  vi: string;
  tag?: string;
}

export interface VocabUsageGroup {
  label: string;
  items: VocabPhrase[];
  tag?: string;
}

export interface VocabRelated {
  label: string;
  pos?: string[];
  zh: string;
  py?: string;
  hanViet?: string;
  vi?: string;
  usage?: VocabUsageGroup[];
  examples: VocabSentence[];
  tag?: string;
}

export interface VocabComparePoint {
  zh: string;
  py?: string;
  desc: string;
  eg?: VocabPhrase[];
  examples?: VocabSentence[];
  tag?: string;
}

export interface VocabCompare {
  title: string;
  points: VocabComparePoint[];
  examples?: VocabSentence[];
  tag?: string;
}

export interface VocabEntry {
  id: string | number;
  zh: string;
  py: string;
  pos: string[];
  hanViet?: string;
  vi: string;
  en?: string;
  usage?: VocabUsageGroup[];
  examples: VocabSentence[];
  related?: VocabRelated[];
  compare?: VocabCompare[];
  notes?: string[];
}

export interface VocabSection {
  title: string;
  subtitle?: string;
  entries: VocabEntry[];
  jumpLinks?: boolean;
}

export interface VocabLessonProps {
  lessonId: string;
  audioSource: string;
  sections: VocabSection[];
  posLabels?: Record<string, string>;
  lessonTitle?: string;
}

type ViewMode = "audio" | "all";

const DEFAULT_POS_LABEL: Record<string, string> = {
  名: "danh từ",
  动: "động từ",
  形: "tính từ",
  副: "phó từ",
  连: "liên từ",
  介: "giới từ",
  量: "lượng từ",
  成语: "thành ngữ",
  助: "trợ từ",
  代: "đại từ",
  专名: "tên riêng",
  谚语: "tục ngữ",
};

const PLAYBACK_RATES = [0.75, 1, 1.25] as const;

/* ============================ TEXT HELPERS ============================ */

function ZhText({ text }: { text: string }) {
  return (
    <>
      {text.split(/([\u3400-\u9fff]+)/g).map((part, i) =>
        /[\u3400-\u9fff]/.test(part) ? (
          <span key={i} className="ztai__zh">
            {part}
          </span>
        ) : (
          <React.Fragment key={i}>{part}</React.Fragment>
        ),
      )}
    </>
  );
}

const escapeRe = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

function Hl({
  text,
  words,
  chinese = false,
}: {
  text: string;
  words?: string[];
  chinese?: boolean;
}) {
  const list = (words ?? []).filter(Boolean);
  if (!list.length) return <ZhText text={text} />;
  const re = new RegExp(
    `(${[...list]
      .sort((a, b) => b.length - a.length)
      .map(escapeRe)
      .join("|")})`,
    "gi",
  );
  return (
    <>
      {text.split(re).map((part, i) =>
        i % 2 === 1 ? (
          <span
            key={i}
            className={
              chinese || /[\u3400-\u9fff]/.test(part)
                ? "font-medium text-sky-700 dark:text-sky-300"
                : "font-semibold text-sky-700 dark:text-sky-300"
            }
          >
            <ZhText text={part} />
          </span>
        ) : (
          <React.Fragment key={i}>
            <ZhText text={part} />
          </React.Fragment>
        ),
      )}
    </>
  );
}

function normalizeSearch(s: string): string {
  return s
    .toLowerCase()
    .replace(/đ/g, "d")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
}

function formatPosInline(
  pos: string[] | undefined,
  labels: Record<string, string>,
): string {
  if (!pos?.length) return "";
  return pos
    .map((p) => {
      const vi = labels[p];
      return vi ? `${vi} (${p})` : p;
    })
    .join(" · ");
}

/* =========================== DETAIL BLOCKS ============================ */

function SourceTag({ tag }: { tag?: string }) {
  if (!tag) return null;
  return (
    <span className="ml-2 whitespace-nowrap align-middle text-[11px] font-semibold tracking-tight text-sky-700 dark:text-amber-400">
      ᵔ ᵕ ᵔ {tag}
    </span>
  );
}

function UsageBlock({ groups }: { groups?: VocabUsageGroup[] }) {
  if (!groups?.length) return null;
  return (
    <div className="space-y-2.5">
      {groups.map((g, gi) => (
        <div key={gi} className="space-y-1">
          <div className="text-[11px] font-semibold uppercase tracking-wider text-stone-500 dark:text-slate-400">
            <ZhText text={g.label} />
            <SourceTag tag={g.tag} />
          </div>
          <ul className="space-y-1">
            {g.items.map((it, ii) => (
              <li
                key={ii}
                className="flex flex-wrap items-baseline gap-x-2 text-sm leading-6"
              >
                <span className="text-lg text-stone-900 dark:text-stone-100">
                  <ZhText text={it.zh} />
                </span>
                {it.py && (
                  <span className="text-xs text-stone-500 dark:text-slate-400">
                    <ZhText text={it.py} />
                  </span>
                )}
                <span className="text-stone-700 dark:text-slate-300">
                  — <ZhText text={it.vi} />
                </span>
                <SourceTag tag={it.tag} />
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}

function SentencesBlock({ list }: { list: VocabSentence[] }) {
  if (!list.length) return null;
  return (
    <div className="divide-y divide-stone-100 dark:divide-slate-800">
      {list.map((s, i) => (
        <div key={i} className="py-2 first:pt-0 last:pb-0">
          <div className="text-lg leading-7 text-stone-900 dark:text-stone-100">
            <Hl text={s.zh} words={s.hl} chinese />
            {s.added && (
              <span className="ml-2 align-middle text-[11px] font-medium text-stone-400 dark:text-slate-500">
                + thêm
              </span>
            )}
            <SourceTag tag={s.tag} />
          </div>
          <div className="text-xs leading-5 text-stone-500 dark:text-slate-400">
            <Hl text={s.py} words={s.hlPy} />
          </div>
          <div className="text-sm leading-6 text-stone-700 dark:text-slate-300">
            <Hl text={s.vi} words={s.hlVi} />
          </div>
        </div>
      ))}
    </div>
  );
}

function RelatedBlock({
  related,
  posLabels,
}: {
  related?: VocabRelated[];
  posLabels: Record<string, string>;
}) {
  if (!related?.length) return null;
  return (
    <div className="space-y-3">
      <div className="text-[11px] font-semibold uppercase tracking-wider text-stone-500 dark:text-slate-400">
        Từ liên quan &amp; mở rộng
      </div>
      <div className="grid gap-3 sm:grid-cols-2">
        {related.map((r, i) => (
          <div
            key={i}
            className="rounded-lg border border-stone-200/80 bg-stone-50/70 p-3 dark:border-slate-800 dark:bg-slate-800/40"
          >
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <div className="flex flex-wrap items-baseline gap-2">
                <span className="text-xl text-stone-900 dark:text-stone-100">
                  <ZhText text={r.zh} />
                </span>
                {r.py && (
                  <span className="text-xs text-stone-500 dark:text-slate-400">
                    <ZhText text={r.py} />
                  </span>
                )}
              </div>
              <span className="text-xs text-stone-500 dark:text-slate-400">
                <ZhText text={r.label} />
                <SourceTag tag={r.tag} />
              </span>
            </div>

            {(r.pos?.length || r.hanViet || r.vi) && (
              <div className="mt-1 space-y-0.5 text-sm">
                {(r.pos?.length || r.hanViet) && (
                  <div className="text-xs text-stone-500 dark:text-slate-400">
                    {[formatPosInline(r.pos, posLabels), r.hanViet]
                      .filter(Boolean)
                      .join(" · ")}
                  </div>
                )}
                {r.vi && (
                  <div className="text-stone-800 dark:text-slate-200">
                    <ZhText text={r.vi} />
                  </div>
                )}
              </div>
            )}

            {(r.usage?.length || r.examples.length > 0) && (
              <div className="mt-2.5 space-y-2 border-t border-stone-200/70 pt-2 dark:border-slate-700/70">
                <UsageBlock groups={r.usage} />
                <SentencesBlock list={r.examples} />
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

function CompareBlock({ compare }: { compare?: VocabCompare[] }) {
  if (!compare?.length) return null;
  return (
    <div className="space-y-3">
      {compare.map((c, ci) => (
        <div
          key={ci}
          className="rounded-lg border border-amber-200/90 bg-amber-50/55 p-3.5 dark:border-amber-900/60 dark:bg-amber-950/20"
        >
          <div className="mb-2.5 text-xs font-semibold uppercase tracking-wider text-amber-800 dark:text-amber-300">
            Phân biệt · <ZhText text={c.title} />
            <SourceTag tag={c.tag} />
          </div>
          <div className="grid gap-2.5 sm:grid-cols-2">
            {c.points.map((p, pi) => (
              <div
                key={pi}
                className="rounded-md border border-amber-200/70 bg-white/90 p-2.5 dark:border-amber-900/40 dark:bg-slate-900/70"
              >
                <div className="flex flex-wrap items-baseline gap-2">
                  <span className="text-lg text-stone-900 dark:text-stone-100">
                    <ZhText text={p.zh} />
                  </span>
                  {p.py && (
                    <span className="text-xs text-stone-500 dark:text-slate-400">
                      <ZhText text={p.py} />
                    </span>
                  )}
                  <SourceTag tag={p.tag} />
                </div>
                <p className="mt-1 text-sm leading-6 text-stone-700 dark:text-slate-300">
                  <ZhText text={p.desc} />
                </p>
                {p.eg?.length ? (
                  <ul className="mt-1.5 space-y-1 border-t border-stone-100 pt-1.5 dark:border-slate-800">
                    {p.eg.map((eg, ei) => (
                      <li
                        key={ei}
                        className="text-xs leading-5 text-stone-600 dark:text-slate-400"
                      >
                        <span className="text-sm text-stone-900 dark:text-stone-100">
                          <ZhText text={eg.zh} />
                        </span>{" "}
                        {eg.py && <span>({eg.py})</span>} —{" "}
                        <ZhText text={eg.vi} />
                        <SourceTag tag={eg.tag} />
                      </li>
                    ))}
                  </ul>
                ) : null}
                {p.examples?.length ? (
                  <div className="mt-2 border-t border-stone-100 pt-1.5 dark:border-slate-800">
                    <SentencesBlock list={p.examples} />
                  </div>
                ) : null}
              </div>
            ))}
          </div>
          {c.examples?.length ? (
            <div className="mt-2.5 rounded-md border border-amber-200/70 bg-white/90 p-2.5 dark:border-amber-900/40 dark:bg-slate-900/70">
              <SentencesBlock list={c.examples} />
            </div>
          ) : null}
        </div>
      ))}
    </div>
  );
}

function EntryDetails({
  entry,
  posLabels,
}: {
  entry: VocabEntry;
  posLabels: Record<string, string>;
}) {
  const hasUsage = Boolean(entry.usage?.length);
  const hasExamples = entry.examples.length > 0;
  const hasRelated = Boolean(entry.related?.length);
  const hasCompare = Boolean(entry.compare?.length);
  const hasNotes = Boolean(entry.notes?.length);

  if (!hasUsage && !hasExamples && !hasRelated && !hasCompare && !hasNotes) {
    return null;
  }

  return (
    <div className="space-y-4 border-t border-stone-200/80 pt-3.5 dark:border-slate-800">
      {(hasUsage || hasExamples) && (
        <div
          className={`grid gap-4 ${
            hasUsage && hasExamples
              ? "md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.3fr)]"
              : ""
          }`}
        >
          {hasUsage && (
            <div className="rounded-lg bg-stone-50/80 p-3 dark:bg-slate-800/40">
              <UsageBlock groups={entry.usage} />
            </div>
          )}
          {hasExamples && (
            <div>
              <div className="mb-1.5 text-[11px] font-semibold uppercase tracking-wider text-stone-500 dark:text-slate-400">
                Ví dụ
              </div>
              <SentencesBlock list={entry.examples} />
            </div>
          )}
        </div>
      )}

      {hasRelated && (
        <RelatedBlock related={entry.related} posLabels={posLabels} />
      )}
      {hasCompare && <CompareBlock compare={entry.compare} />}

      {hasNotes && (
        <div className="rounded-lg bg-stone-50 px-3.5 py-2.5 text-sm leading-6 text-stone-700 dark:bg-slate-800/60 dark:text-slate-300">
          {entry.notes!.map((n, i) => (
            <div key={i}>
              <span className="font-semibold text-stone-900 dark:text-stone-100">
                Ghi chú:{" "}
              </span>
              <ZhText text={n} />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

/* ============================ MAIN VIEW =============================== */

export default function VocabLesson({
  lessonId,
  audioSource,
  sections,
  posLabels,
  lessonTitle,
}: VocabLessonProps) {
  const mergedPosLabels = useMemo(
    () => ({ ...DEFAULT_POS_LABEL, ...posLabels }),
    [posLabels],
  );

  // Phần có trong file nghe: ưu tiên section có jumpLinks, fallback section đầu tiên
  const audioSection = useMemo(
    () => sections.find((s) => s.jumpLinks) ?? sections[0],
    [sections],
  );

  const audioEntries = useMemo(
    () => audioSection?.entries ?? [],
    [audioSection],
  );

  const subItems = useMemo<SubTextItem[]>(
    () =>
      audioEntries.map((entry) => ({
        id: String(entry.id),
        zh: entry.zh,
        py: entry.py,
        vi: entry.vi,
      })),
    [audioEntries],
  );

  const audioRef = useRef<HTMLAudioElement>(null);
  const alignedKeyRef = useRef<string | null>(null);
  const segmentStopAtRef = useRef<number | null>(null);
  const alignPromiseRef = useRef<Promise<TimedCue<SubTextItem>[]> | null>(null);

  const [mode, setMode] = useState<ViewMode>("audio");
  const [playbackRate, setPlaybackRate] = useState<number>(1);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [alignedCues, setAlignedCues] = useState<
    TimedCue<SubTextItem>[] | null
  >(null);
  const [isAligning, setIsAligning] = useState(false);
  const [alignError, setAlignError] = useState<string | null>(null);

  // Chế độ 1: Nghe từng từ
  const [focusedIdx, setFocusedIdx] = useState(0);
  const [blindMode, setBlindMode] = useState(false);
  const [revealedIds, setRevealedIds] = useState<Record<string, boolean>>({});
  const [listenedIds, setListenedIds] = useState<Record<string, boolean>>({});
  const [playingEntryId, setPlayingEntryId] = useState<string | null>(null);

  // Chế độ 2: Tất cả & Mục lục
  const [searchQuery, setSearchQuery] = useState("");
  const [activeSectionTitle, setActiveSectionTitle] = useState<string>("ALL");
  const [compactAll, setCompactAll] = useState(false);
  const [expandedCardIds, setExpandedCardIds] = useState<
    Record<string, boolean>
  >({});
  const [mobileTocOpen, setMobileTocOpen] = useState(false);
  const [activeTocId, setActiveTocId] = useState<string | null>(null);

  const cues = useMemo(() => {
    if (alignedCues && alignedCues.length === subItems.length) {
      return alignedCues;
    }
    const estDuration =
      duration > 0 ? duration : Math.max(40, subItems.length * 2.4);
    return buildFallbackCues(subItems, estDuration, 0);
  }, [alignedCues, subItems, duration]);

  const cueById = useMemo(() => {
    const map = new Map<
      string,
      { cue: TimedCue<SubTextItem>; index: number }
    >();
    cues.forEach((cue, index) => map.set(cue.id, { cue, index }));
    return map;
  }, [cues]);

  const ensureAligned = useCallback(async (): Promise<
    TimedCue<SubTextItem>[]
  > => {
    const key = `${audioSource}::${subItems.length}`;
    if (
      alignedKeyRef.current === key &&
      alignedCues &&
      alignedCues.length === subItems.length
    ) {
      return alignedCues;
    }
    if (alignPromiseRef.current) {
      return alignPromiseRef.current;
    }
    if (!audioSource || subItems.length === 0) {
      return cues;
    }

    const job = (async () => {
      setIsAligning(true);
      setAlignError(null);
      try {
        const result = await fetchAndAlignAudio(audioSource, subItems, {
          mode: "word",
        });
        if (result.cues.length > 0) {
          alignedKeyRef.current = key;
          setAlignedCues(result.cues);
          setDuration(result.duration);
          return result.cues;
        }
        return cues;
      } catch {
        setAlignError(
          "Không tách được sóng âm tự động, dùng mốc thời gian ước lượng.",
        );
        return cues;
      } finally {
        setIsAligning(false);
        alignPromiseRef.current = null;
      }
    })();

    alignPromiseRef.current = job;
    return job;
  }, [audioSource, subItems, alignedCues, cues]);

  const markListened = useCallback((id: string) => {
    setListenedIds((prev) => (prev[id] ? prev : { ...prev, [id]: true }));
  }, []);

  // Phát đúng 1 từ [cue.start, cue.end] rồi tự dừng lại
  const playWordAt = useCallback(
    async (index: number) => {
      if (audioEntries.length === 0) return;
      const clamped = Math.max(0, Math.min(audioEntries.length - 1, index));
      setFocusedIdx(clamped);

      const resolvedCues = await ensureAligned();
      const cue = resolvedCues[clamped] ?? cues[clamped];
      const audio = audioRef.current;
      if (!cue || !audio) return;

      const seekStart = Math.max(0, cue.start - 0.04);
      segmentStopAtRef.current = cue.end + 0.14;
      setPlayingEntryId(cue.id);
      markListened(cue.id);

      audio.playbackRate = playbackRate;
      audio.currentTime = seekStart;
      setCurrentTime(seekStart);
      try {
        await audio.play();
      } catch {
        segmentStopAtRef.current = null;
        setPlayingEntryId(null);
      }
    },
    [audioEntries.length, ensureAligned, cues, playbackRate, markListened],
  );

  const playEntryById = useCallback(
    async (entryId: string) => {
      const audio = audioRef.current;
      if (playingEntryId === entryId && audio && !audio.paused) {
        audio.pause();
        segmentStopAtRef.current = null;
        setPlayingEntryId(null);
        return;
      }
      const found = cueById.get(entryId);
      if (!found) return;
      await playWordAt(found.index);
    },
    [playingEntryId, cueById, playWordAt],
  );

  const stopSegmentPlayback = useCallback(() => {
    const audio = audioRef.current;
    if (audio && !audio.paused) {
      audio.pause();
    }
    segmentStopAtRef.current = null;
    setPlayingEntryId(null);
  }, []);

  // Vòng lặp kiểm tra điểm dừng sau 1 từ (rAF + onTimeUpdate fallback)
  const syncAudioFrame = useCallback(
    (t: number) => {
      setCurrentTime(t);
      const stopAt = segmentStopAtRef.current;
      const audio = audioRef.current;

      if (stopAt !== null && t >= stopAt) {
        if (audio && !audio.paused) {
          audio.pause();
        }
        segmentStopAtRef.current = null;
        setPlayingEntryId(null);
        return;
      }

      // Khi người dùng bấm play trực tiếp trên thanh <audio> (nghe liên tục), cập nhật từ đang phát
      if (stopAt === null && cues.length > 0) {
        const idx = findActiveCueIndex(cues, t);
        if (idx >= 0) {
          setFocusedIdx((prev) => (prev === idx ? prev : idx));
        }
      }
    },
    [cues],
  );

  useEffect(() => {
    if (!isPlaying) return;
    let rafId = 0;
    const tick = () => {
      const audio = audioRef.current;
      if (audio) {
        syncAudioFrame(audio.currentTime);
      }
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [isPlaying, syncAudioFrame]);

  // Phím tắt học từ trong chế độ Nghe từng từ
  useEffect(() => {
    if (mode !== "audio") return;
    const onKeyDown = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (
        tag === "INPUT" ||
        tag === "TEXTAREA" ||
        tag === "SELECT" ||
        tag === "AUDIO"
      ) {
        return;
      }
      if (e.key === "ArrowRight") {
        e.preventDefault();
        if (focusedIdx < audioEntries.length - 1) {
          void playWordAt(focusedIdx + 1);
        }
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        if (focusedIdx > 0) {
          void playWordAt(focusedIdx - 1);
        }
      } else if (e.key === "r" || e.key === "R") {
        e.preventDefault();
        void playWordAt(focusedIdx);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mode, focusedIdx, audioEntries.length, playWordAt]);

  const handleRateChange = (rate: number) => {
    setPlaybackRate(rate);
    if (audioRef.current) {
      audioRef.current.playbackRate = rate;
    }
  };

  /* -------------------- Filtered entries cho Mode 2 -------------------- */
  const totalEntryCount = useMemo(
    () => sections.reduce((sum, s) => sum + s.entries.length, 0),
    [sections],
  );

  const filteredSections = useMemo(() => {
    const qRaw = searchQuery.trim();
    const qNorm = normalizeSearch(qRaw);

    return sections
      .filter(
        (sec) =>
          activeSectionTitle === "ALL" || sec.title === activeSectionTitle,
      )
      .map((sec) => {
        if (!qNorm) return sec;
        const entries = sec.entries.filter((entry) => {
          const haystack = [
            String(entry.id),
            entry.zh,
            entry.py,
            entry.hanViet ?? "",
            entry.vi,
            entry.en ?? "",
            ...(entry.related?.flatMap((r) => [
              r.zh,
              r.py ?? "",
              r.vi ?? "",
              r.label,
            ]) ?? []),
            ...entry.examples.map((ex) => `${ex.zh} ${ex.vi}`),
          ]
            .join(" ")
            .toLowerCase();
          return (
            haystack.includes(qRaw.toLowerCase()) ||
            normalizeSearch(haystack).includes(qNorm)
          );
        });
        return { ...sec, entries };
      })
      .filter((sec) => sec.entries.length > 0);
  }, [sections, activeSectionTitle, searchQuery]);

  const visibleEntryCount = useMemo(
    () => filteredSections.reduce((sum, s) => sum + s.entries.length, 0),
    [filteredSections],
  );

  const jumpToEntry = (entryId: string | number) => {
    const idStr = String(entryId);
    setActiveTocId(idStr);
    if (compactAll) {
      setExpandedCardIds((prev) => ({ ...prev, [idStr]: true }));
    }
    setMobileTocOpen(false);
    const el = document.getElementById(`${lessonId}-vocab-${idStr}`);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const currentEntry = audioEntries[focusedIdx] ?? null;
  const currentCue = cues[focusedIdx] ?? null;
  const currentEntryId = currentEntry ? String(currentEntry.id) : "";
  const isCurrentRevealed = !blindMode || Boolean(revealedIds[currentEntryId]);
  const isCurrentPlaying = Boolean(
    currentEntryId && playingEntryId === currentEntryId && isPlaying,
  );
  const listenedCount = Object.keys(listenedIds).length;

  return (
    <main className="mx-auto w-full min-w-0 max-w-6xl px-3 pb-10 pt-2 sm:px-4">
      {/* Thanh chế độ & trình phát âm thanh dùng chung */}
      <div className="mb-4 rounded-sm border border-stone-200 bg-white p-3.5 dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-3">
            <div className="inline-flex rounded-lg bg-stone-100 p-1 dark:bg-slate-800">
              <button
                type="button"
                onClick={() => setMode("audio")}
                className={`inline-flex cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${
                  mode === "audio"
                    ? "shadow-xs bg-white text-stone-900 dark:bg-slate-700 dark:text-white"
                    : "text-stone-600 hover:text-stone-900 dark:text-slate-400 dark:hover:text-white"
                }`}
              >
                <Headphones className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Nghe từng từ</span>
              </button>
              <button
                type="button"
                onClick={() => setMode("all")}
                className={`inline-flex cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${
                  mode === "all"
                    ? "shadow-xs bg-white text-stone-900 dark:bg-slate-700 dark:text-white"
                    : "text-stone-600 hover:text-stone-900 dark:text-slate-400 dark:hover:text-white"
                }`}
              >
                <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Tất cả &amp; Mục lục</span>
              </button>
            </div>

            {lessonTitle && (
              <span className="text-xs font-medium text-stone-500 dark:text-slate-400">
                <ZhText text={lessonTitle} />
              </span>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-3 text-xs text-stone-500 dark:text-slate-400">
            {audioEntries.length > 0 && (
              <span className="tabular-nums">
                Đã nghe {listenedCount}/{audioEntries.length} từ
              </span>
            )}
            <div className="inline-flex items-center gap-1 rounded-md border border-stone-200 px-1.5 py-0.5 dark:border-slate-700">
              {PLAYBACK_RATES.map((r) => (
                <button
                  key={r}
                  type="button"
                  onClick={() => handleRateChange(r)}
                  className={`cursor-pointer rounded px-1.5 py-0.5 text-[11px] font-medium tabular-nums transition-colors ${
                    playbackRate === r
                      ? "bg-stone-800 text-white dark:bg-stone-200 dark:text-stone-900"
                      : "text-stone-600 hover:bg-stone-100 dark:text-slate-400 dark:hover:bg-slate-800"
                  }`}
                >
                  {r}x
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Audio bar */}
        <div className="mt-3 flex flex-col gap-2 sm:flex-row sm:items-center">
          <audio
            ref={audioRef}
            controls
            preload="none"
            className="lesson-audio h-9 w-full flex-1"
            onLoadedMetadata={(e) => {
              const d = e.currentTarget.duration;
              if (Number.isFinite(d) && d > 0) setDuration(d);
            }}
            onTimeUpdate={(e) => syncAudioFrame(e.currentTarget.currentTime)}
            onPlay={() => {
              setIsPlaying(true);
              void ensureAligned();
            }}
            onPause={() => {
              setIsPlaying(false);
            }}
            onEnded={() => {
              setIsPlaying(false);
              segmentStopAtRef.current = null;
              setPlayingEntryId(null);
            }}
          >
            <source src={audioSource} type="audio/mpeg" />
            Trình duyệt của bạn không hỗ trợ phát âm thanh.
          </audio>

          {isAligning && (
            <span className="shrink-0 text-xs text-stone-500 dark:text-slate-400">
              Đang khớp mốc từng từ...
            </span>
          )}
          {!isAligning && alignError && (
            <span className="shrink-0 text-xs text-amber-700 dark:text-amber-400">
              {alignError}
            </span>
          )}
        </div>
      </div>

      {/* ================= CHẾ ĐỘ 1: NGHE TỪNG TỪ ================= */}
      {mode === "audio" && currentEntry && (
        <div className="space-y-4">
          {/* Thanh điều khiển phiên học 1 từ */}
          <div className="flex flex-wrap items-center justify-between gap-2 px-0.5 text-xs text-stone-500 dark:text-slate-400">
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-medium tabular-nums text-stone-800 dark:text-stone-200">
                Từ {focusedIdx + 1} / {audioEntries.length}
              </span>
              {currentCue && (
                <span className="font-mono tabular-nums text-stone-400 dark:text-slate-500">
                  · {formatCueTime(currentCue.start)} –{" "}
                  {formatCueTime(currentCue.end)}
                </span>
              )}
              <span className="hidden text-stone-400 dark:text-slate-500 sm:inline">
                · Tự động dừng sau mỗi từ
              </span>
            </div>

            <button
              type="button"
              onClick={() => setBlindMode((v) => !v)}
              aria-pressed={blindMode}
              className={`inline-flex cursor-pointer items-center gap-1.5 rounded-lg border px-2.5 py-1 text-xs font-medium transition-colors ${
                blindMode
                  ? "border-stone-800 bg-stone-800 text-white dark:border-stone-200 dark:bg-stone-200 dark:text-stone-900"
                  : "border-stone-200 bg-white text-stone-600 hover:bg-stone-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800"
              }`}
            >
              {blindMode ? (
                <>
                  <EyeOff className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Nghe đoán: Đang ẩn chữ</span>
                </>
              ) : (
                <>
                  <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Ẩn chữ để nghe đoán</span>
                </>
              )}
            </button>
          </div>

          {/* Thẻ từ đang học */}
          <article className="rounded-sm border border-stone-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900 sm:p-6">
            {/* Metadata + Action Buttons */}
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div className="min-w-0 flex-1 space-y-2">
                <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-stone-500 dark:text-slate-400">
                  <span className="font-mono font-semibold tabular-nums text-stone-700 dark:text-slate-300">
                    #{currentEntry.id}
                  </span>
                  {currentEntry.pos.length > 0 && (
                    <span>
                      · {formatPosInline(currentEntry.pos, mergedPosLabels)}
                    </span>
                  )}
                  {isCurrentRevealed && currentEntry.hanViet && (
                    <span className="font-semibold uppercase tracking-wide text-stone-600 dark:text-slate-300">
                      · <ZhText text={currentEntry.hanViet} />
                    </span>
                  )}
                  {listenedIds[currentEntryId] && (
                    <span className="inline-flex items-center gap-1 text-emerald-700 dark:text-emerald-400">
                      · <Check className="h-3.5 w-3.5" aria-hidden="true" /> Đã
                      nghe
                    </span>
                  )}
                </div>

                {isCurrentRevealed ? (
                  <>
                    <div className="flex flex-wrap items-baseline gap-x-3.5 gap-y-1">
                      <h2 className="ztai__zh text-4xl font-normal leading-tight text-stone-950 dark:text-white sm:text-5xl">
                        {currentEntry.zh}
                      </h2>
                      <span className="text-lg font-medium text-sky-700 dark:text-sky-300 sm:text-xl">
                        <ZhText text={currentEntry.py} />
                      </span>
                    </div>
                    <div className="space-y-0.5 pt-0.5">
                      <p className="text-lg font-medium text-stone-900 dark:text-stone-100 sm:text-xl">
                        <ZhText text={currentEntry.vi} />
                      </p>
                      {currentEntry.en && (
                        <p className="text-sm text-stone-500 dark:text-slate-400">
                          <ZhText text={currentEntry.en} />
                        </p>
                      )}
                    </div>
                  </>
                ) : (
                  <div className="rounded-xl border border-dashed border-stone-300 bg-stone-50/70 px-4 py-5 text-center dark:border-slate-700 dark:bg-slate-800/40">
                    <p className="text-sm text-stone-600 dark:text-slate-300">
                      Bấm <strong>Nghe từ này</strong> để nghe phát âm trước khi
                      xem chữ Hán và nghĩa.
                    </p>
                    <button
                      type="button"
                      onClick={() =>
                        setRevealedIds((prev) => ({
                          ...prev,
                          [currentEntryId]: true,
                        }))
                      }
                      className="mt-3 inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-stone-300 bg-white px-3 py-1.5 text-xs font-medium text-stone-700 hover:bg-stone-100 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
                    >
                      <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Hiện nội dung từ này</span>
                    </button>
                  </div>
                )}
              </div>
            </div>

            {/* Thanh hành động chính: Nghe lại / Học tiếp */}
            <div className="mt-5 flex flex-wrap items-center gap-2 border-t border-stone-100 pt-4 dark:border-slate-800">
              <button
                type="button"
                disabled={focusedIdx <= 0}
                onClick={() => void playWordAt(focusedIdx - 1)}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-stone-300 bg-white px-3 py-2 text-xs font-medium text-stone-700 hover:bg-stone-100 disabled:cursor-not-allowed disabled:opacity-40 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
              >
                <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                <span>Từ trước</span>
              </button>

              {isCurrentPlaying ? (
                <button
                  type="button"
                  onClick={stopSegmentPlayback}
                  className="inline-flex cursor-pointer items-center gap-2 rounded-lg bg-stone-800 px-4 py-2 text-xs font-semibold text-white hover:bg-stone-700 dark:bg-stone-200 dark:text-stone-900 dark:hover:bg-white"
                >
                  <Pause className="h-4 w-4" aria-hidden="true" />
                  <span>Tạm dừng</span>
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => void playWordAt(focusedIdx)}
                  className="inline-flex cursor-pointer items-center gap-2 rounded-lg bg-stone-900 px-4 py-2 text-xs font-semibold text-white hover:bg-stone-800 dark:bg-stone-100 dark:text-stone-900 dark:hover:bg-white"
                >
                  {listenedIds[currentEntryId] ? (
                    <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                  ) : (
                    <Volume2 className="h-4 w-4" aria-hidden="true" />
                  )}
                  <span>
                    {listenedIds[currentEntryId]
                      ? "Nghe lại từ này"
                      : "Nghe từ này"}
                  </span>
                </button>
              )}

              <button
                type="button"
                disabled={focusedIdx >= audioEntries.length - 1}
                onClick={() => void playWordAt(focusedIdx + 1)}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg bg-sky-700 px-4 py-2 text-xs font-semibold text-white hover:bg-sky-600 disabled:cursor-not-allowed disabled:opacity-40 dark:bg-sky-600 dark:hover:bg-sky-500"
              >
                <span>Nghe tiếp</span>
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </button>

              <span className="ml-auto hidden text-[11px] text-stone-400 dark:text-slate-500 sm:inline">
                Phím tắt: ← Trước · R Nghe lại · → Tiếp
              </span>
            </div>

            {isCurrentRevealed && (
              <div className="mt-4">
                <EntryDetails
                  entry={currentEntry}
                  posLabels={mergedPosLabels}
                />
              </div>
            )}
          </article>

          {/* Thanh chọn nhanh từng từ trong Mode 1 */}
          <div className="rounded-sm border border-stone-200 bg-white p-3.5 dark:border-slate-800 dark:bg-slate-900">
            <div className="mb-2 flex items-center justify-between text-xs text-stone-500 dark:text-slate-400">
              <span className="font-medium text-stone-700 dark:text-slate-300">
                Chọn nhanh từ trong bài nghe ({audioEntries.length} từ)
              </span>
              <span>Bấm vào từ để nghe và học ngay</span>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {audioEntries.map((entry, idx) => {
                const idStr = String(entry.id);
                const isActive = idx === focusedIdx;
                const isDone = Boolean(listenedIds[idStr]);
                return (
                  <button
                    key={idStr}
                    type="button"
                    onClick={() => void playWordAt(idx)}
                    className={`inline-flex cursor-pointer items-baseline gap-1 rounded-md border px-2.5 py-1 text-sm transition-colors ${
                      isActive
                        ? "border-stone-800 bg-stone-900 text-white dark:border-stone-200 dark:bg-stone-100 dark:text-stone-900"
                        : isDone
                          ? "border-emerald-200 bg-emerald-50/70 text-stone-800 hover:bg-emerald-100/70 dark:border-emerald-900/50 dark:bg-emerald-950/30 dark:text-slate-200"
                          : "border-stone-200 bg-stone-50/70 text-stone-700 hover:bg-stone-100 dark:border-slate-700 dark:bg-slate-800/60 dark:text-slate-300 dark:hover:bg-slate-800"
                    }`}
                  >
                    <span
                      className={`font-mono text-[11px] tabular-nums ${
                        isActive
                          ? "text-stone-300 dark:text-stone-600"
                          : "text-stone-400"
                      }`}
                    >
                      {idx + 1}.
                    </span>
                    <span className="ztai__zh text-base">{entry.zh}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {sections.length > 1 && (
            <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg bg-stone-100/80 px-3.5 py-2.5 text-xs text-stone-600 dark:bg-slate-800/60 dark:text-slate-300">
              <span>
                Ngoài {audioEntries.length} từ trong file nghe, bài này còn{" "}
                <strong>{totalEntryCount - audioEntries.length}</strong> từ bổ
                sung &amp; mẫu câu.
              </span>
              <button
                type="button"
                onClick={() => setMode("all")}
                className="cursor-pointer font-medium text-sky-700 hover:underline dark:text-sky-400"
              >
                Xem ở &ldquo;Tất cả &amp; Mục lục&rdquo; →
              </button>
            </div>
          )}
        </div>
      )}

      {/* ============ CHẾ ĐỘ 2: HIỆN TẤT CẢ + MỤC LỤC + SEARCH ============ */}
      {mode === "all" && (
        <div className="space-y-4">
          {/* Thanh tìm kiếm & lọc sticky */}
          <div className="shadow-xs sticky top-2 z-20 rounded-xl border border-stone-200 bg-white/95 p-3 backdrop-blur dark:border-slate-800 dark:bg-slate-900/95">
            <div className="flex flex-wrap items-center gap-2">
              <div className="relative min-w-52 flex-1">
                <Search
                  className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-stone-400"
                  aria-hidden="true"
                />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Tìm chữ Hán, pinyin (vd: yuanwang), nghĩa Việt..."
                  className="w-full rounded-lg border border-stone-200 bg-stone-50 py-2 pl-9 pr-8 text-sm text-stone-900 placeholder:text-stone-400 focus:border-sky-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-sky-500/20 dark:border-slate-700 dark:bg-slate-800 dark:text-stone-100 dark:focus:bg-slate-900"
                />
                {searchQuery && (
                  <button
                    type="button"
                    aria-label="Xóa tìm kiếm"
                    onClick={() => setSearchQuery("")}
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 cursor-pointer rounded p-0.5 text-stone-400 hover:text-stone-700"
                  >
                    <X className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                )}
              </div>

              <button
                type="button"
                onClick={() => setCompactAll((v) => !v)}
                className={`inline-flex cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-lg border px-3 py-2 text-xs font-medium transition-colors ${
                  compactAll
                    ? "border-stone-800 bg-stone-800 text-white dark:border-stone-200 dark:bg-stone-200 dark:text-stone-900"
                    : "border-stone-200 bg-white text-stone-700 hover:bg-stone-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
                }`}
              >
                {compactAll ? (
                  <>
                    <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Đang rút gọn</span>
                  </>
                ) : (
                  <>
                    <ChevronUp className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Thu gọn chi tiết</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={() => setMobileTocOpen((v) => !v)}
                className="inline-flex cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-lg border border-stone-200 bg-white px-3 py-2 text-xs font-medium text-stone-700 hover:bg-stone-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 lg:hidden"
              >
                <ListTree className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Mục lục ({visibleEntryCount})</span>
              </button>
            </div>

            {/* Lọc theo phần + đếm kết quả */}
            <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => setActiveSectionTitle("ALL")}
                  className={`cursor-pointer rounded-md px-2.5 py-1 text-xs font-medium transition-colors ${
                    activeSectionTitle === "ALL"
                      ? "bg-stone-800 text-white dark:bg-stone-200 dark:text-stone-900"
                      : "bg-stone-100 text-stone-600 hover:bg-stone-200/70 dark:bg-slate-800 dark:text-slate-300"
                  }`}
                >
                  Tất cả ({totalEntryCount})
                </button>
                {sections.map((sec) => (
                  <button
                    key={sec.title}
                    type="button"
                    onClick={() => setActiveSectionTitle(sec.title)}
                    className={`cursor-pointer rounded-md px-2.5 py-1 text-xs font-medium transition-colors ${
                      activeSectionTitle === sec.title
                        ? "bg-stone-800 text-white dark:bg-stone-200 dark:text-stone-900"
                        : "bg-stone-100 text-stone-600 hover:bg-stone-200/70 dark:bg-slate-800 dark:text-slate-300"
                    }`}
                  >
                    <ZhText text={sec.title} /> ({sec.entries.length})
                  </button>
                ))}
              </div>

              <span className="text-xs tabular-nums text-stone-400 dark:text-slate-500">
                Hiện {visibleEntryCount}/{totalEntryCount} mục
              </span>
            </div>

            {/* Mục lục rút gọn trên màn hình nhỏ */}
            {mobileTocOpen && (
              <nav
                aria-label="Mục lục từ vựng"
                className="mt-3 max-h-60 overflow-y-auto border-t border-stone-200 pt-2.5 dark:border-slate-800 lg:hidden"
              >
                <div className="grid grid-cols-2 gap-1.5 sm:grid-cols-3">
                  {filteredSections.flatMap((sec) =>
                    sec.entries.map((entry) => (
                      <button
                        key={String(entry.id)}
                        type="button"
                        onClick={() => jumpToEntry(entry.id)}
                        className="flex cursor-pointer items-baseline gap-1.5 rounded-md border border-stone-200 px-2 py-1 text-left text-xs hover:bg-stone-100 dark:border-slate-700 dark:hover:bg-slate-800"
                      >
                        <span className="font-mono text-[10px] tabular-nums text-stone-400">
                          {entry.id}
                        </span>
                        <span className="ztai__zh truncate text-sm text-stone-800 dark:text-stone-100">
                          {entry.zh}
                        </span>
                      </button>
                    )),
                  )}
                </div>
              </nav>
            )}
          </div>

          {/* Bố cục 2 cột: Mục lục sticky bên trái (desktop) + danh sách từ */}
          <div className="grid gap-5 lg:grid-cols-[240px_minmax(0,1fr)] lg:items-start">
            <aside className="hidden lg:sticky lg:top-32 lg:block">
              <nav
                aria-label="Mục lục từ vựng"
                className="max-h-[calc(100vh-9.5rem)] overflow-y-auto rounded-xl border border-stone-200 bg-white p-3 dark:border-slate-800 dark:bg-slate-900"
              >
                <div className="mb-2 flex items-center justify-between px-1 text-[11px] font-semibold uppercase tracking-wider text-stone-500 dark:text-slate-400">
                  <span>Mục lục</span>
                  <span className="tabular-nums">{visibleEntryCount}</span>
                </div>

                {filteredSections.length === 0 ? (
                  <p className="px-1 py-2 text-xs text-stone-400">
                    Không có mục phù hợp.
                  </p>
                ) : (
                  <div className="space-y-3">
                    {filteredSections.map((sec) => (
                      <div key={sec.title} className="space-y-0.5">
                        <div className="px-1.5 py-1 text-[11px] font-medium text-stone-400 dark:text-slate-500">
                          <ZhText text={sec.title} />
                        </div>
                        {sec.entries.map((entry) => {
                          const idStr = String(entry.id);
                          const isSelected = activeTocId === idStr;
                          return (
                            <button
                              key={idStr}
                              type="button"
                              onClick={() => jumpToEntry(entry.id)}
                              className={`flex w-full cursor-pointer items-baseline justify-between gap-2 rounded-md px-2 py-1 text-left text-xs transition-colors ${
                                isSelected
                                  ? "bg-stone-900 text-white dark:bg-stone-100 dark:text-stone-900"
                                  : "text-stone-700 hover:bg-stone-100 dark:text-slate-300 dark:hover:bg-slate-800"
                              }`}
                            >
                              <span className="flex min-w-0 items-baseline gap-1.5">
                                <span
                                  className={`w-5 shrink-0 font-mono text-[10px] tabular-nums ${
                                    isSelected
                                      ? "text-stone-300 dark:text-stone-600"
                                      : "text-stone-400"
                                  }`}
                                >
                                  {entry.id}
                                </span>
                                <span className="ztai__zh truncate text-sm">
                                  {entry.zh}
                                </span>
                              </span>
                              <span
                                className={`truncate text-[10px] ${
                                  isSelected
                                    ? "text-stone-300 dark:text-stone-600"
                                    : "text-stone-400"
                                }`}
                              >
                                {entry.py}
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    ))}
                  </div>
                )}
              </nav>
            </aside>

            {/* Danh sách thẻ từ vựng gọn gàng */}
            <div className="min-w-0 space-y-6">
              {filteredSections.length === 0 && (
                <div className="rounded-xl border border-stone-200 bg-white p-8 text-center text-sm text-stone-500 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-400">
                  Không tìm thấy từ nào khớp với &ldquo;{searchQuery}&rdquo;.
                </div>
              )}

              {filteredSections.map((sec) => (
                <section key={sec.title} className="space-y-3">
                  <header className="flex flex-wrap items-baseline justify-between gap-2 border-b border-stone-200 pb-2 dark:border-slate-800">
                    <h2 className="text-base font-semibold text-stone-900 dark:text-stone-100">
                      <ZhText text={sec.title} />
                    </h2>
                    {sec.subtitle && (
                      <span className="text-xs text-stone-500 dark:text-slate-400">
                        <ZhText text={sec.subtitle} />
                      </span>
                    )}
                  </header>

                  <div className="space-y-3">
                    {sec.entries.map((entry) => {
                      const idStr = String(entry.id);
                      const cueInfo = cueById.get(idStr);
                      const isEntryPlaying = Boolean(
                        cueInfo && playingEntryId === idStr && isPlaying,
                      );
                      const isExpanded =
                        !compactAll || Boolean(expandedCardIds[idStr]);
                      const hasExtra = Boolean(
                        entry.usage?.length ||
                        entry.examples.length ||
                        entry.related?.length ||
                        entry.compare?.length ||
                        entry.notes?.length,
                      );

                      return (
                        <article
                          key={idStr}
                          id={`${lessonId}-vocab-${idStr}`}
                          className={`scroll-mt-36 rounded-xl border bg-white p-4 transition-colors dark:bg-slate-900 ${
                            activeTocId === idStr || isEntryPlaying
                              ? "border-sky-400 ring-1 ring-sky-400/40 dark:border-sky-500"
                              : "border-stone-200 dark:border-slate-800"
                          }`}
                        >
                          <div className="flex flex-wrap items-start justify-between gap-3">
                            <div className="min-w-0 flex-1 space-y-1">
                              <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-0.5">
                                <span className="font-mono text-xs font-semibold tabular-nums text-stone-400">
                                  #{entry.id}
                                </span>
                                <h3 className="ztai__zh text-2xl font-normal leading-tight text-stone-950 dark:text-white sm:text-3xl">
                                  {entry.zh}
                                </h3>
                                <span className="text-sm font-medium text-sky-700 dark:text-sky-300">
                                  <ZhText text={entry.py} />
                                </span>
                                {(entry.pos.length > 0 || entry.hanViet) && (
                                  <span className="text-xs text-stone-500 dark:text-slate-400">
                                    ·{" "}
                                    {[
                                      formatPosInline(
                                        entry.pos,
                                        mergedPosLabels,
                                      ),
                                      entry.hanViet,
                                    ]
                                      .filter(Boolean)
                                      .join(" · ")}
                                  </span>
                                )}
                              </div>

                              <div className="flex flex-wrap items-baseline gap-x-2 text-base text-stone-800 dark:text-slate-100">
                                <span>
                                  <ZhText text={entry.vi} />
                                </span>
                                {entry.en && (
                                  <span className="text-xs text-stone-500 dark:text-slate-400">
                                    ({entry.en})
                                  </span>
                                )}
                              </div>
                            </div>

                            {/* Nút nghe 1 từ & nút chuyển sang chế độ học từng từ */}
                            <div className="flex shrink-0 items-center gap-1.5">
                              {cueInfo && (
                                <>
                                  <button
                                    type="button"
                                    onClick={() => void playEntryById(idStr)}
                                    className={`inline-flex cursor-pointer items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs font-medium tabular-nums transition-colors ${
                                      isEntryPlaying
                                        ? "border-sky-600 bg-sky-700 text-white"
                                        : "border-stone-200 bg-stone-50 text-stone-700 hover:bg-stone-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
                                    }`}
                                  >
                                    {isEntryPlaying ? (
                                      <Pause
                                        className="h-3 w-3"
                                        aria-hidden="true"
                                      />
                                    ) : (
                                      <Play
                                        className="h-3 w-3"
                                        aria-hidden="true"
                                      />
                                    )}
                                    <span>
                                      {formatCueTime(cueInfo.cue.start)}
                                    </span>
                                  </button>

                                  <button
                                    type="button"
                                    title="Học từ này ở chế độ Nghe từng từ"
                                    onClick={() => {
                                      setMode("audio");
                                      void playWordAt(cueInfo.index);
                                    }}
                                    className="cursor-pointer rounded-lg border border-stone-200 bg-white p-1.5 text-stone-500 hover:bg-stone-100 hover:text-stone-800 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-400 dark:hover:text-white"
                                  >
                                    <Headphones
                                      className="h-3.5 w-3.5"
                                      aria-hidden="true"
                                    />
                                  </button>
                                </>
                              )}

                              {compactAll && hasExtra && (
                                <button
                                  type="button"
                                  onClick={() =>
                                    setExpandedCardIds((prev) => ({
                                      ...prev,
                                      [idStr]: !prev[idStr],
                                    }))
                                  }
                                  className="inline-flex cursor-pointer items-center gap-1 rounded-lg border border-stone-200 bg-white px-2 py-1.5 text-xs text-stone-600 hover:bg-stone-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300"
                                >
                                  <span>{isExpanded ? "Ẩn" : "Chi tiết"}</span>
                                  {isExpanded ? (
                                    <ChevronUp
                                      className="h-3 w-3"
                                      aria-hidden="true"
                                    />
                                  ) : (
                                    <ChevronDown
                                      className="h-3 w-3"
                                      aria-hidden="true"
                                    />
                                  )}
                                </button>
                              )}
                            </div>
                          </div>

                          {isExpanded && (
                            <div className="mt-3">
                              <EntryDetails
                                entry={entry}
                                posLabels={mergedPosLabels}
                              />
                            </div>
                          )}
                        </article>
                      );
                    })}
                  </div>
                </section>
              ))}
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
