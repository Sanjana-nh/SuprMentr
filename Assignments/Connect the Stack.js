// In your backend server.js
const express = require('express');
const cors = require('cors'); // 1. Import CORS
const app = express();

// 2. Enable CORS for all routes (Allows React on port 3000 to talk to Express)
app.use(cors({
    origin: 'http://localhost:3000', // Specifically allow your React app
    credentials: true
}));

app.use(express.json());

// ... rest of your routes ...

// In your React frontend (e.g., src/components/PostList.js)
import React, { useState, useEffect } from 'react';

function PostList() {
    const [posts, setPosts] = useState([]);
    const [error, setError] = useState(null);
    const [isLoading, setIsLoading] = useState(true);

    // useEffect runs when the component first loads
    useEffect(() => {
        const fetchPosts = async () => {
            try {
                // 1. Retrieve the JWT token saved in localStorage during login
                const token = localStorage.getItem('token'); 

                // 2. Make the HTTP GET request to your Express backend
                const response = await fetch('http://localhost:5000/posts', {
                    method: 'GET',
                    headers: {
                        'Content-Type': 'application/json',
                        // 3. Attach the token to the Authorization header
                        'Authorization': `Bearer ${token}` 
                    }
                });

                const data = await response.json();

                if (!response.ok) {
                    throw new Error(data.error || 'Failed to fetch posts');
                }

                // 4. Update React state with the data from the backend
                setPosts(data.data); 
                setIsLoading(false);

            } catch (err) {
                setError(err.message);
                setIsLoading(false);
            }
        };

        fetchPosts();
    }, []); // Empty array means this runs once on mount

    // 5. Render the UI based on state
    if (isLoading) return <p>Loading posts from server...</p>;
    if (error) return <p className="error">Error: {error}</p>;

    return (
        <div className="post-list">
            <h2>Community Posts</h2>
            <ul>
                {posts.map(post => (
                    <li key={post._id}>
                        <h3>{post.title}</h3>
                        <p>{post.content}</p>
                        <small>By: {post.author?.username}</small>
                    </li>
                ))}
            </ul>
        </div>
    );
}

export default PostList;

