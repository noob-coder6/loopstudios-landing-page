document.addEventListener('DOMContentLoaded', () => {
    const menuOpenBtn = document.querySelector('.header__menu-btn');
    const menuCloseBtn = document.querySelector('.header__menu-close-btn');
    const navMenu = document.querySelector('.header__nav');
    const header = document.querySelector('.header');

    menuOpenBtn.addEventListener('click', () => {
        navMenu.classList.add('open');
        menuOpenBtn.style.display = 'none';
        menuCloseBtn.style.display = 'block';
    });

    menuCloseBtn.addEventListener('click', () => {
        navMenu.classList.remove('open');
        menuOpenBtn.style.display = 'block';
        menuCloseBtn.style.display = 'none';
    });
});