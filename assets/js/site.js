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

const nav = document.querySelector('.navbar');
const menu = nav.querySelector('.menu');
const links = nav.querySelector('.nav-links');
const categories = nav.querySelector('details');
menu.hidden = false;
nav.classList.add('interactive');

function setMenu(open) {
    menu.setAttribute('aria-expanded', open);
    links.classList.toggle('open', open);
    if (!open) categories.open = false;
}

menu.addEventListener('click', () => {
    setMenu(!links.classList.contains('open'));
    if (links.classList.contains('open')) links.querySelector('a').focus({preventScroll: true});
});

document.addEventListener('click', event => {
    if (!categories.contains(event.target)) categories.open = false;
    if (!nav.contains(event.target) || event.target.closest('a')) setMenu(false);
});
document.addEventListener('keydown', event => {
    if (event.key !== 'Escape') return;
    if (categories.open) {
        categories.open = false;
        categories.querySelector('summary').focus({preventScroll: true});
    } else if (links.classList.contains('open')) {
        setMenu(false);
        menu.focus({preventScroll: true});
    }
});
nav.addEventListener('focusout', event => {
    if (event.relatedTarget && !nav.contains(event.relatedTarget)) setMenu(false);
});

if (document.querySelector('.intro')) {
    const home = links.firstElementChild;
    const sections = [...links.querySelectorAll('a[href*="#"]')];
    function highlightSection() {
        // On tall screens the last section can't scroll all the way to the header.
        const atBottom = scrollY + innerHeight >= document.documentElement.scrollHeight - 1;
        let current = home;
        for (const link of sections) {
            const top = document.querySelector(link.hash).getBoundingClientRect().top;
            if (scrollY > 0 && (top <= 150 || atBottom)) {
                current = link;
            }
            if (atBottom && top >= 100 && link.hash === location.hash) break;
        }
        const previous = links.querySelector('[aria-current]');
        if (current !== previous) {
            previous.removeAttribute('aria-current');
            current.setAttribute('aria-current', current === home ? 'page' : 'location');
        }
    }
    highlightSection();
    window.addEventListener('hashchange', highlightSection);
    window.addEventListener('scroll', highlightSection, {passive: true});
    window.addEventListener('resize', highlightSection);
}
