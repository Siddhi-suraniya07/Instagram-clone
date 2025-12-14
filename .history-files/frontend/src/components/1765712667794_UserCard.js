import React, { useState } from "react";
import api from "../utils/axiosConfig";

function UserCard({ user, following = [], refresh }) {
  const [loading, setLoading] = useState(false);
  const [isFollowingState, setIsFollowingState] = useState(
    Array.isArray(following) && following.some((id) => id.toString() === user._id.toString())
  );

  React.useEffect(() => {
    setIsFollowingState(Array.isArray(following) && following.some((id) => id.toString() === user._id.toString()));
  }, [following, user._id]);

  const handleFollow = async () => {
    try {
      setLoading(true);
      const url = isFollowingState ? "unfollow" : "follow";
      const res = await api.post(`/users/${user._id}/${url}`);
      // toggle locally for immediate feedback
      setIsFollowingState(!isFollowingState);
      if (typeof refresh === 'function') await refresh();
      return res;
    } catch (err) {
      console.error(err);
      alert(err.response?.data?.message || 'Action failed');
    } finally {
      setLoading(false);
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

      <button className={`btn btn-sm ${isFollowingState ? 'btn-outline-secondary' : 'btn-primary'}`} onClick={handleFollow} disabled={loading}>
        {loading ? 'Please wait' : (isFollowingState ? 'Unfollow' : 'Follow')}
      </button>
    </div>
  );
}

export default UserCard;
