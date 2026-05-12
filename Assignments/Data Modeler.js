const mongoose = require('mongoose');

// Import the schemas we built in the previous assignment
const User = require('./models/User');
const Post = require('./models/Post');
const Comment = require('./models/Comment');

// Connect to MongoDB (replace with your connection string if using Atlas)
mongoose.connect('mongodb://localhost:27017/blogDatabase', {
    useNewUrlParser: true,
    useUnifiedTopology: true
});

async function runDatabaseOperations() {
    try {
        console.log("Connected to database. Starting operations...\n");

        // ==========================================
        // 1. CREATE: Adding a new User
        // ==========================================
        const newUser = await User.create({
            username: 'SanjanaTech',
            email: 'sanjana@example.com',
            passwordHash: 'hashed_password_123', // In a real app, use bcrypt!
            bio: 'Software Engineering student learning the MERN stack.'
        });
        console.log("✅ User Created:", newUser.username);

        // ==========================================
        // 2. CREATE: Adding a Post (Referencing the User)
        // ==========================================
        const newPost = await Post.create({
            title: 'My First Journey into MongoDB',
            content: 'NoSQL databases are fascinating! I love how flexible the documents are compared to strict SQL tables.',
            author: newUser._id, // Notice we use the ID of the user we just created
            tags: ['mongodb', 'database', 'learning'],
            isPublished: true
        });
        console.log("✅ Post Created:", newPost.title);

        // ==========================================
        // 3. CREATE: Adding a Comment (Referencing Post and User)
        // ==========================================
        const newComment = await Comment.create({
            content: 'Great post! I just started learning Mongoose too.',
            post: newPost._id,    // Connects to the Post
            author: newUser._id   // Connects to the User (could be a different user!)
        });
        console.log("✅ Comment Created!");

        // ==========================================
        // 4. READ & POPULATE: The Power of NoSQL Relationships
        // ==========================================
        console.log("\n--- Fetching Data with Populate ---");

        // Let's fetch the post we just made. 
        // If we don't use populate, 'author' will just be a random string of numbers (the ID).
        // By using .populate('author'), Mongoose automatically fetches the User document.
        const fetchedPost = await Post.findById(newPost._id)
            .populate('author', 'username email'); // Only fetch the username and email, ignore passwordHash!

        console.log("📜 Post Details:");
        console.log(`Title: ${fetchedPost.title}`);
        console.log(`Author: ${fetchedPost.author.username} (${fetchedPost.author.email})`);
        
        // Fetch all comments for this specific post and populate their authors
        const postComments = await Comment.find({ post: fetchedPost._id })
            .populate('author', 'username');
        
        console.log(`\n💬 Comments (${postComments.length}):`);
        postComments.forEach(comment => {
            console.log(`- ${comment.author.username} says: "${comment.content}"`);
        });

    } catch (error) {
        console.error("❌ Database Error:", error);
    } finally {
        // Disconnect when finished
        mongoose.connection.close();
        console.log("\nDatabase connection closed.");
    }
}

// Execute the function
runDatabaseOperations();