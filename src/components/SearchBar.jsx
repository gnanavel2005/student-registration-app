export default function SearchBar({ value, onChange }) {
  return (
    <input
      className="search"
      type="search"
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder="Search by name, email or course"
      aria-label="Search students"
    />
  );
}
