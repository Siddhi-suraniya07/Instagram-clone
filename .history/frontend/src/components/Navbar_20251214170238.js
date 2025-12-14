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
        {me && (
          <Link to={`/profile/${me._id}`} className="d-flex align-items-center me-3 text-decoration-none text-white">
            <img src={me.profileImage && me.profileImage.startsWith('http') ? me.profileImage : me.profileImage ? `http://localhost:5000${me.profileImage}` : 'https://via.placeholder.com/40'} alt="me" className="rounded-circle" style={{ width: 36, height: 36, objectFit: 'cover', border: '2px solid rgba(255,255,255,0.2)' }} />
          </Link>
        )}
        <button className="btn btn-outline-light" onClick={handleLogout}>Logout</button>
      </div>
    </nav>
  );
}

export default Navbar;
