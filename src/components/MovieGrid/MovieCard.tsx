import styles from './MovieGrid.module.css'

const posterBase = 'https://image.tmdb.org/t/p/w500'

export type MovieCardProps = {
  title: string
  posterPath: string | null
  onClick?: () => void
}

export default function MovieCard({ title, posterPath, onClick }: MovieCardProps) {
  const src = posterPath ? `${posterBase}${posterPath}` : null

  return (
    <li
      className={styles.card}
      onClick={onClick}
      onKeyDown={(e) => {
        if (onClick && (e.key === 'Enter' || e.key === ' ')) {
          e.preventDefault()
          onClick()
        }
      }}
      role={onClick ? 'button' : undefined}
      tabIndex={onClick ? 0 : undefined}
    >
      {src ? (
        <img className={styles.image} src={src} alt={title} loading="lazy" />
      ) : (
        <div className={styles.image} aria-hidden />
      )}
      <h2 className={styles.title}>{title}</h2>
    </li>
  )
}
