import React, { useState } from "react";
import { IoMdSearch } from "react-icons/io";

const SearchBar = ({ searchTerm, onSearchChange }) => {
  return (
    <div className="flex gap-4 items-center rounded-md sm:w-[450px] w-full px-4 py-3 shadow-sm">
      <IoMdSearch className="text-2xl" />
      <input
        type="text"
        placeholder="Search for a country..."
        value={searchTerm}
        onChange={onSearchChange}
        className="md:placeholder:text-[14px] placeholder:text-[12px] outline-none "
      />
    </div>
  );
};

export default SearchBar;
