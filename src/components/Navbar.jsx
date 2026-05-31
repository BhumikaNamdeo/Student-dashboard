// Navbar.jsx
export default function Navbar({ toggleTheme, isDarkMode }) { // <--- Dekhein yahan isDarkMode add kiya hai
  return (
    <nav className="bg-white dark:bg-gray-800 shadow-md p-4 flex justify-between items-center transition-colors duration-300">
      <div className="text-gray-700 dark:text-white font-semibold">
        Student Dashboard
      </div>

      <button 
        onClick={toggleTheme} 
        className="px-4 py-2 bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-white rounded"
      >
        {isDarkMode ? "Switch to Light" : "Switch to Dark"}
      </button>
    </nav>
  );
}