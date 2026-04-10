import styles from './ErrorMessage.module.css'

export type ErrorMessageProps = {
  message: string
}

export default function ErrorMessage({ message }: ErrorMessageProps) {
  if (!message.trim()) return null

  return (
    <p className={styles.text} role="alert">
      {message}
    </p>
  )
}
