import { useEffect, useState } from "react";
import api from "../utils/axiosConfig";
import Navbar from "../components/Navbar";
import PostCard from "../components/Postcard";
import UserCard from "../components/UserCard";

function Home() {
  const [posts, setPosts] = useState([]);
  const [users, setUsers] = useState([]);
  const [allPosts, setAllPosts] = useState([]);
  const [me, setMe] = useState(null);

  const loadData = async () => {
    const feed = await api.get("/posts/feed");
    const usersRes = await api.get("/users");
    const profile = await api.get(`/users/me`);
    const all = await api.get('/posts');

    setPosts(feed.data);
    setUsers(usersRes.data);
    setMe(profile.data);
    setAllPosts(all.data);
  };

  useEffect(() => {
    loadData();
  }, []);

  const sampleImages = [
    'https://images.unsplash.com/photo-1518791841217-8f162f1e1131?w=800&q=80',
    'https://images.unsplash.com/photo-1503023345310-bd7c1de61c7d?w=800&q=80',
    'https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?w=800&q=80',
    'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=800&q=80',
    'https://images.unsplash.com/photo-1504198453319-5ce911bafcde?w=800&q=80',
    'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=800&q=80',
  ];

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

            <div className="row">
              {posts.map((p) => (
                <div key={p._id} className="col-6 col-md-6 col-lg-4">
                  <PostCard post={p} refresh={loadData} />
                </div>
              ))}
            </div>

          </div>

          {/* EXPLORE / SUGGESTIONS */}
          <div className="col-md-4">
            <h5>Explore</h5>
            <div className="mb-3">
              <div className="row g-2">
                {(allPosts.length ? allPosts.slice(0, 12).map(p => (
                  <div key={p._id} className="col-4">
                    <img src={p.imageUrl && p.imageUrl.startsWith('http') ? p.imageUrl : `http://localhost:5000${p.imageUrl}`} alt="explore" className="img-fluid" style={{ height: 80, objectFit: 'cover', width: '100%' }} onClick={() => window.location.href = `/post/${p._id}`} />
                  </div>
                )) : sampleImages.map((url, i) => (
                  <div key={i} className="col-4">
                    <img src={url} alt={`sample-${i}`} className="img-fluid" style={{ height: 80, objectFit: 'cover', width: '100%' }} />
                  </div>
                )))}
              </div>
            </div>

            <h6>People</h6>
            {me && (
              <>
                {/* show newest 3 users on top */}
                {users.slice(0, 3).map(u => (
                  <UserCard key={u._id} user={u} following={me.following} refresh={loadData} />
                ))}

                {/* then show the rest */}
                {users.slice(3).map(u => (
                  <UserCard key={u._id} user={u} following={me.following} refresh={loadData} />
                ))}
              </>
            )}
          </div>

        </div>
      </div>
    </>
  );
}

export default Home;
