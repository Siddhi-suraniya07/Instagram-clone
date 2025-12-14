import api from "../utils/axiosConfig";

function UserCard({ user, following = [], refresh }) {
  const isFollowing = Array.isArray(following) && following.some((id) => id.toString() === user._id.toString());

  const handleFollow = async () => {
    try {
      const url = isFollowing ? "unfollow" : "follow";
      await api.post(`/users/${user._id}/${url}`);
      refresh();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="d-flex justify-content-between align-items-center mb-2">
      <div>
        <strong>{user.username}</strong>
        <div className="text-muted small">{user.followers?.length || 0} followers</div>
      </div>
      <button className={`btn btn-sm ${isFollowing ? 'btn-outline-secondary' : 'btn-primary'}`} onClick={handleFollow}>
        {isFollowing ? "Unfollow" : "Follow"}
      </button>
    </div>
  );
}

export default UserCard;
