import { useEffect, useState } from "react";
import api from "../utils/axiosConfig";
import Navbar from "../components/Navbar";
import PostCard from "../components/Postcard";
import UserCard from "../components/UserCard";

function Home() {
  const [posts, setPosts] = useState([]);
  const [users, setUsers] = useState([]);
  const [me, setMe] = useState(null);

  const loadData = async () => {
    const feed = await api.get("/posts/feed");
    const usersRes = await api.get("/users");
    const profile = await api.get(`/users/me`);
    
    setPosts(feed.data);
    setUsers(usersRes.data);
    setMe(profile.data);
  };

  useEffect(() => {
    loadData();
  }, []);

  return (
    <>
      <Navbar />
      <div className="container mt-4">
        <div className="row">

          {/* FEED */}
          <div className="col-md-8">
            {posts.length === 0 && <p>No posts yet</p>}
            import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../utils/axiosConfig";
import Navbar from "../components/Navbar";
import "./CreatePost.css";

const CreatePost = () => {
  const [caption, setCaption] = useState("");
  const [image, setImage] = useState(null);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!image) {
      alert("Please select an image!");
      return;
    }

    const formData = new FormData();
    formData.append("caption", caption);
    formData.append("image", image); // field name must match multer .single('image')

    try {
      await api.post("/posts", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      navigate("/home"); // redirect to home
    } catch (err) {
      alert(err.response?.data?.message || "Failed to create post");
    }
  };

  return (
    <>
      <Navbar />
      <div className="create-post-container">
        <h4 className="text-center mb-3">Create Post</h4>

        <form onSubmit={handleSubmit}>
          <input
            type="file"
            className="form-control mb-3"
            accept="image/*"
            onChange={(e) => setImage(e.target.files[0])}
            required
          />

          <textarea
            className="form-control mb-3"
            placeholder="Write a caption..."
            rows="3"
            value={caption}
            onChange={(e) => setCaption(e.target.value)}
          />

          <button className="btn btn-primary w-100">Share</button>
        </form>
      </div>
    </>
  );
};

export default CreatePost;

          </div>

          {/* USERS */}
          <div className="col-md-4">
            <h5>Suggestions</h5>
            {me && users.map(u => (
              <UserCard
                key={u._id}
                user={u}
                following={me.following}
                refresh={loadData}
              />
            ))}
          </div>

        </div>
      </div>
    </>
  );
}

export default Home;
