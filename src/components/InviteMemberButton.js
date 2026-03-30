import styles from "./InviteMemberButton.module.css";

export default function InviteMemberButton({ isOwner, onInvite }) {
  if (!isOwner) return null;

  return (
    <button className={styles.inviteButton} onClick={onInvite}>
      + Pozvat člena
    </button>
  );
}