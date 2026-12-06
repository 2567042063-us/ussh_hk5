export default function ToggleButton({
  pressed,
  onClick,
  children,
}: {
  pressed: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      aria-pressed={pressed}
      onClick={onClick}
      className={
        "cursor-pointer rounded-md border border-stone-300 px-3 py-1 text-sm text-stone-800 hover:bg-stone-50" +
        (pressed ? "bg-stone-600" : "bg-stone-200 text-stone-600")
      }
    >
      {children}
    </button>
  );
}
