//Pagiantion.jsx
export default function Pagination({ currentPage, totalPages, onPageChange }) {
  return (
    <div className="flex gap-2 mt-6 justify-center">
      {Array.from({ length: totalPages }, (_, i) => (
        <button
          key={i}
          onClick={() => onPageChange(i + 1)}
          className={`px-4 py-2 border rounded transition-colors ${
            currentPage === i + 1 
              ? 'bg-gray-600 text-white' 
              : 'bg-white dark:bg-gray-800 dark:text-white dark:border-gray-600 hover:bg-gray-100 dark:hover:bg-gray-700'
          }`}
        >
          {i + 1}
        </button>
      ))}
    </div>
  );
}