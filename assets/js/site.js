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

const roles = document.querySelectorAll('.role');
if (roles.length > 1 && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const line = roles[0].parentElement;
    let current = 0;
    setInterval(() => {
        if (line.matches(':hover')) return;
        roles[current].hidden = true;
        current = (current + 1) % roles.length;
        roles[current].hidden = false;
    }, 2200);
}
