(function () {
    const themeButton = document.querySelector('.theme-btn');
    const menuButton = document.querySelector('.menu-toggle');
    const navLinks = document.querySelector('.nav-links');
    const savedTheme = localStorage.getItem('portfolio-theme');
    if (savedTheme === 'dark') {
        document.body.classList.add('light-mode');
        themeButton.setAttribute('aria-pressed', 'true');
    }
    themeButton.addEventListener('click', () => {
        const isDark = document.body.classList.toggle('light-mode');
        themeButton.setAttribute('aria-pressed', String(isDark));
        localStorage.setItem('portfolio-theme', isDark ? 'dark' : 'light');
    });
    menuButton.addEventListener('click', () => {
        const isOpen = navLinks.classList.toggle('open');
        menuButton.setAttribute('aria-expanded', String(isOpen));
        menuButton.setAttribute('aria-label', isOpen ? 'Close navigation' : 'Open navigation');
        menuButton.innerHTML = `<i class="fas fa-${isOpen ? 'times' : 'bars'}" aria-hidden="true"></i>`;
    });
    navLinks.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
        navLinks.classList.remove('open');
        menuButton.setAttribute('aria-expanded', 'false');
        menuButton.setAttribute('aria-label', 'Open navigation');
        menuButton.innerHTML = '<i class="fas fa-bars" aria-hidden="true"></i>';
    }));
})();
