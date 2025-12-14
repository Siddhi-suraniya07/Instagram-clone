import { Link } from "react-router-dom";
import { logout } from "../utils/auth";

const Navbar = () => {
  return (
    <nav className="navbar navbar-light bg-light border-bottom px-4">
      <Link className="navbar-brand fw-bold" to="/home">
        MiniGram
      </Link>

      <div>
        <Link className="btn btn-outline-primary me-2" to="/home">
          Home
        </Link>
        <Link className="btn btn-outline-success me-2" to="/create">
          Create
        </Link>
        <button className="btn btn-outline-danger" onClick={logout}>
          Logout
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
