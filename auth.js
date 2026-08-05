const authForm = document.getElementById('auth-form');
const authTitle = document.getElementById('auth-title');
const authEmail = document.getElementById('auth-email');
const authPassword = document.getElementById('auth-password');
const authSubmitBtn = document.getElementById('auth-submit-btn');
const authToggleMode = document.getElementById('auth-toggle-mode');

let authMode = 'login';

authForm.addEventListener('submit', function(event) {
    event.preventDefault();
    const email = authEmail.value.trim();
    const password = authPassword.value;
    let userDatabase = JSON.parse(localStorage.getItem('userDatabase')) || [];

    if (authMode === 'signup') {

        if (userDatabase.find(u => u.email === email)) {
            alert("❌ This email is already registered!");
            return;
        }
        userDatabase.push({ email, password });
        localStorage.setItem('userDatabase', JSON.stringify(userDatabase));
        alert("🎉 Registration complete! Logging you in...");
    } else {

        if (!userDatabase.find(u => u.email === email && u.password === password)) {
            alert("❌ Invalid email or password.");
            return;
        }
    }

    localStorage.setItem('currentUser', email);

    window.location.href = 'dashboard.html';
});

authToggleMode.addEventListener('click', function() {
    if (authMode === 'login') {
        authMode = 'signup';
        authTitle.textContent = '🚀 Create Fitness Account';
        authSubmitBtn.textContent = 'Register Member';
        authToggleMode.textContent = 'Have an account? Log In';
    } else {
        authMode = 'login';
        authTitle.textContent = '🔐 Gym Member Login';
        authSubmitBtn.textContent = 'Login';
        authToggleMode.textContent = 'Need an account? Sign Up';
    }
});