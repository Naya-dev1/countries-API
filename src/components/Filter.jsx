import React, { useState } from "react";
import { IoIosArrowDown } from "react-icons/io";

const Filter = ({ selectedRegion, onRegionChange }) => {
  const [iconArrow, setIconArrow] = useState(false);
  const regions = [
    "Africa",
    "Americas",
    "Asia",
    "Europe",
    "Oceania",
    "...",
  ];

  const handleRegionSelect = (region) => {
    if (region === "...") {
      onRegionChange("");
    } else {
      onRegionChange(region);
    }
    setIconArrow(false);
  };

  return (
    <div
      onClick={() => {
        setIconArrow(!iconArrow);
      }}
      className="relative "
    >
      <div className="flex justify-between items-center w-[200px] shadow-sm px-5 py-3 rounded-md">
        <p className="md:text-[14px] text-[12px]">
          {selectedRegion || "Filter by Region"}{" "}
        </p>
        <IoIosArrowDown
          className={`transform ${
            iconArrow ? "rotate-0" : "rotate-180"
          } transition-transform duration-500 ease-in-out `}
        />
      </div>

      {iconArrow && (
        <ul className="absolute left-0  w-[200px]  shadow-md rounded-md bg-white z-10 mt-5">
          {regions.map((region) => (
            <li
              key={region}
              onClick={() => handleRegionSelect(region)}
              className="md:text-[14px] text-[12px] px-6 py-2 cursor-pointer"
            >
              {region === "..." ? "..." : region}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default Filter;
