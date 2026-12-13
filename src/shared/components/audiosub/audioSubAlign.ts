export interface SubTextItem {
  id: string;
  zh: string;
  py?: string;
  vi?: string;
}

export interface TimedCue<T extends SubTextItem = SubTextItem> {
  id: string;
  start: number;
  end: number;
  item: T;
}

const decodedBufferCache = new Map<string, AudioBuffer>();

export function formatCueTime(sec: number): string {
  if (!Number.isFinite(sec) || sec < 0) return "00:00";
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
}

export function countHanzi(zh: string): number {
  const matches = zh.match(/[\u4e00-\u9fff]/g);
  return Math.max(1, matches ? matches.length : zh.length);
}

export function buildFallbackCues<T extends SubTextItem>(
  items: T[],
  totalDuration: number,
  introOffset = 0,
): TimedCue<T>[] {
  if (items.length === 0) return [];
  const weights = items.map((item) => countHanzi(item.zh));
  const totalWeight = weights.reduce((acc, w) => acc + w, 0);
  const usable = Math.max(items.length, totalDuration - introOffset);
  let cursor = introOffset;

  return items.map((item, idx) => {
    const span = (weights[idx] / Math.max(1, totalWeight)) * usable;
    const start = cursor;
    const end =
      idx === items.length - 1
        ? Math.max(start + 0.5, totalDuration)
        : cursor + span;
    cursor += span;
    return {
      id: item.id,
      start: Number(start.toFixed(2)),
      end: Number(end.toFixed(2)),
      item,
    };
  });
}

export type AlignMode = "sentence" | "word";

export interface AlignOptions {
  mode?: AlignMode;
}

