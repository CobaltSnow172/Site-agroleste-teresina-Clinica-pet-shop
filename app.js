import { Hero, Services, AboutFeatures, SocialProof, Location, Footer } from './components.js';


const app = document.getElementById('app');

const render = () => {
    app.innerHTML = `
        ${Hero()}
        ${Services()}
        ${AboutFeatures()}
        ${SocialProof()}
        ${Location()}
        ${Footer()}
    `;

    lucide.createIcons();

    setupAnimations();
    setupMobileMenu();
    setupThemePreference();
};

const setupAnimations = () => {
    gsap.registerPlugin(ScrollTrigger);

    gsap.to('.hero-text', {
        opacity: 1,
        y: 0,
        duration: 1,
        ease: 'power3.out',
        delay: 0.2
    });

    gsap.to('.hero-image', {
        opacity: 1,
        x: 0,
        duration: 1,
        ease: 'power3.out',
        delay: 0.4
    });
};

const setupMobileMenu = () => {
    const btn = document.querySelector('.mobile-menu-button');
    const menu = document.querySelector('.mobile-menu');

    btn.addEventListener('click', () => {
        menu.classList.toggle('hidden');
    });

    menu.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            menu.classList.add('hidden');
        });
    });
};

const setupThemePreference = () => {
    // prefer saved theme or system dark mode
    const savedTheme = localStorage.getItem('theme');
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    const isDark = savedTheme === 'dark' || (savedTheme === null && prefersDark);

    if (isDark) {
        document.documentElement.classList.add('dark');
    }
};


document.addEventListener('DOMContentLoaded', render);
