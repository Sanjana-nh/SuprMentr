import React from "react";

const Blog = ({ title, desc, img, user, date }) => {
  return (
    <div
      style={{
        width: "70%",
        margin: "30px auto",
        padding: "20px",
        background: "white",
        borderRadius: "10px",
        boxShadow: "0px 0px 10px rgba(0,0,0,0.2)",
      }}
    >
      <img
  src={img}
  alt="blog"
  style={{
    width: "100%",
    height: "300px",
    objectFit: "cover",
    borderRadius: "10px",
  }}
/>

      <h1
        style={{
          color: "black",
          marginTop: "15px",
        }}
      >
        {title}
      </h1>

      <p
        style={{
          color: "black",
          fontSize: "18px",
          marginTop: "10px",
        }}
      >
        {desc}
      </p>

      <h3
        style={{
          color: "black",
          marginTop: "15px",
        }}
      >
        By: {user}
      </h3>

      <p style={{ color: "gray" }}>{date}</p>
    </div>
  );
};

export default Blog;