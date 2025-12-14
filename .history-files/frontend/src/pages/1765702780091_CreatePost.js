import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../utils/axiosConfig";

function CreatePost() {
  const [imageUrl, setImageUrl] = useState("");
  const [caption, setCaption] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await api.post("/posts", { imageUrl, caption });
      navigate("/home");
    } catch (err) {
      alert("Failed to create post");
    }
  };

  return (
    <div>
      <h2>Create Post</h2>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Image URL"
          value={imageUrl}
          onChange={(e) => setImageUrl(e.target.value)}
          required
        />

        <textarea
          placeholder="Caption"
          value={caption}
          onChange={(e) => setCaption(e.target.value)}
          required
        />

        <button type="submit">Post</button>
      </form>
    </div>
  );
}

export default CreatePost;
