import { Button } from "./ui/Buttons";

export const Pagination = ({
  totalPages,
  currentPage,
  handleNextPage,
  handlePrevPage,
  setCurrentPage,
}: {
  totalPages: number;
  currentPage: number;
  handleNextPage: () => void;
  handlePrevPage: () => void;
  setCurrentPage: (page: number) => void;
}) => {
  return (
    <div className="flex justify-center items-center gap-2 mt-8">
      <Button
        onClick={handlePrevPage}
        disabled={currentPage === 1}
      >
        ← Prev
      </Button>

      {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
        <Button
          key={page}
          onClick={() => setCurrentPage(page)}
          className={`px-3 py-2 rounded-lg text-sm font-medium transition
          ${
            currentPage === page
              ? "bg-blue-600 text-white"
              : "border hover:bg-gray-100"
          }`}
        >
          {page}
        </Button>
      ))}

      <Button
        onClick={handleNextPage}
        disabled={currentPage === totalPages}
      >
        Next →
      </Button>
    </div>
  );
};
