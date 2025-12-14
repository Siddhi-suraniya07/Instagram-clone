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
        const res = await api.get("/posts/feed");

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
            {posts.length === 0 && <p>No posts yet</p>}
            {posts.map(p => (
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
