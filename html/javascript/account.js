const loginForm = document.getElementById("loginForm");
const signupForm = document.getElementById("signupForm");

document.getElementById("showSignup").addEventListener("click", function(e){
    e.preventDefault();
    loginForm.style.display = "none";
    signupForm.style.display = "block";
});

document.getElementById("backToLogin").addEventListener("click", function(e){
    e.preventDefault();
    signupForm.style.display = "none";
    loginForm.style.display = "block";
});
