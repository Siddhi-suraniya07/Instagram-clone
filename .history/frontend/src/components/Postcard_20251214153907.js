import api from "../utils/axiosConfig";

function PostCard({ post, refresh }) {

  const likePost = async () => {
    await api.post(`/posts/${post._id}/like`);
    refresh();
  };

  return (
    <div className="card mb-3">
      <div className="card-header fw-bold">
        {post.author.username}
      </div>

      <img src={post.imageUrl} className="card-img-top" alt="" />

      <div className="card-body">
        <p>{post.caption}</p>
        <button className="btn btn-sm btn-outline-danger" onClick={likePost}>
          ❤️ {post.likes.length}
        </button>
      </div>
    </div>
  );
}

export default PostCard;
