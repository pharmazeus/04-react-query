import styles from './MovieGrid.module.css'
import type { Movie } from '../../types/movie'
import MovieCard from './MovieCard'

export type MovieGridProps = {
  movies: Movie[]
  onSelect: (movie: Movie) => void
}

export default function MovieGrid({ movies, onSelect }: MovieGridProps) {
  return (
    <ul className={styles.grid}>
      {movies.map((movie) => (
        <MovieCard
          key={movie.id}
          title={movie.title}
          posterPath={movie.poster_path}
          onClick={() => onSelect(movie)}
        />
      ))}
    </ul>
  )
}
