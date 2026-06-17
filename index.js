// Очікуємо повне завантаження сторінки
document.addEventListener("DOMContentLoaded", () => {
    
    // 1. ПЛАВНИЙ СКРОЛЛ ДО ЯКОРІВ
    // Знаходимо всі посилання, які ведуть до якорів
    const scrollLinks = document.querySelectorAll('a[href^="#"]');
    
    scrollLinks.forEach(link => {
        link.addEventListener("click", function (e) {
            e.preventDefault(); // Вимикаємо стандартний різкий стрибок
            
            // Отримуємо id цільового елемента та знаходимо його на сторінці
            const targetElement = document.querySelector(this.getAttribute("href"));
            
            // Якщо такий елемент існує, плавно скролимо до нього
            targetElement?.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });
        });
    });

    // 2. ОБРОБКА НАДІСЛАННЯ ФОРМИ КОНТАКТІВ
    const contactForm = document.getElementById("contact-form");
    
    if (contactForm) {
        contactForm.addEventListener("submit", function(e) {
            e.preventDefault(); // Зупиняємо перезавантаження сторінки
            
            // Збираємо дані з полів форми
            const formData = new FormData(this);
            const name = formData.get("name");
            const email = formData.get("email");
            const message = formData.get("message");
            
            // Тимчасово виводимо в консоль для перевірки (потім сюди можна підключити відправку на бекенд)
            console.log("Форма надіслана успішно!", { name, email, message });
            
            // Показуємо користувачеві, що все ок
            alert(`Дякую, ${name}! Ваше повідомлення успішно надіслано.`);
            
            // Очищаємо форму після відправки
            this.reset();
        });
    }
    
});