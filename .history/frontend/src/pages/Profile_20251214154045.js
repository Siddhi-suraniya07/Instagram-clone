import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import api from "../utils/axiosConfig";
import Navbar from "../components/Navbar";
import PostCard from "../components/PostCard";

function Profile() {
  const { id } = useParams();
  const [data, setData] = useState(null);

  useEffect(() => {
    api.get(`/users/${id}`).then(res => setData(res.data));
  }, [id]);

  if (!data) return null;

  return (
    <>
      <Navbar />
      <div className="container mt-4">
        <h3>{data.user.username}</h3>
        <p>
          Followers: {data.user.followers.length} |
          Following: {data.user.following.length}
        </p>

        {data.posts.map(p => (
          <PostCard key={p._id} post={p} refresh={() => {}} />
        ))}
      </div>
    </>
  );
}

export default Profile;
