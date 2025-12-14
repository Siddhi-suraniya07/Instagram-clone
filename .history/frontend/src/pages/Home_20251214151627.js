import { useEffect, useState } from "react";
import api from "../utils/axiosConfig";
import Navbar from "../components/Navbar";
import PostCard from "../components/Postcard";

const Home = () => {
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    loadFeed();
  }, []);

  const loadFeed = async () => {
    const res = await api.get("/posts/feed");
    setPosts(res.data);
  };

  const likePost = async (postId) => {
    await api.post(`/posts/${postId}/like`);
    loadFeed();
  };

  return (
    <>
      <Navbar />
      <div style={{ maxWidth: 500, margin: "20px auto" }}>
        {posts.map((post) => (
          <PostCard key={post._id} post={post} onLike={likePost} />
        ))}
      </div>
    </>
  );
};

export default Home;
