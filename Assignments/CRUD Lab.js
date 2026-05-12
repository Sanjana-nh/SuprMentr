// Import the Post model we designed in the last assignment
const Post = require('../models/Post');

// ==========================================
// 1. CREATE (POST)
// ==========================================
const createPost = async (req, res) => {
    try {
        // Mongoose makes creation as simple as passing the request body
        // (Assuming req.body contains title, content, author, etc.)
        const newPost = await Post.create(req.body);
        
        res.status(201).json({
            success: true,
            data: newPost
        });
    } catch (error) {
        res.status(400).json({ success: false, error: error.message });
    }
};

// ==========================================
// 2. READ ALL (GET)
// ==========================================
const getAllPosts = async (req, res) => {
    try {
        // .find() fetches all documents in the collection
        // .populate() pulls in the author's username and email from the User collection
        const posts = await Post.find().populate('author', 'username email');
        
        res.status(200).json({
            success: true,
            count: posts.length,
            data: posts
        });
    } catch (error) {
        res.status(500).json({ success: false, error: 'Server Error' });
    }
};

// ==========================================
// 3. READ ONE (GET)
// ==========================================
const getPostById = async (req, res) => {
    try {
        // .findById() searches using the unique MongoDB _id
        const post = await Post.findById(req.params.id).populate('author', 'username');

        if (!post) {
            return res.status(404).json({ success: false, error: 'Post not found' });
        }

        res.status(200).json({
            success: true,
            data: post
        });
    } catch (error) {
        // If the ID format is invalid, Mongoose throws a CastError
        if (error.name === 'CastError') {
            return res.status(400).json({ success: false, error: 'Invalid Post ID format' });
        }
        res.status(500).json({ success: false, error: 'Server Error' });
    }
};

// ==========================================
// 4. UPDATE (PUT)
// ==========================================
const updatePost = async (req, res) => {
    try {
        // findByIdAndUpdate takes 3 arguments: ID, the new data, and options
        // { new: true } tells Mongoose to return the UPDATED document, not the old one
        // { runValidators: true } ensures the new data respects our schema rules (like maxLength)
        const post = await Post.findByIdAndUpdate(req.params.id, req.body, {
            new: true,
            runValidators: true
        });

        if (!post) {
            return res.status(404).json({ success: false, error: 'Post not found' });
        }

        res.status(200).json({
            success: true,
            data: post
        });
    } catch (error) {
        res.status(400).json({ success: false, error: error.message });
    }
};

// ==========================================
// 5. DELETE (DELETE)
// ==========================================
const deletePost = async (req, res) => {
    try {
        const post = await Post.findByIdAndDelete(req.params.id);

        if (!post) {
            return res.status(404).json({ success: false, error: 'Post not found' });
        }

        res.status(200).json({
            success: true,
            data: {} // Standard practice is to return an empty object on successful deletion
        });
    } catch (error) {
        res.status(500).json({ success: false, error: 'Server Error' });
    }
};

module.exports = {
    createPost,
    getAllPosts,
    getPostById,
    updatePost,
    deletePost
};