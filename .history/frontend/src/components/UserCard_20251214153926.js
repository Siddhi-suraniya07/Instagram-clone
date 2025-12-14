import api from "../utils/axiosConfig";

function UserCard({ user, following, refresh }) {

  const isFollowing = following.includes(user._id);

  const handleFollow = async () => {
    const url = isFollowing ? "unfollow" : "follow";
    await api.post(`/users/${user._id}/${url}`);
    refresh();
  };

  return (
    <div className="d-flex justify-content-between align-items-center mb-2">
      <span>{user.username}</span>
      <button className="btn btn-sm btn-primary" onClick={handleFollow}>
        {isFollowing ? "Unfollow" : "Follow"}
      </button>
    </div>
  );
}

export default UserCard;
