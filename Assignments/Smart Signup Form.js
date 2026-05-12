// 1. SELECTING ELEMENTS
const form = document.getElementById('signupForm');
const email = document.getElementById('email');
const emailFeedback = document.getElementById('emailFeedback');
const password = document.getElementById('password');
const passwordFeedback = document.getElementById('passwordFeedback');
const strengthBar = document.getElementById('strengthBar');
const criteriaItems = document.querySelectorAll('.criterion'); // All criteria list items
const confirmPassword = document.getElementById('confirmPassword');
const confirmFeedback = document.getElementById('confirmFeedback');
const successMessage = document.getElementById('successMessage');
const errorMessage = document.getElementById('errorMessage');

// 2. REGULAR EXPRESSIONS & CRITERIA FUNCTIONS

// Checks if email format is valid
const isValidEmail = (emailVal) => {
    const re = /^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
    return re.test(String(emailVal).toLowerCase());
};

// Password Criteria Checks (Return Boolean for each)
const hasLength = (pass) => pass.length >= 8;
const hasUppercase = (pass) => /[A-Z]/.test(pass);
const hasLowercase = (pass) => /[a-z]/.test(pass);
const hasNumber = (pass) => /[0-9]/.test(pass);
const hasSpecial = (pass) => /[@$!%*?&]/.test(pass);

// 3. UI HELPER FUNCTIONS

// Shows error state by adding class and setting text
function showError(input, feedbackElement, message) {
    const formControl = input.parentElement; // div.form-control
    formControl.className = 'form-control error'; // Set class to error, overrides existing
    feedbackElement.innerText = message; // Set message text
}

// Shows success state by adding class and clearing text
function showSuccess(input, feedbackElement) {
    const formControl = input.parentElement;
    formControl.className = 'form-control success'; // Set class to success
    feedbackElement.innerText = ''; // Clear message text
}

// Updates a specific password criterion UI
function updateCriterion(criterionId, isMet) {
    const criterionElement = document.getElementById(criterionId);
    if (isMet) {
        criterionElement.classList.remove('unmet');
        criterionElement.classList.add('met');
    } else {
        criterionElement.classList.remove('met');
        criterionElement.classList.add('unmet');
    }
}

// Updates password strength bar based on number of met criteria
function updateStrengthBar(pass) {
    let metCount = 0;
    if (hasLength(pass)) metCount++;
    if (hasUppercase(pass)) metCount++;
    if (hasLowercase(pass)) metCount++;
    if (hasNumber(pass)) metCount++;
    if (hasSpecial(pass)) metCount++;

    // Calculate width as percentage (each criterion is 20% of 5 met criteria max)
    const width = (metCount / 5) * 100;
    strengthBar.style.width = `${width}%`;

    // Calculate color based on strength
    let color;
    if (metCount === 0) color = '#ddd'; // Initial gray
    else if (metCount === 1) color = '#e74c3c'; // Very weak - Red
    else if (metCount <= 2) color = '#e67e22'; // Weak - Orange
    else if (metCount <= 3) color = '#f1c40f'; // Medium - Yellow
    else if (metCount <= 4) color = '#3498db'; // Strong - Blue
    else color = '#2ecc71'; // Very Strong - Green

    strengthBar.style.backgroundColor = color;
    return metCount === 5; // Return true if password is very strong
}

// 4. REAL-TIME VALIDATION EVENT LISTENERS

// Validate Email on input
email.addEventListener('input', () => {
    const emailValue = email.value.trim();
    if (emailValue === '') {
        showError(email, emailFeedback, 'Email is required');
    } else if (!isValidEmail(emailValue)) {
        showError(email, emailFeedback, 'Email is not valid');
    } else {
        showSuccess(email, emailFeedback);
    }
});

