import { useState } from "react";
import api from "../utils/axiosConfig";
import Navbar from "../components/Navbar";
import { useNavigate } from "react-router-dom";

const CreatePost = () => {
  const [imageUrl, setImageUrl] = useState("");
  const [caption, setCaption] = useState("");
  const navigate = useNavigate();

  const submitPost = async (e) => {
    e.preventDefault();
    await api.post("/posts", { imageUrl, caption });
    navigate("/home");
  };

  return (
    <>
      <Navbar />
      <form onSubmit={submitPost} style={{ maxWidth: 400, margin: "20px auto" }}>
        <input
          placeholder="Image URL"
          value={imageUrl}
          onChange={(e) => setImageUrl(e.target.value)}
        />
        <input
          placeholder="Caption"
          value={caption}
          onChange={(e) => setCaption(e.target.value)}
        />
        <button type="submit">Post</button>
      </form>
    </>
  );
};

export default CreatePost;
