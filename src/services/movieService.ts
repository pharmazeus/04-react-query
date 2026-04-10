import axios from "axios";
import type { Movie } from "../types/movie";

const TMDB_BASE = "https://api.themoviedb.org/3";

interface TmdbSearchResponse {
  results: Movie[];
  page: number;
  total_results: number;
  total_pages: number;
}

export async function fetchMovies(query: string): Promise<Movie[]> {
  const token = import.meta.env.VITE_TMDB_TOKEN;

  if (!token) {
    throw new Error("VITE_TMDB_TOKEN is not set");
  }

  const { data } = await axios.get<TmdbSearchResponse>(
    `${TMDB_BASE}/search/movie`,
    {
      params: {
        query,
      },
      headers: {
        Authorization: `Bearer ${token}`,
      },
    },
  );
  return data.results;
}
