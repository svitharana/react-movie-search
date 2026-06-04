interface Props {
  searchValue: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

export default function SearchBar({ searchValue, onChange }: Props) {
  return (
    <div className="search-bar">
      <input
        type="text"
        value={searchValue}
        onChange={(e) => onChange(e)}
        placeholder="Search"
      ></input>
    </div>
  );
}
