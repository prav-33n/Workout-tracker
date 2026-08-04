const authForm = document.getElementById('auth-form');
const authTitle = document.getElementById('auth-title');
const authEmail = document.getElementById('auth-email');
const authPassword = document.getElementById('auth-password');
const authSubmitBtn = document.getElementById('auth-submit-btn');
const authToggleMode = document.getElementById('auth-toggle-mode');

let authMode = 'login';

if (localStorage.getItem('currentUser')) {
    window.location.href = 'dashboard.html';
}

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

authForm.addEventListener('submit', function(event) {
    event.preventDefault();
    const email = authEmail.value.trim();
    const password = authPassword.value;

    let userDatabase = JSON.parse(localStorage.getItem('userDatabase')) || [];

    if (authMode === 'signup') {
        const userExists = userDatabase.find(user => user.email === email);
        if (userExists) {
            alert("❌ This email is already registered!");
            return;
        }
        userDatabase.push({ email: email, password: password });
        localStorage.setItem('userDatabase', JSON.stringify(userDatabase));
        alert("🎉 Registration complete! Logging you in...");
    } else {
        const user = userDatabase.find(user => user.email === email && user.password === password);
        if (!user) {
            alert("❌ Invalid email or password combination.");
            return;
        }
    }

    localStorage.setItem('currentUser', email);
    window.location.href = 'dashboard.html';
});