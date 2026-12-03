export function shuffleArray<T>(items: T[]): T[] {
  const shuffled = [...items];
  for (let index = shuffled.length - 1; index > 0; index--) {
    const swapIndex = Math.floor(Math.random() * (index + 1));
    [shuffled[index], shuffled[swapIndex]] = [
      shuffled[swapIndex],
      shuffled[index],
    ];
  }
  return shuffled;
}

function findTokenOrder(sentence: string, words: string[]): string[] | null {
  const search = (remaining: number[], offset: number): string[] | null => {
    if (remaining.length === 0) {
      return offset === sentence.length ? [] : null;
    }

    for (const wordIndex of remaining) {
      const word = words[wordIndex];
      if (!sentence.startsWith(word, offset)) continue;

      const tail = search(
        remaining.filter((index) => index !== wordIndex),
        offset + word.length,
      );
      if (tail) return [word, ...tail];
    }

    return null;
  };

  return search(
    words.map((_, index) => index),
    0,
  );
}

export function orderWordsFromSentence(
  sentence: string,
  words: string[],
): string[] {
  const exactOrder = findTokenOrder(sentence, words);
  if (exactOrder) return exactOrder;

  const normalize = (value: string) => value.replace(/[\s，。？！、,.?!]/g, "");
  const normalizedSentence = normalize(sentence);
  const normalizedWords = words.map(normalize);
  const normalizedOrder = findTokenOrder(normalizedSentence, normalizedWords);

  if (!normalizedOrder) {
    throw new Error(`Could not match answer to word bank: ${sentence}`);
  }

  const remaining = [...words];
  return normalizedOrder.map((normalizedWord) => {
    const index = remaining.findIndex(
      (word) => normalize(word) === normalizedWord,
    );
    if (index < 0) {
      throw new Error(`Could not match answer token: ${normalizedWord}`);
    }
    return remaining.splice(index, 1)[0];
  });
}
