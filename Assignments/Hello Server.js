// 1. Import the built-in HTTP module
const http = require('http');

// 2. Define the port the server will listen on
const PORT = 3000;

// 3. Create the server
const server = http.createServer((req, res) => {
    
    // Log the incoming request URL to the terminal for debugging
    console.log(`Incoming request: ${req.url}`);

    // 4. Implement Routing logic using a switch statement based on the URL path
    switch (req.url) {
        
        // --- Root Route ---
        case '/':
            res.writeHead(200, { 'Content-Type': 'text/html' });
            res.end('<h1>Welcome to my Node.js Server!</h1><p>This is the home page.</p>');
            break;

        // --- About Route ---
        case '/about':
            res.writeHead(200, { 'Content-Type': 'text/html' });
            res.end('<h1>About Us</h1><p>We are learning how to build backend routing.</p>');
            break;

        // --- API Data Route (Returning JSON instead of HTML) ---
        case '/api/status':
            res.writeHead(200, { 'Content-Type': 'application/json' });
            const statusData = {
                server: "Online",
                uptime: process.uptime(),
                message: "API is functioning normally."
            };
            res.end(JSON.stringify(statusData));
            break;

        // --- 404 Not Found Route (Fallback for any unknown URL) ---
        default:
            res.writeHead(404, { 'Content-Type': 'text/html' });
            res.end('<h1>404 - Page Not Found</h1><p>The route you are looking for does not exist.</p>');
            break;
    }
});

// 5. Start the server and listen on the specified port
server.listen(PORT, () => {
    console.log(`Success! Server is running at http://localhost:${PORT}`);
    console.log('Press Ctrl+C to stop the server.');
});