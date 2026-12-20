
const loginForm = document.getElementById("loginForm");
const signupForm = document.getElementById("signupForm");

const loginTab = document.getElementById("loginTab");
const signupTab = document.getElementById("signupTab");

// LOGIN TAB

loginTab.addEventListener("click", () => {
    loginForm.classList.remove("hidden");
    signupForm.classList.add("hidden");

    loginTab.classList.add("active");
    signupTab.classList.remove("active");
});

// SIGNUP TAB

signupTab.addEventListener("click", () => {
    signupForm.classList.remove("hidden");
    loginForm.classList.add("hidden");

    signupTab.classList.add("active");
    loginTab.classList.remove("active");
});

// BOTTOM LINKS

document.getElementById("openSignup").addEventListener("click", (e) => {
    e.preventDefault();
    signupTab.click();
});

document.getElementById("openLogin").addEventListener("click", (e) => {
    e.preventDefault();
    loginTab.click();
});

// SHOW / HIDE PASSWORD

document.getElementById("showPassword").addEventListener("click", function () {

    const password = document.getElementById("loginPassword");

    if (password.type === "password") {
        password.type = "text";
        this.innerText = "Hide";
    } else {
        password.type = "password";
        this.innerText = "Show";
    }
});

// DEMO LOGIN

loginForm.addEventListener("submit", function (e) {
    e.preventDefault();

    alert("Login Successful!");

    window.location.href = "alert.html";
});

// DEMO SIGNUP

signupForm.addEventListener("submit", function (e) {
    e.preventDefault();

    alert("Signup Successful!");

    window.location.href = "alert.html";
});

// GOOGLE BUTTON

document.getElementById("googleBtn").addEventListener("click", () => {
    alert("Google Authentication will be connected with Firebase.");
});

// PHONE BUTTON

document.getElementById("phoneBtn").addEventListener("click", () => {
    alert("Phone OTP Authentication will be connected with Firebase.");
});

// FORGOT PASSWORD

document.getElementById("forgotPassword").addEventListener("click", (e) => {
    e.preventDefault();
    alert("Password Reset will be connected with Firebase.");
});
