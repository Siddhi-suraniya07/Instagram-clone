import { Link } from "react-router-dom";

const PostCard = ({ post, onLike }) => {
  return (
    <div style={styles.card}>
      <h4>{post.author.username}</h4>
      <img src={post.imageUrl} alt="" style={styles.img} />
      <p>{post.caption}</p>

      <button onClick={() => onLike(post._id)}>
        ❤️ {post.likes.length}
      </button>

      <Link to={`/post/${post._id}`}>View</Link>
    </div>
  );
};

const styles = {
  card: {
    border: "1px solid #ddd",
    padding: 10,
    marginBottom: 20,
  },
  img: {
    width: "100%",
    maxHeight: 300,
    objectFit: "cover",
  },
};

export default PostCard;
