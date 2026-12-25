const startDate = new Date(2025, 0, 6, 19, 26, 15);

function updateCounter() {
    const now = new Date();

    const difference = now.getTime() - startDate.getTime();

    if (difference < 0) {
        document.getElementById("days").textContent = "0";
        return;
    }

    const totalSeconds = Math.floor(difference / 1000);

    const days = Math.floor(totalSeconds / 86400);
    const hours = Math.floor((totalSeconds % 86400) / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;

    document.getElementById("days").textContent = days;
    document.getElementById("hours").textContent =
        String(hours).padStart(2, "0");
    document.getElementById("minutes").textContent =
        String(minutes).padStart(2, "0");
    document.getElementById("seconds").textContent =
        String(seconds).padStart(2, "0");
}

updateCounter();
setInterval(updateCounter, 1000);

// Находим кнопку выбора фотографий
const photoInput = document.getElementById("photoInput");
const gallery = document.getElementById("gallery");

// Открываем хранилище фотографий
const request = indexedDB.open("LoveGallery", 1);

let db;

request.onupgradeneeded = function(event) {
    db = event.target.result;

    db.createObjectStore("photos", {
        keyPath: "id",
        autoIncrement: true
    });
};

request.onsuccess = function(event) {
    db = event.target.result;

    // Загружаем сохранённые фотографии
    loadPhotos();
};

request.onerror = function() {
    console.error("Не удалось открыть хранилище");
};

// Добавляем новые фотографии
photoInput.addEventListener("change", function() {

    for (const file of photoInput.files) {

        if (!file.type.startsWith("image/")) {
            continue;
        }

        const transaction = db.transaction("photos", "readwrite");
        const store = transaction.objectStore("photos");

        store.add({
            image: file
        });

        transaction.oncomplete = function() {
            loadPhotos();
        };
    }

    photoInput.value = "";
});

// Показываем сохранённые фотографии

function loadPhotos() {

    gallery.innerHTML = "";

    const transaction = db.transaction("photos", "readonly");
    const store = transaction.objectStore("photos");

    const request = store.getAll();

    request.onsuccess = function() {

        request.result.forEach(function(photo) {

            // Создаём карточку
            const card = document.createElement("div");
            card.className = "photo-card";

            // Создаём изображение
            const img = document.createElement("img");
            img.src = URL.createObjectURL(photo.image);

            // Открываем фотографию при нажатии
            img.addEventListener("click", function() {
                openPhoto(img.src);
            });

            // Добавляем фотографию в карточку
            card.appendChild(img);

            // Добавляем карточку в галерею
            gallery.appendChild(card);
        });
    };
}


const photoModal = document.getElementById("photoModal");
const modalImage = document.getElementById("modalImage");
const closeModal = document.getElementById("closeModal");

// Открываем фотографию
function openPhoto(imageURL) {
    modalImage.src = imageURL;
    photoModal.style.display = "flex";
}

// Закрываем фотографию
closeModal.addEventListener("click", function() {
    photoModal.style.display = "none";
    modalImage.src = "";
});

// Закрываем при нажатии на тёмный фон
photoModal.addEventListener("click", function(event) {
    if (event.target === photoModal) {
        photoModal.style.display = "none";
        modalImage.src = "";
    }
});

const canvas = document.getElementById("stars");
const ctx = canvas.getContext("2d");

// Подгоняем Canvas под размер экрана
function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}

resizeCanvas();

window.addEventListener("resize", resizeCanvas);

// Положение курсора или пальца — объявляем ДО запуска анимации!
const starPointer = {
    x: -1000,
    y: -1000,
    active: false,
    pressed: false
};

// Создаём звёзды
const stars = [];

// Массив наших космических волн
const waves = [];


for (let i = 0; i < 150; i++) {
    stars.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        radius: Math.random() * 2,
        speed: Math.random() * 0.5 + 0.1
    });
}

// Рисуем и двигаем звёзды
function animateStars() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    stars.forEach(function(star) {
        ctx.beginPath();

        ctx.arc(
            star.x,
            star.y,
            star.radius,
            0,
            Math.PI * 2
        );

        ctx.fillStyle = "#c77aff";
        ctx.shadowBlur = 10;
        ctx.shadowColor = "#b45cff";

        ctx.fill();

        // Обычное движение звезды
        star.y += star.speed;

        // Взаимодействие с курсором (один блок вместо двух)
        if (starPointer.active) {

            const dx = starPointer.x - star.x;
            const dy = starPointer.y - star.y;

            const distance = Math.sqrt(dx * dx + dy * dy);

            // Радиус взаимодействия
            if (distance < 140 && distance > 0) {

                const force = (1 - distance / 140) * 1.0;

                // При нажатии звёзды отталкиваются
                const direction = starPointer.pressed ? -10 : 10;

                star.x += (dx / distance) * force * direction;
                star.y += (dy / distance) * force * direction;
            }
        }

        if (star.y > canvas.height) {
            star.y = 0;
            star.x = Math.random() * canvas.width;
        }
    });

    // Рисуем космические волны
    for (let i = waves.length - 1; i >= 0; i--) {

        const wave = waves[i];
// Частицы космического взрыва
const particles = [];
        // Начинаем рисовать круг
        ctx.beginPath();

        ctx.arc(
            wave.x,
            wave.y,
            wave.radius,
            0,
            Math.PI * 2
        );

        // Настраиваем фиолетовое свечение
        ctx.strokeStyle = `rgba(199, 122, 255, ${wave.opacity})`;
        ctx.lineWidth = 3;
        ctx.shadowBlur = 25;
        ctx.shadowColor = "#b45cff";

        // Рисуем контур
        ctx.stroke();

        // Увеличиваем волну
        wave.radius += 3;

        // Постепенно делаем прозрачной
        wave.opacity -= 0.015;

        // Удаляем невидимую волну
        if (wave.opacity <= 0) {
            waves.splice(i, 1);
        }
    }

    requestAnimationFrame(animateStars);
}

animateStars();

// Следим за движением мыши и пальца
window.addEventListener("pointermove", function(event) {
    starPointer.x = event.clientX;
    starPointer.y = event.clientY;
    starPointer.active = true;
});

// Когда курсор уходит с окна
window.addEventListener("blur", function() {
    starPointer.active = false;
});

// Отслеживаем нажатие
window.addEventListener("pointerdown", function() {
    starPointer.pressed = true;
});

window.addEventListener("pointerup", function() {
    starPointer.pressed = false;
});

// Создание волны при нажатии
window.addEventListener("pointerdown", function(event) {

    waves.push({
        x: event.clientX,
        y: event.clientY,
        radius: 0,
        opacity: 1
    });

    // Создаём 25 частиц при нажатии
    for (let i = 0; i < 25; i++) {
        const angle = Math.random() * Math.PI * 2;
        const speed = Math.random() * 4 + 1;

        particles.push({
            x: event.clientX,
            y: event.clientY,
            vx: Math.cos(angle) * speed,
            vy: Math.sin(angle) * speed,
            radius: Math.random() * 3 + 1,
            opacity: 1
        });
    }
});



