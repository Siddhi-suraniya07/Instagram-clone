import { Link, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import api from "../utils/axiosConfig";

function Navbar() {
  const [me, setMe] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    let mounted = true;
    api.get('/users/me').then(res => { if (mounted) setMe(res.data); }).catch(()=>{});
    return () => mounted = false;
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('userId');
    navigate('/login');
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark px-3">
      <Link className="navbar-brand" to="/home">MiniGram</Link>

      <div className="ms-auto d-flex align-items-center">
        <Link className="btn btn-outline-light me-2" to="/create">Create</Link>
        {me && <Link className="btn btn-outline-light me-2" to={`/profile/${me._id}`}>{me.username}</Link>}
        <button className="btn btn-outline-light" onClick={handleLogout}>Logout</button>
      </div>
    </nav>
  );
}

export default Navbar;
