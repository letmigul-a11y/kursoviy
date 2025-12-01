/*
=================================
ДОКУМЕНТАЦІЯ: Весь JavaScript сайту
=================================
*/

// Чекаємо, поки весь HTML-документ завантажиться
document.addEventListener("DOMContentLoaded", function() {

    /*
    =================================
    Розділ 1: Кнопка "Повернутись вгору"
    =================================
    */
    var toTopBtn = document.getElementById("toTopBtn");

    if (toTopBtn) {
        // Показуємо/ховаємо кнопку при скролі
        window.onscroll = function() {
            scrollFunction();
        };

        function scrollFunction() {
            if (document.body.scrollTop > 100 || document.documentElement.scrollTop > 100) {
                toTopBtn.style.display = "block";
            } else {
                toTopBtn.style.display = "none";
            }
        }

        // Плавна прокрутка вгору при кліку
        toTopBtn.onclick = function() {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        }
    }

    /*
    =================================
    Розділ 2: Логіка Модального Вікна (Вхід/Реєстрація)
    =================================
    */

    // Отримуємо всі елементи модального вікна
    const modal = document.getElementById("authModal");
    const loginBtn = document.getElementById("loginBtn");
    const signupBtn = document.getElementById("signupBtn");
    const closeModalBtn = document.getElementById("closeModalBtn");
    
    const loginFormContainer = document.getElementById("loginFormContainer");
    const regFormContainer = document.getElementById("regFormContainer");
    
    const switchToRegLink = document.getElementById("switchToRegLink");
    const switchToLoginLink = document.getElementById("switchToLoginLink");

    // Перевіряємо, чи існують ці елементи (щоб не було помилок)
    if (modal && loginBtn && signupBtn && closeModalBtn && loginFormContainer && regFormContainer && switchToRegLink && switchToLoginLink) {

        // Клік на "Вхід"
        loginBtn.onclick = function() {
            modal.style.display = "block";
            loginFormContainer.classList.remove("hidden");
            regFormContainer.classList.add("hidden");
        }

        // Клік на "Реєстрація"
        signupBtn.onclick = function() {
            modal.style.display = "block";
            loginFormContainer.classList.add("hidden");
            regFormContainer.classList.remove("hidden");
        }

        // Клік на "X" (закрити вікно)
        closeModalBtn.onclick = function() {
            modal.style.display = "none";
        }

        // Клік на посилання "Зареєструватись"
        switchToRegLink.onclick = function(e) {
            e.preventDefault(); // Забороняємо посиланню переходити
            loginFormContainer.classList.add("hidden");
            regFormContainer.classList.remove("hidden");
        }

        // Клік на посилання "Увійти"
        switchToLoginLink.onclick = function(e) {
            e.preventDefault(); // Забороняємо посиланню переходити
            loginFormContainer.classList.remove("hidden");
            regFormContainer.classList.add("hidden");
        }

        // Клік поза вікном (на темний фон)
        window.onclick = function(event) {
            if (event.target == modal) {
                modal.style.display = "none";
            }
        }
    }

    /*
    =================================
    Розділ 3: Логіка Фільтрації Галереї (для workspace.html)
    =================================
    */

    // Шукаємо елементи, які є ТІЛЬКИ на сторінці workspace.html
    const filterContainer = document.querySelector(".filter-buttons");
    const galleryItems = document.querySelectorAll(".gallery-item");

    // Якщо ми знайшли контейнер фільтрів (тобто ми на сторінці workspace)
    if (filterContainer && galleryItems.length > 0) {
        
        filterContainer.addEventListener("click", function(e) {
            // Перевіряємо, чи клікнули ми саме на кнопку
            if (e.target.classList.contains("filter-btn")) {
                
                // 1. Управління класом 'active' на кнопках
                // Видаляємо клас 'active' з попередньої активної кнопки
                filterContainer.querySelector(".active").classList.remove("active");
                // Додаємо клас 'active' тій кнопці, яку натиснули
                e.target.classList.add("active");

                // 2. Отримуємо 'data-filter' атрибут (напр., "all", "private", "meeting")
                const filterValue = e.target.getAttribute("data-filter");

                // 3. Фільтрація елементів
                galleryItems.forEach(function(item) {
                    const itemCategory = item.getAttribute("data-category");

                    // Логіка:
                    // - Якщо фільтр "all" АБО категорія елемента = фільтру...
                    if (filterValue === "all" || itemCategory === filterValue) {
                        // ...тоді показати елемент
                        item.classList.remove("hide");
                    } else {
                        // ...інакше сховати елемент
                        item.classList.add("hide");
                    }
                });
            }
        });
    }

}); // Кінець addEventListener("DOMContentLoaded")