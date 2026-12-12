"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  buildFallbackCues,
  fetchAndAlignAudio,
  findActiveCueIndex,
  formatCueTime,
  type SubTextItem,
  type TimedCue,
} from "./audioSubAlign";

export interface UseAudioSubSyncOptions<T extends SubTextItem> {
  audioSource: string;
  items: T[];
}

export function useAudioSubSync<T extends SubTextItem>({
  audioSource,
  items,
}: UseAudioSubSyncOptions<T>) {
  const audioRef = useRef<HTMLAudioElement>(null);
  const alignedKeyRef = useRef<string | null>(null);

  const [subEnabled, setSubEnabled] = useState(false);
  const [autoScrollSub, setAutoScrollSub] = useState(true);
  const [showPy, setShowPy] = useState(true);
  const [showVi, setShowVi] = useState(true);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [alignedCues, setAlignedCues] = useState<TimedCue<T>[] | null>(null);
  const [isAligning, setIsAligning] = useState(false);
  const [loopId, setLoopId] = useState<string | null>(null);

  const cues = useMemo(() => {
    if (alignedCues && alignedCues.length === items.length) {
      return alignedCues;
    }
    const estDuration = duration > 0 ? duration : Math.max(30, items.length * 8);
    return buildFallbackCues(items, estDuration, 0);
  }, [alignedCues, items, duration]);

  const cueById = useMemo(() => {
    const map = new Map<string, TimedCue<T>>();
    cues.forEach((c) => map.set(c.id, c));
    return map;
  }, [cues]);

  const activeCueIndex = useMemo(
    () => findActiveCueIndex(cues, currentTime),
    [cues, currentTime],
  );

  const activeCue = activeCueIndex >= 0 ? cues[activeCueIndex] : null;

  const ensureAligned = useCallback(async () => {
    const key = `${audioSource}::${items.length}`;
    if (!audioSource || alignedKeyRef.current === key || items.length === 0) {
      return;
    }
    alignedKeyRef.current = key;
    setIsAligning(true);
    try {
      const result = await fetchAndAlignAudio(audioSource, items);
      if (result.cues.length > 0) {
        setAlignedCues(result.cues);
        setDuration(result.duration);
      }
    } catch {
      alignedKeyRef.current = null;
    } finally {
      setIsAligning(false);
    }
  }, [audioSource, items]);

  const toggleSub = useCallback(() => {
    setSubEnabled((prev) => {
      const next = !prev;
      if (next) {
        void ensureAligned();
      } else {
        setLoopId(null);
      }
      return next;
    });
  }, [ensureAligned]);

  useEffect(() => {
    if (!isPlaying) return;
    let rafId = 0;
    const tick = () => {
      const audio = audioRef.current;
      if (!audio) return;
      const t = audio.currentTime;
      setCurrentTime(t);

      if (loopId) {
        const target = cueById.get(loopId);
        if (target && t >= target.end + 0.08) {
          audio.currentTime = target.start;
          setCurrentTime(target.start);
        }
      }
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [isPlaying, loopId, cueById]);

  const seekToCue = useCallback(
    (cue: TimedCue<T>) => {
      const audio = audioRef.current;
      if (!audio) return;
      void ensureAligned();
      setLoopId((prev) => (prev && prev !== cue.id ? cue.id : prev));
      audio.currentTime = cue.start;
      setCurrentTime(cue.start);
      void audio.play().catch(() => {});
    },
    [ensureAligned],
  );

  const stepCue = useCallback(
    (delta: number) => {
      if (cues.length === 0) return;
      const baseIdx = activeCueIndex >= 0 ? activeCueIndex : 0;
      const nextIdx = Math.max(0, Math.min(cues.length - 1, baseIdx + delta));
      seekToCue(cues[nextIdx]);
    },
    [cues, activeCueIndex, seekToCue],
  );

  const toggleLoop = useCallback((id: string) => {
    setLoopId((prev) => (prev === id ? null : id));
  }, []);

  const handleLoadedMetadata = useCallback((d: number) => {
    if (Number.isFinite(d) && d > 0) setDuration(d);
  }, []);

  const handlePlay = useCallback(() => {
    setIsPlaying(true);
    if (subEnabled) void ensureAligned();
  }, [subEnabled, ensureAligned]);

  return {
    audioRef,
    subEnabled,
    autoScrollSub,
    setAutoScrollSub,
    showPy,
    setShowPy,
    showVi,
    setShowVi,
    isPlaying,
    setIsPlaying,
    currentTime,
    setCurrentTime,
    isAligning,
    cues,
    cueById,
    activeCueIndex,
    activeCue,
    loopId,
    toggleSub,
    seekToCue,
    stepCue,
    toggleLoop,
    handleLoadedMetadata,
    handlePlay,
  };
}

export interface AudioSubPlayerProps<T extends SubTextItem> {
  audioSource: string;
  sync: ReturnType<typeof useAudioSubSync<T>>;
  showActiveSubCard?: boolean;
}

export function AudioSubPlayer<T extends SubTextItem>({
  audioSource,
  sync,
  showActiveSubCard = true,
}: AudioSubPlayerProps<T>) {
  const {
    audioRef,
    subEnabled,
    autoScrollSub,
    setAutoScrollSub,
    showPy,
    setShowPy,
    showVi,
    setShowVi,
    isAligning,
    cues,
    activeCueIndex,
    activeCue,
    loopId,
    toggleSub,
    stepCue,
    toggleLoop,
    setIsPlaying,
    setCurrentTime,
    handleLoadedMetadata,
    handlePlay,
  } = sync;

  return (
    <div className="z-9 sticky top-0 mb-3 w-full bg-white/95 py-2 backdrop-blur dark:bg-slate-800/95">
      <audio
        ref={audioRef}
        controls
        preload="none"
        className="lesson-audio h-10 w-full"
        onLoadedMetadata={(e) => handleLoadedMetadata(e.currentTarget.duration)}
        onTimeUpdate={(e) => setCurrentTime(e.currentTarget.currentTime)}
        onPlay={handlePlay}
        onPause={() => setIsPlaying(false)}
        onEnded={() => setIsPlaying(false)}
      >
        <source src={audioSource} type="audio/mpeg" />
        Trình duyệt của bạn không hỗ trợ phát âm thanh.
      </audio>

      <div className="mt-2 flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            onClick={toggleSub}
            aria-pressed={subEnabled}
            className={`rounded border px-2.5 py-1 text-xs font-medium transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 ${
              subEnabled
                ? "border-stone-700 bg-stone-800 text-white"
                : "border-stone-300 bg-white text-stone-700 hover:bg-stone-100"
            }`}
          >
            {subEnabled ? "Sub: Bật" : "Bật Sub"}
          </button>

          {subEnabled && (
            <>
              <button
                type="button"
                onClick={() => setShowPy((v) => !v)}
                className={`rounded border px-2 py-1 text-xs transition-colors ${
                  showPy
                    ? "border-stone-400 bg-stone-200 text-stone-900"
                    : "border-stone-200 text-stone-500 hover:bg-stone-100"
                }`}
              >
                Pinyin
              </button>
              <button
                type="button"
                onClick={() => setShowVi((v) => !v)}
                className={`rounded border px-2 py-1 text-xs transition-colors ${
                  showVi
                    ? "border-stone-400 bg-stone-200 text-stone-900"
                    : "border-stone-200 text-stone-500 hover:bg-stone-100"
                }`}
              >
                Việt
              </button>
              <button
                type="button"
                onClick={() => setAutoScrollSub((v) => !v)}
                className={`rounded border px-2 py-1 text-xs transition-colors ${
                  autoScrollSub
                    ? "border-stone-400 bg-stone-200 text-stone-900"
                    : "border-stone-200 text-stone-500 hover:bg-stone-100"
                }`}
              >
                Tự cuộn
              </button>
            </>
          )}
        </div>

        {subEnabled && activeCue && (
          <div className="flex items-center gap-1.5 text-xs text-stone-600">
            {isAligning && (
              <span className="text-stone-400">Đang khớp sóng âm...</span>
            )}
            <button
              type="button"
              onClick={() => stepCue(-1)}
              disabled={activeCueIndex <= 0}
              className="rounded border border-stone-300 px-2 py-0.5 hover:bg-stone-100 disabled:opacity-40"
            >
              ← Trước
            </button>
            <button
              type="button"
              onClick={() => toggleLoop(activeCue.id)}
              className={`rounded border px-2 py-0.5 ${
                loopId === activeCue.id
                  ? "border-amber-400 bg-amber-100 text-amber-900"
                  : "border-stone-300 hover:bg-stone-100"
              }`}
            >
              {loopId === activeCue.id ? "Đang lặp" : "Lặp câu"}
            </button>
            <button
              type="button"
              onClick={() => stepCue(1)}
              disabled={activeCueIndex >= cues.length - 1}
              className="rounded border border-stone-300 px-2 py-0.5 hover:bg-stone-100 disabled:opacity-40"
            >
              Sau →
            </button>
            <span className="font-mono text-stone-500">
              {activeCueIndex + 1}/{cues.length} · {formatCueTime(activeCue.start)}
            </span>
          </div>
        )}
      </div>

      {showActiveSubCard && subEnabled && activeCue && (
        <div className="mt-2 rounded-lg border border-stone-200 bg-stone-50 px-3.5 py-2.5 dark:border-slate-700 dark:bg-slate-900/90">
          <p className="ztai__zh text-lg leading-8 text-stone-900 sm:text-xl dark:text-stone-100">
            {activeCue.item.zh}
          </p>
          {showPy && activeCue.item.py && (
            <p className="mt-0.5 text-xs leading-5 text-stone-500 sm:text-sm dark:text-slate-400">
              {activeCue.item.py}
            </p>
          )}
          {showVi && activeCue.item.vi && (
            <p className="mt-0.5 text-sm leading-5 text-stone-700 dark:text-slate-200">
              {activeCue.item.vi}
            </p>
          )}
        </div>
      )}
    </div>
  );
}
