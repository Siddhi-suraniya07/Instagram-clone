import { useEffect, useState } from "react";
import api from "../utils/axiosConfig";
import Navbar from "../components/Navbar";
import PostCard from "../components/Postcard";
import UserCard from "../components/UserCard";

function Home() {
  const [posts, setPosts] = useState([]);
  const [users, setUsers] = useState([]);
  const [me, setMe] = useState(null);

  const loadData = async () => {
    const feed = await api.get("/posts/feed");
    const usersRes = await api.get("/users");
    const profile = await api.get(`/users/me`);
    
    setPosts(feed.data);
    setUsers(usersRes.data);
    setMe(profile.data);
  };

  useEffect(() => {
    loadData();
  }, []);

  return (
    <>
      <Navbar />
      <div className="container mt-4">
        <div className="row">

          {/* FEED */}
          <div className="col-md-8">
            {/* Your posts (small grid) */}
            <div className="mb-4">
              <h5>Your Posts</h5>
              <div className="d-flex flex-wrap">
                {posts.filter(p => p.author && p.author._id === me?._id).length === 0 && (
                  <div className="text-muted">You have no posts yet</div>
                )}
                {posts.filter(p => p.author && p.author._id === me?._id).map(p => (
                  <div key={p._id} className="me-2 mb-2" style={{ width: 120, height: 120 }}>
                    <img src={p.imageUrl && p.imageUrl.startsWith('http') ? p.imageUrl : `http://localhost:5000${p.imageUrl}`} alt="post" style={{ width: '100%', height: '100%', objectFit: 'cover', cursor: 'pointer' }} onClick={() => window.location.href = `/post/${p._id}`} />
                  </div>
                ))}
              </div>
            </div>

            {posts.length === 0 && <p>No posts yet</p>}
            {posts.map((p) => (
  <PostCard key={p._id} post={p} refresh={loadData} />
))}

          </div>

          {/* USERS */}
          <div className="col-md-4">
            <h5>Suggestions</h5>
            {me && users.map(u => (
              <UserCard
                key={u._id}
                user={u}
                following={me.following}
                refresh={loadData}
              />
            ))}
          </div>

        </div>
      </div>
    </>
  );
}

export default Home;
