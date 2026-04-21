import React, { useEffect, useRef, useState } from "react";

export default function SearchBar({ placeholder = "Search…", onSearch, value, onChange }) {
  const [q, setQ] = useState(value ?? "");
  const onSearchRef = useRef(onSearch);
  onSearchRef.current = onSearch;

  useEffect(() => {
    const t = setTimeout(() => onSearchRef.current?.(q.trim()), 300);
    return () => clearTimeout(t);
  }, [q]);

  // Controlled mode
  function handleChange(e) {
    setQ(e.target.value);
    onChange?.(e.target.value);
  }

  return (
    <div className="flex items-center w-full max-w-lg card px-3 py-2">
      <input
        value={q}
        onChange={handleChange}
        placeholder={placeholder}
        className="w-full bg-transparent outline-none"
      />
      {q && (
        <button className="muted text-sm" onClick={() => { setQ(""); onSearchRef.current?.(""); onChange?.(""); }}>
          clear
        </button>
      )}
    </div>
  );
}
