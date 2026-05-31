import { useEffect, useState } from "react";
import SideBar from "../components/SideBar";
import Navbar from "../components/Navbar";
import Pagination from "../components/Pagination";
import SearchBar from "../components/SearchBar";
import { useStudents } from "../hooks/useStudents";

export default function Dashboard() {
  const { students, error, loading } = useStudents();
  const [search, setSearch] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [isDarkMode, setIsDarkMode] = useState(false);

  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [isDarkMode]);

  const studentsPerPage = 5; //

  if (loading)
    return <div className="text-center p-10 dark:text-white">Loading...</div>;
  if (error) return <div className="text-red-500">Error: {error}</div>;
  if (error) return <div className="text-red-500">Error: {error}</div>;

  const filteredStudents = students.filter((student) =>
    student.name.toLowerCase().includes(search.toLowerCase()),
  );
  const indexOfLast = currentPage * studentsPerPage;
  const indexOfFirst = indexOfLast - studentsPerPage;
  const currentStudents = filteredStudents.slice(indexOfFirst, indexOfLast);
  const totalPages = Math.ceil(filteredStudents.length / studentsPerPage);

  return (
    <div className="flex h-screen bg-gray-100 dark:bg-gray-500 transition-colors duration-300">
      {/* Sidebar component*/}
      <SideBar />

      <div className="flex-1 flex flex-col overflow-hidden">
        <Navbar
          toggleTheme={() => setIsDarkMode(!isDarkMode)}
          isDarkMode={isDarkMode}
        />

        <main className="flex-1 overflow-y-auto p-6">
          <div className="max-w-6xl mx-auto">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold dark:text-white">
                Student List
              </h2>

              {/* SearchBar component */}
              <SearchBar
                searchTerm={search}
                onSearchChange={(e) => {
                  setSearch(e.target.value);
                  setCurrentPage(1);
                }}
              />
            </div>

            <div className="bg-white dark:bg-gray-800 shadow rounded-lg overflow-hidden">
              <table className="w-full text-left">
                <thead className="bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-200">
                  <tr>
                    <th className="p-4">Name</th>
                    <th className="p-4">Email</th>
                  </tr>
                </thead>
                <tbody className="dark:text-gray-300">
                  {currentStudents.map((student) => (
                    <tr
                      key={student.id}
                      className="border-b dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700"
                    >
                      <td className="p-4">{student.name}</td>
                      <td className="p-4">{student.email}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Pagination component */}
            <Pagination
              currentPage={currentPage}
              totalPages={totalPages}
              onPageChange={(page) => setCurrentPage(page)}
            />
          </div>
        </main>
      </div>
    </div>
  );
}
