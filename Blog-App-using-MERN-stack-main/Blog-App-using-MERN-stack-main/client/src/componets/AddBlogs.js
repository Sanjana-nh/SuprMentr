import {
  Box,
  Button,
  InputLabel,
  TextField,
  Typography,
} from "@mui/material";

import axios from "axios";
import TextareaAutosize from "@mui/material/TextareaAutosize";
import config from "../config";
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const AddBlogs = () => {
  const navigate = useNavigate();

  const [inputs, setInputs] = useState({
    title: "",
    description: "",
  });

  const [image, setImage] = useState("");

  const handleChange = (e) => {
    setInputs((prevState) => ({
      ...prevState,
      [e.target.name]: e.target.value,
    }));
  };

  // IMAGE UPLOAD
const handleImage = (e) => {
  const file = e.target.files[0];

  if (!file) return;

  const reader = new FileReader();

  reader.readAsDataURL(file);

  reader.onload = (event) => {
    const img = new Image();

    img.src = event.target.result;

    img.onload = () => {
      const canvas = document.createElement("canvas");

      const MAX_WIDTH = 600;
      const scaleSize = MAX_WIDTH / img.width;

      canvas.width = MAX_WIDTH;
      canvas.height = img.height * scaleSize;

      const ctx = canvas.getContext("2d");

      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);

      const compressedBase64 = canvas.toDataURL("image/jpeg", 0.5);

      setImage(compressedBase64);
    };
  };
};

  const sendRequest = async () => {
    const res = await axios.post(`${config.BASE_URL}/api/blogs/add`, {
      title: inputs.title,
      desc: inputs.description,
      img: image,
      user: localStorage.getItem("userId"),
    });

    return res.data;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await sendRequest();
      navigate("/blogs");
    } catch (err) {
      console.log(err);
      alert("Failed to add blog");
    }
  };

  return (
    <div>
      <form onSubmit={handleSubmit}>
        <Box
          borderRadius={5}
          boxShadow="10px 10px 20px #ccc"
          padding={3}
          margin={"auto"}
          marginTop={3}
          display="flex"
          flexDirection={"column"}
          width={"80%"}
        >
          <Typography
            padding={3}
            variant="h3"
            textAlign={"center"}
          >
            Post Your Blog
          </Typography>

          <InputLabel sx={{ mb: 1, mt: 2 }}>
            Title
          </InputLabel>

          <TextField
            name="title"
            onChange={handleChange}
            value={inputs.title}
          />

          <InputLabel sx={{ mb: 1, mt: 2 }}>
            Description
          </InputLabel>

          <TextareaAutosize
            name="description"
            onChange={handleChange}
            value={inputs.description}
            minRows={6}
          />

          <InputLabel sx={{ mb: 1, mt: 2 }}>
            Upload Image
          </InputLabel>

          <input
            type="file"
            accept="image/*"
            onChange={handleImage}
          />

          {/* IMAGE PREVIEW */}
          {image && (
            <img
              src={image}
              alt="preview"
              style={{
                width: "300px",
                marginTop: "20px",
                borderRadius: "10px",
              }}
            />
          )}

          <Button
            sx={{ mt: 3 }}
            variant="contained"
            type="submit"
          >
            Submit
          </Button>
        </Box>
      </form>
    </div>
  );
};

export default AddBlogs;