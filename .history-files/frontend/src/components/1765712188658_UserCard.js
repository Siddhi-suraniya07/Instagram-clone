import api from "../utils/axiosConfig";

function UserCard({ user, following = [], refresh }) {
  const isFollowing = Array.isArray(following) && following.some((id) => id.toString() === user._id.toString());

  const handleFollow = async () => {
    try {
      const url = isFollowing ? "unfollow" : "follow";
      await api.post(`/users/${user._id}/${url}`);
      if (typeof refresh === 'function') refresh();
    } catch (err) {
      console.error(err);
      alert(err.response?.data?.message || 'Action failed');
    }
  };

  return (
    <div className="d-flex justify-content-between align-items-center mb-2">
      <div className="d-flex align-items-center">
        <img src={user.profileImage && user.profileImage.startsWith('http') ? user.profileImage : user.profileImage ? `http://localhost:5000${user.profileImage}` : 'https://via.placeholder.com/40'} alt="u" className="rounded-circle me-2" style={{ width: 40, height: 40, objectFit: 'cover' }} />
        <div>
          <strong className="d-block">{user.username}</strong>
          <div className="text-muted small">{user.followers?.length || 0} followers</div>
        </div>
      </div>

      <button className={`btn btn-sm ${isFollowing ? 'btn-outline-secondary' : 'btn-primary'}`} onClick={handleFollow}>
        {isFollowing ? "Unfollow" : "Follow"}
      </button>
    </div>
  );
}

export default UserCard;
