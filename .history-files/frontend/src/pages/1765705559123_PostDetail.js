import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import api from "../utils/axiosConfig";
import Navbar from "../components/Navbar";

const PostDetail = () => {
  const { id } = useParams();
  const [post, setPost] = useState(null);
  const [text, setText] = useState("");

  useEffect(() => {
    loadPost();
  }, []);

  const loadPost = async () => {
    const res = await api.get(`/posts/${id}`);
    setPost(res.data);
  };

  const addComment = async () => {
    await api.post(`/posts/${id}/comment`, { text });
    setText("");
    loadPost();
  };

  if (!post) return null;

  return (
    <>
      <Navbar />
      <div style={{ maxWidth: 500, margin: "20px auto" }}>
        <img src={post.imageUrl} style={{ width: "100%" }} />
        <p>{post.caption}</p>

        {post.comments.map((c, i) => (
          <p key={i}>
            <b>{c.user.username}</b>: {c.text}
          </p>
        ))}

        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Add comment"
        />
        <button onClick={addComment}>Comment</button>
      </div>
    </>
  );
};

export default PostDetail;
