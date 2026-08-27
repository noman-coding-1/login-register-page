// ========================================
// Form & Input Elements
// ========================================

const form = document.getElementById("registerForm");

const accountType = document.getElementById("account_type");
const firstName = document.getElementById("first_name");
const lastName = document.getElementById("last_name");
const email = document.getElementById("email");
const phone = document.getElementById("phone");
const password = document.getElementById("password");
const confirmPassword = document.getElementById("confirm_password");
const adress = document.getElementById("address");


// ========================================
// Error Message Elements
// ========================================

const accountTypeError = document.getElementById("accountTypeError");
const firstNameError = document.getElementById("firstNameError");
const lastNameError = document.getElementById("lastNameError");
const emailError = document.getElementById("emailError");
const passwordError = document.getElementById("passwordError");
const phonenumber = document.getElementById("phonenumber");
const confirmPasswordError = document.getElementById("confrirmPassword");
const adressError = document.getElementById("adressError");


// ========================================
// Form Submit
// ========================================

form.addEventListener("submit", function (event) {

    event.preventDefault();


    // Account Type
    if (accountType.value === "") {
        accountTypeError.textContent = "Please select Account Type";
        return;
    }


    // First Name
    if (firstName.value.trim() === "") {
        firstNameError.textContent = "Please enter your First Name";
        return;
    }


    // Last Name
    if (lastName.value.trim() === "") {
        lastNameError.textContent = "Please enter your Last Name";
        return;
    }


    // Email
    if (email.value.trim() === "") {
        emailError.textContent = "Please enter your Email";
        return;
    }


    // Phone Number
    if (phone.value.trim() === "") {
        phonenumber.textContent = " Please enter your mobile number ";
        return;
    }


    // Password
    if (password.value.length < 8) {
        passwordError.textContent = "Password must be at least 8 characters";
        return;
    }


    // Confirm Password
    if (password.value !== confirmPassword.value) {
        confirmPasswordError.textContent = "Passwords do not match";
        return;
    }


    // Address
    if (adress.value.trim() === "") {
        adressError.textContent = "Please enter your Address";
        return;
    }


    alert("Registration successful!");

});


// ========================================
// Account Type Error Remove
// ========================================

accountType.addEventListener("change", function () {

    if (accountType.value !== "") {
        accountTypeError.textContent = "";
    }

});


// ========================================
// First Name Error Remove
// ========================================

firstName.addEventListener("input", function () {

    if (firstName.value.trim() !== "") {
        firstNameError.textContent = "";
    }

});


// ========================================
// Last Name Error Remove
// ========================================

lastName.addEventListener("input", function () {

    if (lastName.value.trim() !== "") {
        lastNameError.textContent = "";
    }

});


// ========================================
// Email Error Remove
// ========================================

email.addEventListener("input", function () {

    if (email.value.trim() !== "") {
        emailError.textContent = "";
    }

});


// ========================================
// Password Error Remove
// ========================================

password.addEventListener("input", function () {

    if (password.value.length >= 8) {
        passwordError.textContent = "";
    }

});


// ========================================
// Confirm Password Error Remove
// ========================================

confirmPassword.addEventListener("input", function () {

    if (confirmPassword.value === password.value) {
        confirmPasswordError.textContent = "";
    }

});


// ========================================
// Phone Number Error Remove
// ========================================

phone.addEventListener("input", function () {

    if (phone.value.trim() !== "") {
        phonenumber.textContent = "";
    }

});


// ========================================
// Address Error Remove
// ========================================

adress.addEventListener("input", function () {

    if (adress.value.trim() !== "") {
        adressError.textContent = "";
    }

});