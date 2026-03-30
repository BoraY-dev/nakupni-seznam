import styles from "./Navbar.module.css";
import logo from "../logo.png";

export default function Navbar({ currentUser, onSwitchUser, users }) {
  return (
    <nav className={styles.navbar}>
      <div className={styles.left}>
        <img src={logo} alt="ShopMate" className={styles.logo} />
        <span className={styles.appName}>Nákupní seznam</span>
      </div>
      <div className={styles.right}>
        <select
          className={styles.userSwitch}
          value={currentUser.id}
          onChange={(e) => onSwitchUser(e.target.value)}
        >
          {users.map(user => (
            <option key={user.id} value={user.id}>👤 {user.name}</option>
          ))}
        </select>
      </div>
    </nav>
  );
}