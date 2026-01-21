import { useEffect, useState } from "react";
import { SuperheroListItem } from "./SuperheroListItem";
import { Pagination } from "./Pagination";
import { Link } from "react-router-dom";
import { useAppDispatch, useAppSelector } from "../hooks/redux";
import { getSuperheroes } from "../store/reducers/ActionCreators";

const ITEMS_PER_PAGE = 5;

export const SuperheroList = () => {
  const dispatch = useAppDispatch();
  const { superheroes, isLoading, error } = useAppSelector((state) => state.superheroReducer);
  const [currentPage, setCurrentPage] = useState(1);

  const totalPages = Math.ceil(superheroes.length / ITEMS_PER_PAGE);
  const paginatedHeroes = superheroes.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE
  );

  const handlePrevPage = () => setCurrentPage((p) => Math.max(p - 1, 1));
  const handleNextPage = () => setCurrentPage((p) => Math.min(p + 1, totalPages));


  useEffect(() => {
    dispatch(getSuperheroes());
  }, [dispatch]);

  if (isLoading) {
    return <div className="text-center py-10">Loading superheroes...</div>;
  }

  if (error) {
    return <div className="text-center py-10 text-red-500">Error: {error}</div>;
  }
  return (
    <div className="mx-auto px-4 py-8">
      <div className="flex justify-between items-center mb-8">
        <h2 className="text-3xl font-bold">🦸 Superheroes</h2>
        <Link
          to="/superheroes/create"
          className="px-5 py-2.5 rounded-xl bg-green-600 text-white font-medium
                           hover:bg-green-700 transition"
        >
          + Add Superhero
        </Link>
      </div>     
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4">
        {paginatedHeroes.map((hero) => (
          <SuperheroListItem
            key={hero.id}
            superhero={hero}
          />
        ))}
      </div>
      <Pagination
        currentPage={currentPage}
        totalPages={totalPages}
        handleNextPage={handleNextPage}
        handlePrevPage={handlePrevPage}
        setCurrentPage={setCurrentPage}
      />
    </div>
  )
};