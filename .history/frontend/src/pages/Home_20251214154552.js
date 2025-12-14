import { useEffect, useState } from "react";
import api from "../utils/axiosConfig";
import { Link } from "react-router-dom";

function Home() {
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    const fetchFeed = async () => {
      try {
        const res = await api.get("/posts/feed");
        setPosts(res.data);
      } catch (err) {
        console.error("Feed error", err);
      }
    };

    fetchFeed();
  }, []);

  return (
    <div className="container mt-4">
      <h3 className="mb-4">Feed</h3>

      {posts.length === 0 && <p>No posts yet</p>}

      {posts.map((post) => (
        <div key={post._id} className="card mb-3">
          <div className="card-header">
            <Link to={`/profile/${post.author._id}`}>
              <strong>{post.author.username}</strong>
            </Link>
          </div>

          <img
            src={post.imageUrl}
            className="card-img-top"
            alt="post"
            style={{ maxHeight: "400px", objectFit: "cover" }}
          />

          <div className="card-body">
            <p>{post.caption}</p>

            <Link to={`/post/${post._id}`} className="btn btn-sm btn-outline-primary">
              View Post
            </Link>
          </div>
        </div>
      ))}
    </div>
  );
}

export default Home;
