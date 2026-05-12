// 1. SELECTING ELEMENTS
const form = document.getElementById('form');
const username = document.getElementById('username');
const email = document.getElementById('email');
const phone = document.getElementById('phone');
const successMessage = document.getElementById('success-message');

// 2. HELPER FUNCTIONS

// Shows error state by adding class and setting text
function showError(input, message) {
    const formControl = input.parentElement; // Get the div.form-control
    formControl.className = 'form-control error'; // Add error class
    
    const small = formControl.querySelector('small'); // Find the small tag
    small.innerText = message; // Set error message
}

// Shows success state by adding class
function showSuccess(input) {
    const formControl = input.parentElement;
    formControl.className = 'form-control success'; // Add success class
}

// Checks if email format is valid (using Regex)
function isValidEmail(email) {
    const re = /^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
    return re.test(String(email).toLowerCase());
}

// Checks if phone is 10 digits (using Regex)
function isValidPhone(phone) {
    const re = /^\d{10}$/;
    return re.test(phone);
}

// 3. MAIN VALIDATION FUNCTION
function checkInputs() {
    // Get values, trim whitespace
    const usernameValue = username.value.trim();
    const emailValue = email.value.trim();
    const phoneValue = phone.value.trim();
    
    // Variable to track if ALL fields are valid
    let allValid = true;

    // --- Validate Username ---
    if (usernameValue === '') {
        showError(username, 'Name cannot be blank');
        allValid = false;
    } else if (usernameValue.length < 3) {
        showError(username, 'Name must be at least 3 characters');
        allValid = false;
    } else {
        showSuccess(username);
    }

    // --- Validate Email ---
    if (emailValue === '') {
        showError(email, 'Email cannot be blank');
        allValid = false;
    } else if (!isValidEmail(emailValue)) {
        showError(email, 'Email is not valid');
        allValid = false;
    } else {
        showSuccess(email);
    }

    // --- Validate Phone ---
    if (phoneValue === '') {
        showError(phone, 'Phone cannot be blank');
        allValid = false;
    } else if (!isValidPhone(phoneValue)) {
        showError(phone, 'Phone must be 10 digits (no dashes)');
        allValid = false;
    } else {
        showSuccess(phone);
    }

    return allValid;
}

// 4. EVENT LISTENER
form.addEventListener('submit', function(e) {
    // Prevent the default form submission behavior (page reload)
    e.preventDefault();
    
    // Run validations
    const isFormValid = checkInputs();
    
    // If valid, show final success message
    if (isFormValid) {
        successMessage.classList.remove('hidden');
        console.log("Form submitted successfully!");
        
        // (Optional: clear form fields after success)
        // form.reset(); 
    } else {
        successMessage.classList.add('hidden'); // Hide success message if previously shown
    }
});