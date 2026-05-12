// ==============================
// 1. DATA: Product Array
// ==============================
// 12 diverse educational products with unique properties
const products = [
    {
        id: 1,
        name: "STEM Robotics Kit",
        category: "Electronics",
        price: 149.99,
        emoji: "🤖",
        description: "Build and program your own robots with this comprehensive kit.",
        rating: 4.8,
        reviewsCount: 215
    },
    {
        id: 2,
        name: "Classic Literature Set",
        category: "Books",
        price: 89.99,
        emoji: "📚",
        description: "A beautiful collection of 10 classic novels for your library.",
        rating: 4.9,
        reviewsCount: 350
    },
    {
        id: 3,
        name: "Ergonomic Office Chair",
        category: "Office Supplies",
        price: 299.99,
        emoji: "🪑",
        description: "Comfortable and supportive chair for productive study or work.",
        rating: 4.5,
        reviewsCount: 180
    },
    {
        id: 4,
        name: "Interactive World Globe",
        category: "Electronics",
        price: 75.50,
        emoji: "🌐",
        description: "Explore the world and learn geography with fun facts and games.",
        rating: 4.6,
        reviewsCount: 95
    },
    {
        id: 5,
        name: "Sustainable Organic Cotton Tee",
        category: "Clothing",
        price: 35.00,
        emoji: "👕",
        description: "Soft and comfortable tee made from 100% organic cotton.",
        rating: 4.7,
        reviewsCount: 120
    },
    {
        id: 6,
        name: "Learn Python Programming Book",
        category: "Books",
        price: 49.95,
        emoji: "🐍",
        description: "A beginner-friendly guide to mastering the Python programming language.",
        rating: 4.9,
        reviewsCount: 410
    },
    {
        id: 7,
        name: "Noise-Cancelling Headphones",
        category: "Electronics",
        price: 199.99,
        emoji: "🎧",
        description: "Focus on your studies or music with advanced noise cancellation.",
        rating: 4.8,
        reviewsCount: 280
    },
    {
        id: 8,
        name: "Desk Organizer Set",
        category: "Office Supplies",
        price: 45.99,
        emoji: "📁",
        description: "Keep your workspace tidy with this stylish desk organizer.",
        rating: 4.4,
        reviewsCount: 150
    },
    {
        id: 9,
        name: "Canvas Campus Backpack",
        category: "Clothing",
        price: 65.00,
        emoji: "🎒",
        description: "Durable and spacious backpack perfect for carrying your gear.",
        rating: 4.7,
        reviewsCount: 200
    },
    {
        id: 10,
        name: "Periodic Table of Elements Poster",
        category: "Books", // Or Office Supplies/Education, Books felt plausible context
        price: 24.99,
        emoji: "🧪",
        description: "Large, colorful poster for learning chemical elements and properties.",
        rating: 4.6,
        reviewsCount: 75
    },
    {
        id: 11,
        name: "Smart Desk Lamp",
        category: "Electronics",
        price: 99.99,
        emoji: "💡",
        description: "Adjustable brightness, color temperature, and voice control.",
        rating: 4.7,
        reviewsCount: 190
    },
    {
        id: 12,
        name: "Scientific Calculator",
        category: "Electronics",
        price: 29.50,
        emoji: "🧮",
        description: "Advanced functions for complex mathematical and scientific calculations.",
        rating: 4.5,
        reviewsCount: 130
    }
];

// ==============================
// 2. UI ELEMENTS & EVENT LISTENERS
// ==============================
const filterForm = document.getElementById('filterForm');
const productList = document.getElementById('productList');
const noResults = document.getElementById('noResults');
const clearFiltersBtn = document.getElementById('clearFilters');

// Attach event listeners for real-time filtering
filterForm.addEventListener('change', updateDisplay); // Category checkboxes, dropdown
filterForm.addEventListener('input', updateDisplay); // Price inputs (fires on each keystroke)

// Clear Filters button functionality
clearFiltersBtn.addEventListener('click', () => {
    // Reset all form inputs
    filterForm.reset();
    // Re-render display with all products
    updateDisplay();
});

// ==============================
// 3. LOGIC: FILTERING & UPDATING
// ==============================

// Main function to read filters, filter products, and update display
function updateDisplay() {
    // 
    // 1. Fetch current filter values
    const activeFilters = getFilterValues();

    // 2. Filter products based on active criteria
    const filteredProducts = filterProducts(activeFilters);

    // 3. Render the dynamic product listing
    renderProducts(filteredProducts);
}

