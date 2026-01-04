console.log("JS loaded");

// static/js/backtotop.js

document.addEventListener('DOMContentLoaded', () => {
    const backToTopBtn = document.getElementById('backToTopBtn');

    // Плавная прокрутка к верху при клике
    backToTopBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth' // плавная анимация
        });
    });

    // Показывать кнопку только после прокрутки
    window.addEventListener('scroll', () => {
        if (window.scrollY > 300) { // кнопка появляется после 300px
            backToTopBtn.style.display = 'block';
        } else {
            backToTopBtn.style.display = 'none';
        }
    });

    // Скрываем кнопку по умолчанию
    backToTopBtn.style.display = 'none';
});
