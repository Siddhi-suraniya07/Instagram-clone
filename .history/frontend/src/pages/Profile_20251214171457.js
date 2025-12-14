import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import api from "../utils/axiosConfig";
import Navbar from "../components/Navbar";
import PostCard from "../components/Postcard";

function Profile() {
  const { id } = useParams();
  const [data, setData] = useState(null);
  const navigate = useNavigate();

  const load = async () => {
    try {
      const res = await api.get(`/users/${id}`);
      const payload = res.data;
      // ensure image URL is absolute
      if (payload.user.profileImage && !payload.user.profileImage.startsWith('http')) {
        payload.user.profileImage = `http://localhost:5000${payload.user.profileImage}`;
      }
      setData(payload);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    load();
  }, [id]);

  if (!data) return null;

  const meId = localStorage.getItem('userId');
  const isMe = meId === data.user._id.toString();

  return (
    <>
      <Navbar />
      <div className="container mt-4">
        <div className="row">
          <div className="col-md-4 text-center">
            <img
              src={data.user.profileImage || `https://via.placeholder.com/150`}
              alt="profile"
              className="rounded-circle"
              style={{ width: 150, height: 150, objectFit: 'cover' }}
            />
          </div>

          <div className="col-md-8 d-flex flex-column justify-content-center">
            <div className="d-flex align-items-center mb-3">
              <h3 className="me-3">{data.user.username}</h3>
              {isMe ? (
                <button className="btn btn-outline-primary" onClick={() => navigate('/create')}>Create Post</button>
              ) : (
                <button className="btn btn-primary" onClick={async () => {
                  try {
                    const url = data.user.followers.some(f => f.toString() === meId) ? 'unfollow' : 'follow';
                    await api.post(`/users/${data.user._id}/${url}`);
                    load();
                  } catch (err) { console.error(err); }
                }}>{data.user.followers.some(f => f.toString() === meId) ? 'Unfollow' : 'Follow'}</button>
              )}
            </div>

            <div className="mb-3">
              <strong>{data.posts.length}</strong> posts &nbsp;&nbsp;
              <strong>{data.user.followers.length}</strong> followers &nbsp;&nbsp;
              <strong>{data.user.following.length}</strong> following
            </div>

            <div className="text-muted">Bio not set</div>
          </div>
        </div>

        <hr />

        <div className="row">
          {data.posts.length === 0 && <div className="text-center">No posts yet</div>}
          {data.posts.map((p) => (
            <div key={p._id} className="col-6 col-md-4 mb-3 position-relative">
              <img
                src={p.imageUrl && p.imageUrl.startsWith('http') ? p.imageUrl : `http://localhost:5000${p.imageUrl}`}
                alt="post"
                className="img-fluid"
                style={{ width: '100%', height: 220, objectFit: 'cover', cursor: 'pointer' }}
                onClick={() => navigate(`/post/${p._id}`)}
              />

              {isMe && (
                <button
                  className="btn btn-sm btn-danger position-absolute"
                  style={{ top: 8, right: 8, zIndex: 10 }}
                  onClick={async (e) => {
                      e.stopPropagation();
                      // eslint-disable-next-line no-restricted-globals
                      if (!confirm('Delete this post?')) return;
                    try {
                      await api.delete(`/posts/${p._id}`);
                      load();
                    } catch (err) {
                      alert(err.response?.data?.message || 'Delete failed');
                    }
                  }}
                >
                  Delete
                </button>
              )}
            </div>
          ))}
        </div>
      </div>
    </>
  );
}

export default Profile;