// Function to read all current filter inputs
function getFilterValues() {
    const formData = new FormData(filterForm);
    
    return {
        //
        // 
        categories: Array.from(formData.getAll('category')), // Get array of selected categories
        //
        // 
        minPrice: parseFloat(formData.get('minPrice')) || 0, // Default to 0 if empty/invalid
        maxPrice: parseFloat(formData.get('maxPrice')) || Infinity, // Default to Infinity if empty/invalid
        //
        // 
        minRating: parseInt(formData.get('minRating')) || 0 // Default to 0 if empty/invalid
    };
}

// Function to check if a product matches *all* active filters
function filterProducts(filters) {
    // 
    // Uses the .filter() method to create a NEW array containing only products that pass all conditions
    return products.filter(product => {
        // Condition 1: Category - Product category must be in selected categories (or none selected)
        const categoryMatch = filters.categories.length === 0 || filters.categories.includes(product.category);
        
        // Condition 2: Price - Product price must be between min and max range
        const priceMatch = product.price >= filters.minPrice && product.price <= filters.maxPrice;
        
        // Condition 3: Rating - Product rating must be greater than or equal to min rating
        const ratingMatch = product.rating >= filters.minRating;

        // RETURN TRUE only if product passes ALL active filters
        return categoryMatch && priceMatch && ratingMatch;
    });
}

// Function to dynamically render product cards from an array
function renderProducts(productsToRender) {
    // Clear existing content in the product list
    productList.innerHTML = '';
    // 

    // Check if there are products to display
    if (productsToRender.length === 0) {
        noResults.classList.remove('hidden'); // Show no results message
    } else {
        noResults.classList.add('hidden'); // Hide no results message
        
        // Loop through each product and generate its HTML card
        // Uses the .map() method for efficient iteration and HTML creation, conceptually similar for dynamic rendering
        productsToRender.forEach(product => {
            const productCard = createProductCardHtml(product);
            productList.appendChild(productCard); // Append the card to the list container
        });
    }
}

// Function to generate the HTML structure for a single product card
function createProductCardHtml(product) {
    // Create the main card container
    const card = document.createElement('div');
    card.className = 'product-card';
    card.setAttribute('key', product.id); // Add unique key prop conceptually similar for React dynamic lists

    // Create the product emoji element
    const emoji = document.createElement('div');
    emoji.className = 'product-emoji';
    emoji.textContent = product.emoji;
    card.appendChild(emoji);

    // Create the details container
    const details = document.createElement('div');
    details.className = 'product-details';

    // Create the product name element
    const name = document.createElement('div');
    name.className = 'product-name';
    name.textContent = product.name;
    details.appendChild(name);

    // Create the product category element
    const category = document.createElement('div');
    category.className = 'product-category';
    category.textContent = product.category;
    details.appendChild(category);

    // Create the product price element
    const price = document.createElement('div');
    price.className = 'product-price';
    price.textContent = `$${product.price.toFixed(2)}`;
    details.appendChild(price);

    // Create the visual star rating element
    const rating = document.createElement('div');
    rating.className = 'product-rating';
    rating.innerHTML = createStarRatingHtml(product.rating);
    details.appendChild(rating);

    // Create the product reviews element
    const reviews = document.createElement('div');
    reviews.className = 'product-reviews';
    reviews.textContent = `(${product.reviewsCount} reviews)`;
    details.appendChild(reviews);

    // Create the product description element
    const description = document.createElement('div');
    description.className = 'product-description';
    description.textContent = product.description;
    details.appendChild(description);

    // Append all details to the card
    card.appendChild(details);

    return card; // Return the complete card node
}

// Function to generate simple text-based star rating HTML
function createStarRatingHtml(ratingValue) {
    const fullStars = Math.floor(ratingValue);
    const halfStar = ratingValue % 1 >= 0.5 ? '½' : ''; // Crude half star approximation
    const emptyStars = 5 - fullStars - (halfStar ? 1 : 0);
    
    // Construct the string: ★★★½☆☆
    //
    // 
    return '★'.repeat(fullStars) + halfStar + '☆'.repeat(emptyStars) + ` ${ratingValue.toFixed(1)}`;
}

// ==============================
// 4. INITIALIZATION
// ==============================
// Call updateDisplay once at the start to render all products initially
updateDisplay();