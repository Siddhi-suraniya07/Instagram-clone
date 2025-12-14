import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../utils/axiosConfig";
import Navbar from "../components/Navbar";
import "./CreatePost.css";

const CreatePost = () => {
  const [caption, setCaption] = useState("");
  const [imageUrl, setImageUrl] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!imageUrl) {
      alert("Please enter an image URL");
      return;
    }

    try {
      await api.post("/posts", { caption, imageUrl });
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
            type="url"
            className="form-control mb-3"
            placeholder="Image URL (https://...)"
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
