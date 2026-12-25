interface TagListProps {
  readonly items: readonly string[];
  readonly label: string;
}

export function TagList({ items, label }: TagListProps) {
  if (items.length === 0) return null;

  return (
    <ul aria-label={label} className="flex flex-wrap gap-1.5">
      {items.map((item) => (
        <li
          key={item}
          className="rounded-chip bg-orange px-[0.6875rem] py-[0.1875rem] text-chip font-semibold text-white"
        >
          {item}
        </li>
      ))}
    </ul>
  );
}
