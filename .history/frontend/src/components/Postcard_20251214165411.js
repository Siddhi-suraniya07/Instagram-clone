import api from "../utils/axiosConfig";
import { useNavigate } from "react-router-dom";

function PostCard({ post, refresh }) {
  const navigate = useNavigate();

  const isLiked = post.likes?.length && post.likes.includes && post.likes.includes(localStorage.getItem('userId'));

  const toggleLike = async () => {
    try {
      if (isLiked) await api.post(`/posts/${post._id}/unlike`);
      else await api.post(`/posts/${post._id}/like`);
      refresh();
    } catch (err) {
      console.error(err);
    }
  };

  const imageSrc = post.imageUrl.startsWith('http') ? post.imageUrl : `http://localhost:5000${post.imageUrl}`;

  return (
    <div className="card mb-3">
      <div className="card-header fw-bold">{post.author?.username}</div>

      <img
        src={imageSrc}
        className="card-img-top"
        alt="post"
        style={{ cursor: 'pointer' }}
        onClick={() => navigate(`/post/${post._id}`)}
      />

      <div className="card-body">
        <p className="card-text">{post.caption}</p>
        <button className="btn btn-sm btn-outline-danger me-2" onClick={toggleLike}>
          ❤️ {post.likes?.length || 0}
        </button>
        <button className="btn btn-sm btn-outline-secondary" onClick={() => navigate(`/post/${post._id}`)}>
          Comments ({post.comments?.length || 0})
        </button>
      </div>
    </div>
  );
}

export default PostCard;
