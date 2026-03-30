import { useState } from "react";
import styles from "./AddItemForm.module.css";

export default function AddItemForm({ onAdd }) {
  const [name, setName] = useState("");

  const handleSubmit = () => {
    if (!name.trim()) return;
    onAdd(name.trim());
    setName("");
  };

  return (
    <div className={styles.form}>
      <input
        className={styles.input}
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Název položky..."
        onKeyDown={(e) => e.key === "Enter" && handleSubmit()}
      />
      <button className={styles.addButton} onClick={handleSubmit}>
        + Přidat
      </button>
    </div>
  );
}