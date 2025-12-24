document.querySelector(".m-menu").addEventListener("click", function() {
    const menu = document.querySelector(".menu-item1");
    if (menu.style.display === "none" || menu.style.display === "") {
        menu.style.display = "flex";  
    } else {
        menu.style.display = "none";   
    }
});

// Плавная прокрутка для якорных ссылок
document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', function(e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        if (targetId === '#') return;
        
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
            const offsetTop = targetElement.getBoundingClientRect().top + window.pageYOffset;
            
            window.scrollTo({
                top: offsetTop - 80,
                behavior: 'smooth'
            });
        }
    });
});

// Активная ссылка в каталоге
document.querySelectorAll('.catalog-ssylki').forEach(link => {
    link.addEventListener('click', function(e) {
        e.preventDefault();
        document.querySelectorAll('.catalog-ssylki').forEach(l => l.classList.remove('active'));
        this.classList.add('active');
    });
});

// Валидация формы подписки
document.querySelector('.section-email form')?.addEventListener('submit', function(e) {
    e.preventDefault();
    
    const nameInput = this.querySelector('#name');
    const emailInput = this.querySelector('#email');
    
    if (nameInput.value.trim() === '' || emailInput.value.trim() === '') {
        alert('Пожалуйста, заполните все поля');
        return;
    }
    
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailInput.value)) {
        alert('Пожалуйста, введите корректный email');
        return;
    }
    
    alert('Спасибо за подписку!');
    this.reset();
});

// Закрытие меню при клике на ссылку
document.querySelectorAll('.menu-link').forEach(link => {
    link.addEventListener('click', function() {
        document.querySelector('.menu-item1').style.display = 'none';
    });
});

// Автоматическое скрытие меню на десктопе
window.addEventListener('resize', function() {
    if (window.innerWidth > 768) {
        document.querySelector('.menu-item1').style.display = '';
    }
});