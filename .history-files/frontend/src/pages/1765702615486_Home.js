import { useState, useEffect } from "react";
import api from "../utils/axiosConfig";

function Home() {
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    const fetchFeed = async () => {
      try {
        const res = await api.get("/posts/feed");
        setPosts(res.data);
      } catch (err) {
        console.error(err);
        alert("Failed to load feed");
      }
    };
    fetchFeed();
  }, []);

  return (
    <div>
      <h2>Home Feed</h2>
      {posts.map((post) => (
        <div key={post._id} style={{ border: "1px solid #ccc", margin: "10px", padding: "10px" }}>
          <h4>{post.author.username}</h4>
          <img src={post.imageUrl} alt="post" style={{ width: "300px" }} />
          <p>{post.caption}</p>
        </div>
      ))}
    </div>
  );
}

export default Home;