export function alignItemsWithAudioBuffer<T extends SubTextItem>(
  buffer: AudioBuffer,
  items: T[],
  options: AlignOptions = {},
): TimedCue<T>[] {
  const mode = options.mode ?? "sentence";
  const duration = buffer.duration;
  if (items.length === 0 || !Number.isFinite(duration) || duration <= 0) {
    return [];
  }

  const data = buffer.getChannelData(0);
  const sampleRate = buffer.sampleRate;
  const frameLen = Math.max(1, Math.floor(sampleRate * 0.02)); // 20ms
  const frameCount = Math.floor(data.length / frameLen);
  const rms = new Float32Array(frameCount);
  let maxRms = 0;

  for (let f = 0; f < frameCount; f++) {
    let sum = 0;
    const base = f * frameLen;
    for (let i = 0; i < frameLen; i++) {
      const v = data[base + i];
      sum += v * v;
    }
    const r = Math.sqrt(sum / frameLen);
    rms[f] = r;
    if (r > maxRms) maxRms = r;
  }

  const thresh = maxRms * 0.025;
  const minSilenceFrames = 16; // ~0.32s
  const minSpeechFrames = 10; // ~0.20s

  const chunks: Array<{ start: number; end: number }> = [];
  let inSpeech = false;
  let speechStart = 0;
  let silenceRun = 0;

  for (let f = 0; f < frameCount; f++) {
    if (rms[f] > thresh) {
      if (!inSpeech) {
        inSpeech = true;
        speechStart = f;
      }
      silenceRun = 0;
    } else if (inSpeech) {
      silenceRun++;
      if (silenceRun >= minSilenceFrames) {
        const speechEnd = f - silenceRun;
        if (speechEnd - speechStart >= minSpeechFrames) {
          chunks.push({ start: speechStart * 0.02, end: speechEnd * 0.02 });
        }
        inSpeech = false;
        silenceRun = 0;
      }
    }
  }
  if (inSpeech && frameCount - silenceRun - speechStart >= minSpeechFrames) {
    chunks.push({
      start: speechStart * 0.02,
      end: (frameCount - silenceRun) * 0.02,
    });
  }

  if (chunks.length < items.length) {
    return buildFallbackCues(items, duration, chunks[0]?.start ?? 0);
  }

  // Skip intro announcement before the first long pause:
  // - In "word" mode (vocab), "二 生词" ends by ~4.2s and the first long pause (>1.15s) marks Word 1.
  //   Also merge minor intra-word micro-pauses (<0.75s) and trim any trailing "专名" section beyond items.length.
  // - In "sentence" mode (kewen), lesson title/section/story headers span up to ~15s with >1.15s final pause.
  let bodyStartIdx = 0;
  if (mode === "word") {
    for (let i = 0; i < chunks.length - 1; i++) {
      if (chunks[i].end > 4.2) break;
      const gap = chunks[i + 1].start - chunks[i].end;
      if (gap > 1.15 && chunks.length - (i + 1) >= items.length) {
        bodyStartIdx = i + 1;
        break;
      }
    }
  } else {
    let bestIntroGap = 0;
    for (let i = 0; i < chunks.length - 1; i++) {
      if (chunks[i].end > 15) break;
      const gap = chunks[i + 1].start - chunks[i].end;
      if (gap > 1.15 && gap > bestIntroGap && chunks.length - (i + 1) >= items.length) {
        bestIntroGap = gap;
        bodyStartIdx = i + 1;
      }
    }
  }

  let bodyChunks = chunks.slice(bodyStartIdx);
  if (mode === "word" && bodyChunks.length > items.length) {
    const merged: Array<{ start: number; end: number }> = [];
    for (const chunk of bodyChunks) {
      const prev = merged[merged.length - 1];
      if (prev && chunk.start - prev.end < 0.75) {
        prev.end = chunk.end;
      } else {
        merged.push({ start: chunk.start, end: chunk.end });
      }
    }
    if (merged.length >= items.length) {
      bodyChunks = merged.slice(0, items.length);
    }
  }

  const M = bodyChunks.length;
  const N = items.length;
  if (M < N) {
    return buildFallbackCues(items, duration, bodyChunks[0]?.start ?? 0);
  }

  const hanziCounts = items.map((item) => countHanzi(item.zh));
  const prefSpeech = new Float64Array(M + 1);
  for (let i = 0; i < M; i++) {
    prefSpeech[i + 1] = prefSpeech[i] + (bodyChunks[i].end - bodyChunks[i].start);
  }
  const totalSpeech = prefSpeech[M];
  const totalHanzi = hanziCounts.reduce((acc, c) => acc + c, 0);
  const secPerChar = totalSpeech / Math.max(1, totalHanzi);
  const expectedSpeech = hanziCounts.map((c) => c * secPerChar);

  const INF = 1e12;
  const dp: Float64Array[] = Array.from({ length: N + 1 }, () =>
    new Float64Array(M + 1).fill(INF),
  );
  const back: Int32Array[] = Array.from({ length: N + 1 }, () =>
    new Int32Array(M + 1).fill(-1),
  );
  dp[0][0] = 0;

  for (let i = 1; i <= N; i++) {
    for (let j = i; j <= M - (N - i); j++) {
      for (let k = i - 1; k < j; k++) {
        const speechDur = prefSpeech[j] - prefSpeech[k];
        const durErr = speechDur - expectedSpeech[i - 1];
        const gapBefore = k > 0 ? bodyChunks[k].start - bodyChunks[k - 1].end : 2.0;
        const gapPenalty = i > 1 ? Math.max(0, 0.9 - gapBefore) * 4.5 : 0;
        const cost = dp[i - 1][k] + durErr * durErr + gapPenalty;
        if (cost < dp[i][j]) {
          dp[i][j] = cost;
          back[i][j] = k;
        }
      }
    }
  }

  const aligned: TimedCue<T>[] = new Array(N);
  let cur = M;
  for (let i = N; i >= 1; i--) {
    const prev = back[i][cur];
    const item = items[i - 1];
    aligned[i - 1] = {
      id: item.id,
      start: Number(bodyChunks[prev].start.toFixed(2)),
      end: Number(bodyChunks[cur - 1].end.toFixed(2)),
      item,
    };
    cur = prev;
  }
  return aligned;
}

export async function fetchAndAlignAudio<T extends SubTextItem>(
  audioSource: string,
  items: T[],
  options: AlignOptions = {},
): Promise<{ cues: TimedCue<T>[]; duration: number }> {
  let decoded = decodedBufferCache.get(audioSource);
  if (!decoded) {
    const resp = await fetch(audioSource);
    if (!resp.ok) {
      throw new Error(`Không thể tải file âm thanh (${resp.status})`);
    }
    const arrayBuffer = await resp.arrayBuffer();
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    const ctx = new AudioCtx();
    try {
      decoded = await ctx.decodeAudioData(arrayBuffer);
      decodedBufferCache.set(audioSource, decoded);
    } finally {
      await ctx.close().catch(() => {});
    }
  }
  return {
    cues: alignItemsWithAudioBuffer(decoded, items, options),
    duration: decoded.duration,
  };
}

export function findActiveCueIndex<T extends SubTextItem>(
  cues: TimedCue<T>[],
  currentTime: number,
): number {
  if (cues.length === 0) return -1;
  const exact = cues.findIndex(
    (c) => currentTime >= c.start - 0.12 && currentTime <= c.end + 0.18,
  );
  if (exact >= 0) return exact;
  if (currentTime < cues[0].start) return 0;
  for (let i = cues.length - 1; i >= 0; i--) {
    if (currentTime >= cues[i].start) return i;
  }
  return 0;
}
