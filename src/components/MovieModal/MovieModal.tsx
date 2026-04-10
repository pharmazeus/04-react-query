import { useEffect } from 'react'
import { createPortal } from 'react-dom'
import styles from './MovieModal.module.css'
import type { Movie } from '../../types/movie'

export type MovieModalProps = {
  movie: Movie | null
  onClose: () => void
}

const backdropBase = 'https://image.tmdb.org/t/p/original'

export default function MovieModal({ movie, onClose }: MovieModalProps) {
  const isOpen = movie !== null

  useEffect(() => {
    if (!isOpen) return

    function onKey(e: KeyboardEvent) {
      if (e.key === 'Escape') onClose()
    }

    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    document.addEventListener('keydown', onKey)

    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = prevOverflow
    }
  }, [isOpen, onClose])

  if (!isOpen) return null

  const modalRoot = document.getElementById('modal-root')

  if (!modalRoot) {
    return null
  }

  const backdropSrc = movie.backdrop_path
    ? `${backdropBase}${movie.backdrop_path}`
    : null

  return createPortal(
    <div
      className={styles.backdrop}
      role="dialog"
      aria-modal="true"
      onClick={onClose}
    >
      <div
        className={styles.modal}
        aria-label={movie.title}
        onClick={(e) => e.stopPropagation()}
        onKeyDown={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          className={styles.closeButton}
          onClick={onClose}
          aria-label="Close modal"
        >
          ×
        </button>
        {backdropSrc ? (
          <img
            src={backdropSrc}
            alt={movie.title}
            className={styles.image}
            loading="lazy"
          />
        ) : null}
        <div className={styles.content}>
          <h2>{movie.title}</h2>
          <p>{movie.overview}</p>
          <p>
            <strong>Release Date:</strong> {movie.release_date}
          </p>
          <p>
            <strong>Rating:</strong> {movie.vote_average}/10
          </p>
        </div>
      </div>
    </div>,
    modalRoot,
  )
}
