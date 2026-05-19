document.addEventListener("DOMContentLoaded", function () {

    // 1. СКРИПТ: ИНТЕРАКТИВНЫЙ СЛАЙДЕР С АВТОПЕРЕХОДОМ
    const slides = document.querySelectorAll(".slide");
    const prevBtn = document.querySelector(".slider-btn.prev");
    const nextBtn = document.querySelector(".slider-btn.next");
    const sliderContainer = document.querySelector(".slider-container");
    
    if (slides.length > 0 && prevBtn && nextBtn && sliderContainer) {
        let currentSlide = 0;
        let autoSlideInterval;

        function showSlide(index) {
            // Удаляем класс видимости с текущей фотографии
            slides[currentSlide].classList.remove("active");
            // Вычисляем новый корректный индекс (закольцовка по кругу)
            currentSlide = (index + slides.length) % slides.length;
            // Делаем видимой новую фотографию
            slides[currentSlide].classList.add("active");
        }

        // Автоматическое перелистывание каждые 4 секунды
        function startAutoSlide() {
            autoSlideInterval = setInterval(() => {
                showSlide(currentSlide + 1);
            }, 4000);
        }

        // Остановка автоматического перелистывания
        function stopAutoSlide() {
            clearInterval(autoSlideInterval);
        }

        // Слушатели кликов по стрелочкам
        nextBtn.addEventListener("click", () => showSlide(currentSlide + 1));
        prevBtn.addEventListener("click", () => showSlide(currentSlide - 1));

        // Пауза при наведении мыши на картинку и старт при уходе курсора
        sliderContainer.addEventListener("mouseenter", stopAutoSlide);
        sliderContainer.addEventListener("mouseleave", startAutoSlide);

        // Первый автоматический запуск
        startAutoSlide();
    }

    // 2. СКРИПТ: МЯГКОЕ УВЕЛИЧЕНИЕ ФОТО ПРИ НАВЕДЕНИИ КУРСОРA
    const zoomImages = document.querySelectorAll(".zoom-effect");
    zoomImages.forEach(image => {
        image.addEventListener("mouseenter", function() {
            this.classList.add("is-zoomed");
        });
        image.addEventListener("mouseleave", function() {
            this.classList.remove("is-zoomed");
        });
    });

    // 3. СКРИПТ: ИНВЕРСИЯ И ПОДСВЕТКА КНОПОК МЕНЮ
    const menuLinks = document.querySelectorAll(".menu__link");
    menuLinks.forEach(link => {
        link.addEventListener("mouseenter", function() {
            this.classList.add("link-highlighted");
        });
        link.addEventListener("mouseleave", function() {
            this.classList.remove("link-highlighted");
        });
    });

    // 4. СКРИПТ: ВАЛИДАЦИЯ ФОРМЫ ОБРАТНОЙ СВЯЗИ
    const form = document.getElementById("feedback-form");
    if (form) {
        form.addEventListener("submit", function (event) {
            const nameInput = document.getElementById("username");
            const phoneInput = document.getElementById("userphone");
            const nameError = document.getElementById("name-error");
            const phoneError = document.getElementById("phone-error");
            
            let isFormValid = true;

            // Валидация текстового поля имени
            if (nameInput.value.trim() === "") {
                nameError.textContent = "Пожалуйста, введите ваше имя";
                nameInput.classList.add("input-error");
                isFormValid = false;
            } else {
                nameError.textContent = "";
                nameInput.classList.remove("input-error");
            }

            // Валидация поля телефона
            const phoneValue = phoneInput.value.trim();
            if (phoneValue === "") {
                phoneError.textContent = "Пожалуйста, введите номер телефона";
                phoneInput.classList.add("input-error");
                isFormValid = false;
            } else if (phoneValue.length < 7) {
                phoneError.textContent = "Номер телефона слишком короткий";
                phoneInput.classList.add("input-error");
                isFormValid = false;
            } else {
                phoneError.textContent = "";
                phoneInput.classList.remove("input-error");
            }

            // Блокируем стандартную отправку при ошибках
            if (!isFormValid) {
                event.preventDefault();
            } else {
                alert("Форма успешно заполнена! Ваши данные переданы в Clay & Co.");
                form.reset();
                event.preventDefault(); // Предотвращаем перезагрузку страницы для AJAX-имитации
            }
        });
    }
});