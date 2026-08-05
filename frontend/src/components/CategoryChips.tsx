interface Props {
  selected: string;
  onSelect: (category: string) => void;
}

const categories = [
  "All",
  "Technology",
  "AI",
  "Business",
  "Science",
  "Sports",
  "Health",
];

export default function CategoryChips({
  selected,
  onSelect,
}: Props) {
  return (
    <div className="flex flex-wrap gap-3">
      {categories.map((category) => (
        <button
          key={category}
          onClick={() => onSelect(category)}
          className={`rounded-full px-5 py-2 transition ${
            selected === category
              ? "bg-blue-600 text-white"
              : "border border-slate-300 bg-white hover:bg-blue-100"
          }`}
        >
          {category}
        </button>
      ))}
    </div>
  );
}