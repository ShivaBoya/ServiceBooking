// src/components/CountrySelector.jsx
const COUNTRY_OPTIONS = [
  { code: "us", label: "United States" },
  { code: "in", label: "India" },
  { code: "gb", label: "United Kingdom" },
  { code: "au", label: "Australia" },
  { code: "ca", label: "Canada" },
  { code: "za", label: "South Africa" },
];

const CountrySelector = ({ value = "us", onChange }) => {
  return (
    <select
      className="rounded-xl border dark:border-gray-700 border-gray-300 bg-white dark:bg-gray-800 px-3 py-2 text-sm"
      value={value}
      onChange={(e) => onChange(e.target.value)}
      aria-label="Select country"
    >
      {COUNTRY_OPTIONS.map((c) => (
        <option key={c.code} value={c.code}>
          {c.label}
        </option>
      ))}
    </select>
  );
};

export default CountrySelector;
