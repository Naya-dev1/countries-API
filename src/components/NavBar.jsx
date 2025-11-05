import React from "react";
import { IoMoon, IoSunnyOutline } from "react-icons/io5";
import { useTheme } from "../context/ThemeContext";

const NavBar = () => {
  const { theme, toggleTheme } = useTheme();
  return (
    <div className=" justify-between flex md:px-20  px-6 py-8 shadow-md">
      <h2 className="md:text-[22px] text-[16px] font-semibold">
        Where in the world?
      </h2>

      <button onClick={toggleTheme} className="flex gap-2 items-center cursor-pointer">
        {theme === "light" ? <IoMoon /> : <IoSunnyOutline />}
        <p className="md:text-[16px] text-[12px] font-semibold">
          {" "}
          {theme === "light" ? "Dark Mode" : "Light Mode"}
        </p>
      </button>
    </div>
  );
};

export default NavBar;
