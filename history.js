// Находим все чекпоинты
const checkpoints = document.querySelectorAll(".checkpoint");

// Находим элементы всплывающего окна
const eventModal = document.getElementById("eventModal");
const eventTitle = document.getElementById("eventTitle");
const eventText = document.getElementById("eventText");
const closeEvent = document.getElementById("closeEvent");
// Находим изображение во всплывающем окне
const eventImage = document.getElementById("eventImage");
// Данные наших событий
const events = [
    {
        title: "Начало нашей истории ❤️",
        text: "6 января 2025 года. День, когда мы стали парой."
    },
   {
    title: "Были хорошие моменты ❤️",
    text: "Были хорошие моменты"
},
    {
    title: "Когда я чуть тебя не потерял…",
    text: "Были и ужасные моменты"
},
    {
    title: "Но мы со всем справились ❤️",
    text: "Но мы со всем справились"
}
];
// Запускаем анимацию фотографии
function animateMemory() {
    let animationStarted = false;

    function startAnimation() {
        if (animationStarted) return;

        animationStarted = true;

        eventImage.classList.remove("memory-animate");

        void eventImage.offsetWidth;

        eventImage.classList.add("memory-animate");
    }

    eventImage.onload = startAnimation;

    if (eventImage.complete && eventImage.naturalWidth > 0) {
        startAnimation();
    }
}
// Открываем событие при нажатии
checkpoints.forEach(function(checkpoint, index) {

    checkpoint.addEventListener("click", function() {
if (index === 0) {
    eventImage.src = "first-memory.jpg";
    eventImage.style.display = "block";
} else if (index === 1) {
    eventImage.src = "second-memory.jpg";
    eventImage.style.display = "block";
} else if (index === 2) {
    eventImage.src = "third-memory.png";
    eventImage.style.display = "block";
} else if (index === 3) {
    eventImage.src = "fourth-memory.jpg";
    eventImage.style.display = "block";
}
 else {
    eventImage.style.display = "none";
}
eventTitle.textContent = events[index].title;
eventText.textContent = events[index].text;

// Сначала показываем окно
eventModal.style.display = "flex";
animateMemory();
if (eventImage.complete && eventImage.naturalWidth > 0) {
    animateMemory();
} else {
    eventImage.onload = animateMemory;
}

});

});

// Закрываем окно
closeEvent.addEventListener("click", function() {
    eventModal.style.display = "none";
});

// Закрываем окно при нажатии на затемнённый фон
eventModal.addEventListener("click", function(event) {

    if (event.target === eventModal) {
        eventModal.style.display = "none";
    }

});
// Находим космический холст
const canvas = document.getElementById("stars");
const ctx = canvas.getContext("2d");
 // Отслеживаем движение мыши
let mouseX = 0;
let mouseY = 0;

window.addEventListener("mousemove", function(event) {
    mouseX = (event.clientX / window.innerWidth - 0.5) * 2;
    mouseY = (event.clientY / window.innerHeight - 0.5) * 2;
});
// Массив наших звёзд
let stars = [];

// Настраиваем размер холста
function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}

// Создаём звёзды
function createStars() {
    stars = [];

    for (let i = 0; i < 150; i++) {
        stars.push({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height,
            radius: Math.random() * 1.5,
            opacity: Math.random(),
            speed: Math.random() * 0.02 + 0.005
        });
    }
}

// Рисуем звёзды
function drawStars() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    stars.forEach(function(star) {
        star.opacity += star.speed;

        if (star.opacity > 1 || star.opacity < 0.2) {
            star.speed *= -1;
        }

        ctx.beginPath();
        // Смещение звезды вслед за мышью
const offsetX = mouseX * star.radius * 8;
const offsetY = mouseY * star.radius * 8;

ctx.arc(
    star.x + offsetX,
    star.y + offsetY,
    star.radius,
    0,
    Math.PI * 2
);

        ctx.fillStyle = `rgba(255, 255, 255, ${star.opacity})`;
        ctx.fill();
    });

    requestAnimationFrame(drawStars);
}
// Создаём падающую звезду
function createShootingStar() {
    const x = Math.random() * canvas.width;
    const y = Math.random() * canvas.height;

    let positionX = x;
    let positionY = y;

    const length = 100;
    const speed = 8;

    function animate() {
        ctx.beginPath();

        ctx.moveTo(positionX, positionY);
        ctx.lineTo(positionX + length, positionY - length / 2);

        ctx.strokeStyle = "rgba(255, 255, 255, 0.8)";
        ctx.lineWidth = 2;
        ctx.shadowBlur = 10;
        ctx.shadowColor = "white";

        ctx.stroke();
        ctx.shadowBlur = 0;

        positionX -= speed;
        positionY += speed / 2;

        if (positionX < canvas.width + length) {
            requestAnimationFrame(animate);
        }
    }

    animate();
}

// Периодически запускаем падающие звёзды
setInterval(createShootingStar, 400);
// Запускаем космос
resizeCanvas();
createStars();
drawStars();

window.addEventListener("resize", function() {
    resizeCanvas();
    createStars();
   
});