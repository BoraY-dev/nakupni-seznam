import { useState } from "react";
import ItemsSection from "../components/ItemsSection";
import MembersSection from "../components/MembersSection";
import PageHeader from "../components/PageHeader";
import styles from "./ListDetailPage.module.css";
import Navbar from "../components/Navbar";

const INITIAL_LIST = {
  id: "1",
  name: "Týdenní nákup",
  owner: { id: "u1", name: "Jan Novák" },
  members: [
  { id: "u2", name: "Petra Svobodová", role: "member" },
  { id: "u3", name: "Tomáš Kovář", role: "member" },
],
items: [
  { id: "i1", name: "Mléko", completed: false, addedBy: "u1" },
  { id: "i2", name: "Chléb", completed: false, addedBy: "u2" },
  { id: "i3", name: "Máslo", completed: true, addedBy: "u1" },
],
};

const USERS = [
  { id: "u1", name: "Jan Novák" },
  { id: "u2", name: "Petra Svobodová" },
];

export default function ListDetailPage() {
  const [list, setList] = useState(INITIAL_LIST);
  const [currentUser, setCurrentUser] = useState(USERS[0]);
  const [showCompleted, setShowCompleted] = useState(true);

  const isOwner = currentUser.id === list.owner.id;

  const getUserName = (userId) => {
  if (userId === list.owner.id) return `${list.owner.name} (Vlastník)`;
  const member = list.members.find(m => m.id === userId);
  return member ? member.name : "Neznámý";
};

  const filteredItems = showCompleted
    ? list.items
    : list.items.filter(item => !item.completed);

  const handleToggleComplete = (itemId) => {
    setList(prev => ({
      ...prev,
      items: prev.items.map(item =>
        item.id === itemId ? { ...item, completed: !item.completed } : item
      )
    }));
  };

  const handleRemoveItem = (itemId) => {
    setList(prev => ({
      ...prev,
      items: prev.items.filter(item => item.id !== itemId)
    }));
  };

  const handleAddItem = (name) => {
    const newItem = {
      id: "i" + Date.now(),
      name: name,
      completed: false,
      addedBy: currentUser.id,
    };
    setList(prev => ({
      ...prev,
      items: [...prev.items, newItem],
    }));
  };

  const handleRemoveMember = (memberId) => {
  setList(prev => ({
    ...prev,
    members: prev.members.filter(member => member.id !== memberId)
  }));
};

const handleLeave = () => {
  setList(prev => ({
    ...prev,
    members: prev.members.filter(member => member.id !== currentUser.id)
  }));
};

const handleRename = (newName) => {
  setList(prev => ({ ...prev, name: newName }));
};

const handleDelete = () => {
  alert("Seznam byl smazán");
};

const handleInvite = () => {
  alert("Pozvánka bude implementována v dalším úkolu");
};

  return (
    <>
    <Navbar
  currentUser={currentUser}
  onSwitchUser={(id) => setCurrentUser(USERS.find(u => u.id === id))}
  users={USERS}
/>
  <div className={styles.page}>
    <PageHeader
      listName={list.name}
      isOwner={isOwner}
      onEdit={handleRename}
      onDelete={handleDelete}
    />
    
    <MembersSection
      members={list.members}
      isOwner={isOwner}
      currentUserId={currentUser.id}
      onRemoveMember={handleRemoveMember}
      onLeave={handleLeave}
      onInvite={handleInvite}
    />
    
    <ItemsSection
  items={filteredItems.map(item => ({
    ...item,
    addedBy: getUserName(item.addedBy)
  }))}
  isOwner={isOwner}
  onToggleComplete={handleToggleComplete}
  onRemoveItem={handleRemoveItem}
  showCompleted={showCompleted}
  onToggleFilter={() => setShowCompleted(prev => !prev)}
  onAdd={handleAddItem}
    />

  </div>
  </>
);
}