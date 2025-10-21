// import React, { useContext, useEffect } from "react";
// import { ThemeContext } from "../context/ThemeContext"; // adjust path if needed

// export default function ThemeToggle() {
//   const { mode, toggleMode } = useContext(ThemeContext);

//   // Apply/remove 'dark' class on the root HTML element
//   useEffect(() => {
//     document.documentElement.classList.toggle("dark", mode === "dark");
//   }, [mode]);

//   return (
//     <button
//       onClick={toggleMode}
//       className="p-2 rounded-full border border-gray-300 dark:border-gray-600 text-gray-800 dark:text-gray-200 bg-white dark:bg-gray-800 hover:bg-gray-100 dark:hover:bg-gray-700 transition"
//       aria-label="Toggle dark mode"
//     >
//       {mode === "dark" ? "🌙" : "☀️"}
//     </button>
//   );
// }
