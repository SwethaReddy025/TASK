const form = document.getElementById("loginForm");

const email = document.getElementById("email");
const password = document.getElementById("password");

const emailError = document.getElementById("emailError");
const passwordError = document.getElementById("passwordError");

/* Email Validation */

function validateEmail() {

    const emailPattern =
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if(email.value.trim() === "") {

        emailError.textContent =
        "Email is required";

        return false;
    }

    if(!emailPattern.test(email.value)) {

        emailError.textContent =
        "Enter a valid email address";

        return false;
    }

    emailError.textContent = "";
    return true;
}

/* Password Validation */

function validatePassword() {

    const value = password.value;

    if(value.trim() === "") {

        passwordError.textContent =
        "Password is required";

        return false;
    }

    if(value.length < 8) {

        passwordError.textContent =
        "Minimum 8 characters required";

        return false;
    }

    if(!/[A-Z]/.test(value)) {

        passwordError.textContent =
        "Include at least one uppercase letter";

        return false;
    }

    if(!/[0-9]/.test(value)) {

        passwordError.textContent =
        "Include at least one number";

        return false;
    }

    passwordError.textContent = "";
    return true;
}

/* Real-Time Validation */

email.addEventListener(
    "input",
    validateEmail
);

password.addEventListener(
    "input",
    validatePassword
);

/* Form Submit */

form.addEventListener("submit", function(e){

    e.preventDefault();

    const emailValid =
    validateEmail();

    const passwordValid =
    validatePassword();

    if(emailValid && passwordValid){

        alert("Login Successful ✅");

        form.reset();
    }
});