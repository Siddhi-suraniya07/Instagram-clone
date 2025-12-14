import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import api from "../utils/axiosConfig";

function PostDetail() {
  const { id } = useParams();
  const [post, setPost] = useState(null);
  const [comment, setComment] = useState("");

  const fetchPost = async () => {
    const res = await api.get(`/posts/${id}`);
    setPost(res.data);
  };

  const handleLike = async () => {
    await api.post(`/posts/${id}/like`);
    fetchPost();
  };

  const handleUnlike = async () => {
    await api.post(`/posts/${id}/unlike`);
    fetchPost();
  };

  const handleComment = async (e) => {
    e.preventDefault();
    await api.post(`/posts/${id}/comment`, { text: comment });
    setComment("");
    fetchPost();
  };

  useEffect(() => {
    fetchPost();
  }, [id]);

  if (!post) return <p>Loading...</p>;

  return (
    <div>
      <h3>{post.author.username}</h3>
      <img src={post.imageUrl} alt="" width="300" />
      <p>{post.caption}</p>

      <p>Likes: {post.likes.length}</p>
      <button onClick={handleLike}>Like</button>
      <button onClick={handleUnlike}>Unlike</button>

      <h4>Comments</h4>
      {post.comments.map((c, index) => (
        <p key={index}>
          <b>{c.user.username}:</b> {c.text}
        </p>
      ))}

      <form onSubmit={handleComment}>
        <input
          value={comment}
          onChange={(e) => setComment(e.target.value)}
          placeholder="Add comment"
        />
        <button type="submit">Comment</button>
      </form>
    </div>
  );
}

export default PostDetail;
