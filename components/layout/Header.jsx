import React from "react";
import { NavLink } from "react-router-dom";
import MobileNav from "./MobileNav";
import { navlinks, authLinks } from "./navlist";
import { useTheme } from "@/context/ThemeProvider";
import { Sun, Moon } from "lucide-react";

export default function Header() {
  const { theme, toggleTheme } = useTheme();
  return (
    <header className="flex justify-between p-5  shadow-2xl sticky z-50 top-0 bg-white dark:bg-[#206E30]">
      <div className="flex">
         <p className="text-xl font-bold">
          Care <span className="text-green-800">Konnect</span>
        </p>
      </div>
      <nav className="lg:flex hidden gap-20 text-lg  text-gray-500 font-bold">
        {navlinks.map((n) => (
          <NavLink
            key={n.title}
            to={n.path}
            className={({ isActive }) =>
              `${isActive ? "text-green-700 dark:text-gray-800 font-extrabold transition-all duration-300 hover:transform hover:scale-x-120" : "text-gray-500 dark:text-white font-bold "}`
            }
          >
            {n.title}
          </NavLink>
        ))}
      </nav>
      <button
        onClick={toggleTheme}
        className="px-3 py-1.5 rounded-full dark:bg-white/70"
      >
        {theme === "dark" ? (
          <Sun className="text-[#206e30] w-5 h-5" />
        ) : (
          <Moon className="text-green-400 w-5 h-5" />
        )}
      </button>
      <nav className="lg:flex hidden gap-5">
        {authLinks.map((n) => (
          <NavLink
            key={n.title}
            to={n.path}
            className={`border px-3 border-green-500 py-1 rounded-2xl ${n.path === "/signup" ? `text-white bg-green-600` : `bg-white text-green-700`} `}
          >
            {n.title}
          </NavLink>
        ))}
      </nav>
      <div className="lg:hidden">
        <MobileNav />
      </div>
    </header>
  );
}
