interface DropMenu {
  title: string;
  value: string;
  data: string[];
  onChange: (e: React.ChangeEvent<HTMLSelectElement>) => void;
}

export default function DropDown({ title, value, data, onChange }: DropMenu) {
  return (
    <div className="drop-down">
      <label>{title}</label>
      <select value={value} onChange={(e) => onChange(e)}>
        <option value="">All</option>
        {data.map((item) => (
          <option value={item}>{item}</option>
        ))}
      </select>
    </div>
  );
}