// Validate Password on input
password.addEventListener('input', () => {
    const passwordValue = password.value; // Don't trim password normally
    const feedbackControl = password.parentElement;
    
    // Update individual criteria checklist
    updateCriterion('length', hasLength(passwordValue));
    updateCriterion('uppercase', hasUppercase(passwordValue));
    updateCriterion('lowercase', hasLowercase(passwordValue));
    updateCriterion('number', hasNumber(passwordValue));
    updateCriterion('special', hasSpecial(passwordValue));

    // Update strength bar and check if strong
    const isStrong = updateStrengthBar(passwordValue);

    // Show overall password feedback text only after input starts or if too weak
    if (passwordValue === '') {
        feedbackControl.className = 'form-control password-control error';
        passwordFeedback.innerText = 'Password is required';
    } else if (!isStrong) {
        feedbackControl.className = 'form-control password-control error';
        passwordFeedback.innerText = 'Password must meet all criteria';
    } else {
        showSuccess(password, passwordFeedback);
        feedbackControl.className = 'form-control password-control success'; // Custom success for password to handle bar/list layout
    }
});

// Validate Confirm Password on input
confirmPassword.addEventListener('input', () => {
    const passwordValue = password.value;
    const confirmValue = confirmPassword.value;

    if (confirmValue === '') {
        showError(confirmPassword, confirmFeedback, 'Confirming password is required');
    } else if (confirmValue !== passwordValue) {
        showError(confirmPassword, confirmFeedback, 'Passwords do not match');
    } else {
        showSuccess(confirmPassword, confirmFeedback);
    }
});

// 5. OVERALL SUBMISSION VALIDATION

// Re-checks all fields before final submission
function checkInputs() {
    // Variable to track overall validity
    let allValid = true;

    // --- Validate Email ---
    const emailValue = email.value.trim();
    if (emailValue === '') {
        showError(email, emailFeedback, 'Email is required');
        allValid = false;
    } else if (!isValidEmail(emailValue)) {
        showError(email, emailFeedback, 'Email is not valid');
        allValid = false;
    } else {
        showSuccess(email, emailFeedback);
    }

    // --- Validate Password ---
    const passwordValue = password.value;
    const isStrong = updateStrengthBar(passwordValue);
    if (passwordValue === '') {
        // Custom error display since real-time feedback might already be error state, just ensure text is set
        const feedbackControl = password.parentElement;
        feedbackControl.className = 'form-control password-control error';
        passwordFeedback.innerText = 'Password is required';
        allValid = false;
    } else if (!isStrong) {
        const feedbackControl = password.parentElement;
        feedbackControl.className = 'form-control password-control error';
        passwordFeedback.innerText = 'Password must meet all criteria';
        allValid = false;
    } else {
        // Successful state text handled in input listener normally, ensure correct state here too
        const feedbackControl = password.parentElement;
        feedbackControl.className = 'form-control password-control success';
        passwordFeedback.innerText = ''; 
    }

    // --- Validate Confirm Password ---
    const confirmValue = confirmPassword.value;
    if (confirmValue === '') {
        showError(confirmPassword, confirmFeedback, 'Confirming password is required');
        allValid = false;
    } else if (confirmValue !== passwordValue) {
        showError(confirmPassword, confirmFeedback, 'Passwords do not match');
        allValid = false;
    } else {
        showSuccess(confirmPassword, confirmFeedback);
    }

    return allValid;
}

// Final form submission event listener
form.addEventListener('submit', function(e) {
    // Prevent default submission
    e.preventDefault();
    
    // Run final validation check on all fields
    const isFormValid = checkInputs();
    
    // If overall valid, show success message and hide errors
    if (isFormValid) {
        successMessage.classList.remove('hidden');
        errorMessage.classList.add('hidden');
        console.log("Form submitted successfully!");
        
        // (Optional: clear form fields/reset after success)
        // form.reset(); 
    } else {
        // If not valid, hide success and show overall error message
        successMessage.classList.add('hidden');
        errorMessage.classList.remove('hidden');
    }
});