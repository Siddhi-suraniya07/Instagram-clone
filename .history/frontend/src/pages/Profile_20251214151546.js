import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import api from "../utils/axiosConfig";
import Navbar from "../components/Navbar";

const Profile = () => {
  const { id } = useParams();
  const [user, setUser] = useState(null);

  useEffect(() => {
    loadProfile();
  }, []);

  const loadProfile = async () => {
    const res = await api.get(`/users/${id}`);
    setUser(res.data);
  };

  const followUser = async () => {
    await api.post(`/users/${id}/follow`);
    loadProfile();
  };

  if (!user) return null;

  return (
    <>
      <Navbar />
      <div style={{ textAlign: "center" }}>
        <h2>{user.username}</h2>
        <p>
          Followers: {user.followers.length} | Following:{" "}
          {user.following.length}
        </p>
        <button onClick={followUser}>Follow</button>
      </div>
    </>
  );
};

export default Profile;
