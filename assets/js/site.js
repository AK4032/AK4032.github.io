const theme = document.querySelector('.theme');
theme.hidden = false;
theme.setAttribute('aria-pressed', document.documentElement.dataset.theme === 'light');
theme.addEventListener('click', () => {
    const light = document.documentElement.dataset.theme !== 'light';
    document.documentElement.dataset.theme = light ? 'light' : 'dark';
    theme.setAttribute('aria-pressed', light);
    try {
        localStorage.setItem('theme', document.documentElement.dataset.theme);
    } catch {
        // Private browsing can disable storage. The theme still works for this page.
    }
});
