import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../utils/axiosConfig";
import Navbar from "../components/Navbar";
import "./CreatePost.css";

const CreatePost = () => {
  const [caption, setCaption] = useState("");
  const [imageUrl, setImageUrl] = useState(""); // <-- change
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await api.post("/posts", { imageUrl, caption }); // send JSON
      navigate("/home");
    } catch (err) {
      alert(err.response?.data?.message || "Post creation failed");
    }
  };

  return (
    <>
      <Navbar />
      <div className="create-post-container">
        <h4 className="text-center mb-3">Create Post</h4>

        <form onSubmit={handleSubmit}>
          <input
            type="text"
            className="form-control mb-3"
            placeholder="Enter image URL"
            value={imageUrl}
            onChange={(e) => setImageUrl(e.target.value)}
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
