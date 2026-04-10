import { useState } from "react";
import styles from "./App.module.css";
import SearchBar from "../SearchBar/SearchBar";
import MovieGrid from "../MovieGrid/MovieGrid";
import Loader from "../Loader/Loader";
import ErrorMessage from "../ErrorMessage/ErrorMessage";
import MovieModal from "../MovieModal/MovieModal";
import type { Movie } from "../../types/movie";
import { Toaster } from "react-hot-toast";
import toast from "react-hot-toast";
import { fetchMovies } from "../../services/movieService";

function App() {
  const [query, setQuery] = useState<string>("");
  const [movies, setMovies] = useState<Movie[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [selectedMovie, setSelectedMovie] = useState<Movie | null>(null);

  const handleSearch = async (nextQuery: string) => {
    setQuery(nextQuery);
    setMovies([]);
    setError(null);
    setLoading(true);
    setSelectedMovie(null);

    try {
      const results = await fetchMovies(nextQuery);
      setMovies(results);

      if (results.length === 0) {
        toast("No movies found for your request.");
      }
    } catch {
      setError("There was an error, please try again...");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={styles.app}>
      <SearchBar onSubmit={handleSearch} />
      {loading ? <Loader /> : null}
      {error ? <ErrorMessage message={error} /> : null}
      {!loading && !error && movies.length > 0 ? (
        <>
          <h1 className={styles.title}>
            {query ? `Search: ${query}` : "Movie gallery"}
          </h1>
          <MovieGrid movies={movies} onSelect={setSelectedMovie} />
        </>
      ) : null}
      <MovieModal movie={selectedMovie} onClose={() => setSelectedMovie(null)} />
      <Toaster />
    </div>
  );
}

export default App;
