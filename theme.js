const themeToggleBtn = document.getElementById('theme-toggle-btn');
const savedTheme = localStorage.getItem('appTheme') || 'light';

document.documentElement.setAttribute('data-theme', savedTheme);

themeToggleBtn.addEventListener('click', function() {
    const currentTheme = document.documentElement.getAttribute('data-theme');
    let newTheme = currentTheme === 'light' ? 'dark' : 'light';

    document.documentElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('appTheme', newTheme);
});