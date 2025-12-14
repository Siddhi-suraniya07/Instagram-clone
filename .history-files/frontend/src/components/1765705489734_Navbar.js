import { Link } from "react-router-dom";
import { logout } from "../utils/auth";

const Navbar = () => {
  return (
    <div style={styles.nav}>
      <h3>MiniGram</h3>
      <div>
        <Link to="/home">Home</Link>{" "}
        <Link to="/create">Create</Link>{" "}
        <button onClick={logout}>Logout</button>
      </div>
    </div>
  );
};

const styles = {
  nav: {
    display: "flex",
    justifyContent: "space-between",
    padding: "10px 20px",
    borderBottom: "1px solid #ddd",
  },
};

export default Navbar;
