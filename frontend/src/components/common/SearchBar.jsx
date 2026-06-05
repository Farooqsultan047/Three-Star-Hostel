import React from "react";
import { Search } from "lucide-react";

function SearchBar({ placeholder, value, onChange }) {
  return (
    <div className="relative w-full">

      <Search
        size={20}
        className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
      />

      <input
        type="text"
        placeholder={placeholder || "Search..."}
        value={value}
        onChange={onChange}
        className="
          w-full
          pl-12
          pr-4
          py-3
          border
          border-slate-300
          rounded-xl
          bg-white
          focus:outline-none
          focus:ring-2
          focus:ring-violet-500
          focus:border-violet-500
        "
      />

    </div>
  );
}

export default SearchBar;