import styles from "./ItemCard.module.css";

export default function ItemCard({ id, name, completed, addedBy, isOwner, onToggleComplete, onRemove }) {
  return (
    <div className={`${styles.card} ${completed ? styles.cardCompleted : ""}`}>
      <div>
        <p className={`${styles.name} ${completed ? styles.nameCompleted : ""}`}>
          {name}
        </p>
        <p className={styles.addedBy}>přidal: {addedBy}</p>
      </div>
      <div className={styles.actions}>
        <button className={styles.completeButton} onClick={() => onToggleComplete(id)}>
          {completed ? "↩️ Odznačit" : "✅ Hotovo"}
        </button>
        <button className={styles.removeButton} onClick={() => onRemove(id)}>
          🗑️ Odebrat
        </button>
      </div>
    </div>
  );
}