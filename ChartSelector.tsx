interface ChartSelectorProps {
  onSelect: (type: string) => void;
}

export const ChartSelector: React.FC<ChartSelectorProps> = ({ onSelect }) => (
  <div className="flex gap-2">
    {["Bar", "Line", "Pie"].map((type) => (
      <button
        key={type}
        onClick={() => onSelect(type)}
        className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
      >
        {type}
      </button>
    ))}
  </div>
);
