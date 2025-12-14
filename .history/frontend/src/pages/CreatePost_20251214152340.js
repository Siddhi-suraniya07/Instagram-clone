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

    const formData = new FormData();
    formData.append("caption", caption);
    formData.append("image", image);

    await api.post("/posts", formData);
    navigate("/home");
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

          <button className="btn btn-primary w-100">
            Share
          </button>
        </form>
      </div>
    </>
  );
};

export default CreatePost;
