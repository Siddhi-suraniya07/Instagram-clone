import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar navbar-dark bg-dark px-3">
      <Link className="navbar-brand" to="/home">MiniGram</Link>

      <div>
        <Link className="btn btn-outline-light me-2" to="/create">Create</Link>
        <Link className="btn btn-outline-light" to="/login">Logout</Link>
      </div>
    </nav>
  );
}

export default Navbar;
