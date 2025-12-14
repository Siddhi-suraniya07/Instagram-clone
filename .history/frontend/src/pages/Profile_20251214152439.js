import { useEffect, useState } from "react";
import api from "../utils/axiosConfig";
import Navbar from "../components/Navbar";
import "./Profile.css";

const Profile = () => {
  const [user, setUser] = useState(null);

  useEffect(() => {
    fetchProfile();
  }, []);

  const fetchProfile = async () => {
    const res = await api.get("/users/profile");
    setUser(res.data.user);
  };

  if (!user) return null;

  return (
    <>
      <Navbar />

      <div className="profile-container">
        <div className="profile-header">
          <img
            src="https://cdn-icons-png.flaticon.com/512/149/149071.png"
            alt="profile"
            className="profile-img"
          />

          <div>
            <h4>{user.username}</h4>
            <p className="text-muted">{user.email}</p>

            <div className="profile-stats">
              <span><b>{user.posts.length}</b> posts</span>
              <span><b>{user.followers.length}</b> followers</span>
              <span><b>{user.following.length}</b> following</span>
            </div>
          </div>
        </div>

        <hr />

        <div className="profile-posts">
          {user.posts.map((post) => (
            <img
              key={post._id}
              src={post.imageUrl}
              alt=""
              className="profile-post-img"
            />
          ))}
        </div>
      </div>
    </>
  );
};

export default Profile;
