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
    <div className="card mb-3" style={{ width: '100%' }}>
      <div className="card-header small py-1 px-2 text-truncate" style={{ fontWeight: 600 }}>{post.author?.username}</div>

      <div style={{ overflow: 'hidden', height: 220, cursor: 'pointer' }} onClick={() => navigate(`/post/${post._id}`)}>
        <img
          src={imageSrc}
          className="w-100"
          alt="post"
          style={{ objectFit: 'cover', height: '100%' }}
        />
      </div>

      <div className="card-body py-2">
        <p className="card-text small mb-2 text-truncate">{post.caption}</p>
        <button className="btn btn-sm btn-danger me-2" onClick={toggleLike}>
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
