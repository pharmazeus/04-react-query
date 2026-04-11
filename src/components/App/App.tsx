import { useEffect, useState } from "react";
import styles from "./App.module.css";
import SearchBar from "../SearchBar/SearchBar";
import MovieGrid from "../MovieGrid/MovieGrid";
import Loader from "../Loader/Loader";
import ErrorMessage from "../ErrorMessage/ErrorMessage";
import MovieModal from "../MovieModal/MovieModal";
import type { Movie } from "../../types/movie";
import type { ComponentType } from "react";
import { Toaster } from "react-hot-toast";
import toast from "react-hot-toast";
import { fetchMovies } from "../../services/movieService";
import { keepPreviousData, useQuery } from "@tanstack/react-query";
import ReactPaginateModule from "react-paginate";
import type { ReactPaginateProps } from "react-paginate";

type ModuleWithDefault<T> = { default: T };

const ReactPaginate = (
  ReactPaginateModule as unknown as ModuleWithDefault<
    ComponentType<ReactPaginateProps>
  >
).default;

function App() {
  const [query, setQuery] = useState<string>("");
  const [page, setPage] = useState<number>(1);
  const [selectedMovie, setSelectedMovie] = useState<Movie | null>(null);

  const { data, isError, isLoading, isSuccess, error } = useQuery({
    queryKey: ["movies", query, page],
    queryFn: () => fetchMovies(query, page),
    enabled: query !== "",
    placeholderData: keepPreviousData,
  });

  const handleSearch = (nextQuery: string) => {
    setQuery(nextQuery);
    setPage(1);
    setSelectedMovie(null);
  };

  const totalPages = data?.total_pages ?? 0;
  const movies = data?.results ?? [];
  const hasMovies = movies.length > 0;

  useEffect(() => {
    if (isSuccess && query !== "" && !hasMovies) {
      toast("No movies found for your request.");
    }
  }, [hasMovies, isSuccess, query]);

  return (
    <div className={styles.app}>
      <SearchBar onSubmit={handleSearch} />
      {isLoading ? <Loader /> : null}
      {isError ? <ErrorMessage message={error.message} /> : null}
      {!isLoading && !isError && hasMovies ? (
        <>
          <h1 className={styles.title}>
            {query ? `Search: ${query}` : "Movie gallery"}
          </h1>
          {totalPages > 1 ? (
            <ReactPaginate
              pageCount={totalPages}
              pageRangeDisplayed={5}
              marginPagesDisplayed={1}
              onPageChange={({ selected }) => setPage(selected + 1)}
              forcePage={page - 1}
              containerClassName={styles.pagination}
              activeClassName={styles.active}
              nextLabel="→"
              previousLabel="←"
              disabledClassName={styles.disabled}
            />
          ) : null}
          <MovieGrid movies={movies} onSelect={setSelectedMovie} />
        </>
      ) : null}
      <MovieModal
        movie={selectedMovie}
        onClose={() => setSelectedMovie(null)}
      />
      <Toaster />
    </div>
  );
}

export default App;
