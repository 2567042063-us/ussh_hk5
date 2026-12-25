import React from "react";

import { parseHlSegments, stripHl } from "./utils";

type Props = {
  zh: string;
  highlight?: boolean;
};

export function HighlightedZh({ zh, highlight = true }: Props) {
  if (!highlight) {
    return <>{stripHl(zh)}</>;
  }

  const segments = parseHlSegments(zh);
  return (
    <>
      {segments.map((seg, i) =>
        seg.highlight ? (
          <strong key={i} className="font-bold text-red-600 dark:text-red-400">
            {seg.text}
          </strong>
        ) : (
          <React.Fragment key={i}>{seg.text}</React.Fragment>
        ),
      )}
    </>
  );
}

/** Tô đậm & áp font chữ Hán cho các đoạn tiếng Trung xen lẫn công thức / ghi chú */
export function MixedZhText({
  text,
  zhClassName = "ztai__zh font-semibold text-stone-900 dark:text-white",
  otherClassName,
}: {
  text: string;
  zhClassName?: string;
  otherClassName?: string;
}) {
  return (
    <>
      {text.split(/([\u3400-\u9fff]+)/g).map((part, idx) =>
        /[\u3400-\u9fff]/.test(part) ? (
          <span key={idx} className={zhClassName}>
            {part}
          </span>
        ) : otherClassName ? (
          <span key={idx} className={otherClassName}>
            {part}
          </span>
        ) : (
          <React.Fragment key={idx}>{part}</React.Fragment>
        ),
      )}
    </>
  );
}
