import InviteMemberButton from "./InviteMemberButton";
import styles from "./MembersSection.module.css";

export default function MembersSection({ members, isOwner, currentUserId, onRemoveMember, onLeave, onInvite }) {
  return (
    <div className={styles.section}>
      <h2 className={styles.title}>Členové</h2>
      {members.map(member => (
        <div key={member.id} className={styles.memberRow}>
          <span className={styles.memberName}>{member.name}</span>
          {isOwner && (
            <button className={styles.removeButton} onClick={() => onRemoveMember(member.id)}>Odebrat</button>
          )}
          {!isOwner && member.id === currentUserId && (
            <button className={styles.leaveButton} onClick={onLeave}>Opustit seznam</button>
          )}
        </div>
      ))}
      <InviteMemberButton isOwner={isOwner} onInvite={onInvite} />
    </div>
  );
}