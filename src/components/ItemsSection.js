import ItemCard from "./ItemCard";
import EmptyState from "./EmptyState";
import AddItemForm from "./AddItemForm";
import styles from "./ItemsSection.module.css";

export default function ItemsSection({ items, isOwner, onToggleComplete, onRemoveItem, showCompleted, onToggleFilter, onAdd }) {
  return (
    <div className={styles.section}>
      <h2 className={styles.title}>Položky</h2>
      <button className={styles.filterButton} onClick={onToggleFilter}>
        {showCompleted ? "Skrýt vyřešené" : "Zobrazit vyřešené"}
      </button>
      {items.length === 0 ? (
        <EmptyState message="Žádné položky v seznamu" />
      ) : (
        items.map(item => (
          <ItemCard
            key={item.id}
            id={item.id}
            name={item.name}
            completed={item.completed}
            addedBy={item.addedBy}
            isOwner={isOwner}
            onToggleComplete={onToggleComplete}
            onRemove={onRemoveItem}
          />
        ))
      )}
      <AddItemForm onAdd={onAdd} />
    </div>
  );
}