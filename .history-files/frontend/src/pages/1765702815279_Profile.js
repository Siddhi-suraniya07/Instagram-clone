import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import api from "../utils/axiosConfig";

function Profile() {
  const { id } = useParams();
  const [user, setUser] = useState(null);
  const [posts, setPosts] = useState([]);
  const [isFollowing, setIsFollowing] = useState(false);

  const fetchProfile = async () => {
    const res = await api.get(`/users/${id}`);
    setUser(res.data.user);
    setPosts(res.data.posts);
    setIsFollowing(res.data.isFollowing);
  };

  const handleFollow = async () => {
    await api.post(`/users/${id}/follow`);
    fetchProfile();
  };

  const handleUnfollow = async () => {
    await api.post(`/users/${id}/unfollow`);
    fetchProfile();
  };

  useEffect(() => {
    fetchProfile();
  }, [id]);

  if (!user) return <p>Loading...</p>;

  return (
    <div>
      <h2>{user.username}</h2>

      <p>Followers: {user.followersCount}</p>
      <p>Following: {user.followingCount}</p>

      {isFollowing ? (
        <button onClick={handleUnfollow}>Unfollow</button>
      ) : (
        <button onClick={handleFollow}>Follow</button>
      )}

      <h3>Posts</h3>
      {posts.map((post) => (
        <div key={post._id}>
          <img src={post.imageUrl} alt="" width="200" />
          <p>{post.caption}</p>
        </div>
      ))}
    </div>
  );
}

export default Profile;
