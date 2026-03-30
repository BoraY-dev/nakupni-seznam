import { useState } from "react";
import styles from "./PageHeader.module.css";

export default function PageHeader({ listName, isOwner, onEdit, onDelete }) {
  const [isEditing, setIsEditing] = useState(false);
  const [newName, setNewName] = useState(listName);

  const handleSave = () => {
    if (!newName.trim()) return;
    onEdit(newName.trim());
    setIsEditing(false);
  };

  if (isOwner && isEditing) {
    return (
      <div className={styles.header}>
        <input
          className={styles.input}
          value={newName}
          onChange={(e) => setNewName(e.target.value)}
        />
        <div className={styles.actions}>
          <button className={styles.saveButton} onClick={handleSave}>Uložit</button>
          <button className={styles.cancelButton} onClick={() => setIsEditing(false)}>Zrušit</button>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.header}>
      <h1 className={styles.title}>{listName}</h1>
      {isOwner && (
        <div className={styles.actions}>
          <button className={styles.editButton} onClick={() => setIsEditing(true)}>✏️ Upravit</button>
          <button className={styles.deleteButton} onClick={onDelete}>🗑️ Smazat</button>
        </div>
      )}
    </div>
  );
}