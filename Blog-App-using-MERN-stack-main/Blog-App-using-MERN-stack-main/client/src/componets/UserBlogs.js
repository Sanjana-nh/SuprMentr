import React, { useEffect, useState } from "react";
import axios from "axios";
import Blog from "./Blog";
import config from "../config";

const UserBlogs = () => {
  const [userBlogs, setUserBlogs] = useState([]);

  useEffect(() => {
    const fetchUserBlogs = async () => {
      try {
        const id = localStorage.getItem("userId");

        const res = await axios.get(
          `${config.BASE_URL}/api/blogs/user/${id}`
        );

        console.log("USER BLOG RESPONSE:", res.data);

        setUserBlogs(res.data.data.user.blogs);
      } catch (err) {
        console.log(err);
      }
    };

    fetchUserBlogs();
  }, []);

  return (
    <div>
      {userBlogs &&
        userBlogs.map((blog) => (
          <Blog
            key={blog._id}
            title={blog.title}
            desc={blog.desc}
            img={blog.img}
            user={"You"}
            date={new Date(blog.date).toLocaleDateString()}
          />
        ))}
    </div>
  );
};

export default UserBlogs;