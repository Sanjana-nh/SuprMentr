import React, { useEffect, useState } from "react";
import axios from "axios";
import Blog from "./Blog";
import config from "../config";

const Blogs = () => {
  const [blogs, setBlogs] = useState([]);

  useEffect(() => {
    const fetchBlogs = async () => {
      try {
        const res = await axios.get(`${config.BASE_URL}/api/blogs`);

        console.log("BLOG RESPONSE:", res.data);

        setBlogs(res.data.data.blogs);
      } catch (err) {
        console.log(err);
      }
    };

    fetchBlogs();
  }, []);

  return (
    <div>
      {blogs &&
        blogs.map((blog) => (
          <Blog
            key={blog._id}
            title={blog.title}
            desc={blog.desc}
            img={blog.img}
            user={blog.user?.name}
            date={new Date(blog.date).toLocaleDateString()}
          />
        ))}
    </div>
  );
};

export default Blogs;