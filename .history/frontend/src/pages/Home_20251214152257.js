import { useEffect, useState } from "react";
import api from "../utils/axiosConfig";
import Navbar from "../components/Navbar";
import PostCard from "../components/PostCard";
import "./Home.css";

const Home = () => {
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    fetchPosts();
  }, []);

  const fetchPosts = async () => {
    const res = await api.get("/posts");
    setPosts(res.data.posts);
  };

  const handleLike = async (id) => {
    await api.post(`/posts/like/${id}`);
    fetchPosts();
  };

  return (
    <>
      <Navbar />
      <div className="home-container">
        {posts.length === 0 && (
          <p className="text-center text-muted">No posts yet</p>
        )}

        {posts.map((post) => (
          <PostCard key={post._id} post={post} onLike={handleLike} />
        ))}
      </div>
    </>
  );
};

export default Home;
