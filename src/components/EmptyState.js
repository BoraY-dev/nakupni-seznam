import styles from "./EmptyState.module.css";

export default function EmptyState({ message }) {
  return (
    <div className={styles.emptyState}>
      <p>🛒 {message || "Žádné položky"}</p>
    </div>
  );
}