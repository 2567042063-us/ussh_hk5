type Props = {
  tag: string;
  active?: boolean;
  onClick?: (tag: string) => void;
};

export default function TagBadge({ tag, active, onClick }: Props) {
  const cls = `rounded px-1.5 py-0.5 text-xs ${
    active ? "bg-sky-800 text-white" : "bg-stone-200 text-stone-600"
  }`;

  if (!onClick) return <span className={cls}>{tag}</span>;

  return (
    <button
      type="button"
      onClick={() => onClick(tag)}
      className={`${cls} hover:bg-stone-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-stone-500`}
      title="Lọc theo tag này"
    >
      {tag}
    </button>
  );
}
