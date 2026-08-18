import React from "react";
import { useState, useEffect, useContext, createContext } from "react";

const ThemeContext = createContext();
export default function ThemeProvider({ children }) {
  const currentTheme = localStorage.getItem ("theme")
  const [theme, setTheme] = useState(currentTheme || "light");
  const toggleTheme = () => {
    setTheme((prevTheme) => (prevTheme === "dark" ? "light" : "dark"));
  };
  // local storage is a storage provided by the browser, it is persisitent and data stored in it is unaffected by page rendering and refresh. its methods getItem, setItem, and removeItem. getItem is used to retrieve data, setItem is used to send in data and removeItem is used to remove and delete data.
  // Three steps in using context in react
  // 1) Create Context

  // 2) pass the values to the child components using the provider property from the coontext variable which in this case is ThemeContext
  if (theme === "dark") {
    document.documentElement.classList.add("dark");
  } else {
    document.documentElement.classList.remove("dark");
  }
  localStorage.setItem("theme", theme)
  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

// 3 accessing the values passed through useContext
export function useTheme() {
  return useContext(ThemeContext);
}
