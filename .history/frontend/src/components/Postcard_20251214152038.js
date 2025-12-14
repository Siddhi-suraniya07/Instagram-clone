import { Link } from "react-router-dom";

const PostCard = ({ post, onLike }) => {
  return (
    <div className="card mb-4">
      <div className="card-header fw-bold">
        {post.author.username}
      </div>

      <img src={post.imageUrl} className="card-img-top" alt="" />

      <div className="card-body">
        <p className="card-text">{post.caption}</p>

        <button
          className="btn btn-outline-danger btn-sm me-2"
          onClick={() => onLike(post._id)}
        >
          ❤️ {post.likes.length}
        </button>

        <Link className="btn btn-outline-secondary btn-sm" to={`/post/${post._id}`}>
          View
        </Link>
      </div>
    </div>
  );
};

export default PostCard;
