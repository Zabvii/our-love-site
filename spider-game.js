
// Находим элементы игры
const spider = document.querySelector(".spider-enemy");
const message = document.getElementById("gameMessage");
const spiderHealth = document.getElementById("spiderHealth");
const player = document.querySelector(".player");
const dodgeButton = document.getElementById("dodgeButton");
const attackButton = document.getElementById("attackButton");
const secretNote = document.getElementById("secretNote");
let isDodging = false;
let canDodge = false;
let hasDodged = false;
// Здоровье паука
let health = 100;

// Состояние игры
let isAttacking = false;

// Функция подготовки атаки

function spiderAttack() {
    if (isAttacking || health <= 0) return;

    isAttacking = true;
    canDodge = true;
    hasDodged = false;

    message.textContent = "Паук готовится атаковать! Уклоняйся!";

    spider.classList.add("warning");

    setTimeout(function() {
        canDodge = false;
        spider.classList.remove("warning");
        spider.classList.add("attacking");

        if (hasDodged) {
            message.textContent = "Паук промахнулся! Отличное уклонение!";
        } else {
            message.textContent = "Паук попал! Не успел увернуться!";
        }

        setTimeout(function() {
            spider.classList.remove("attacking");
            isAttacking = false;
        }, 450);

    }, 1200);
}

// Паук начинает атаковать каждые 4 секунды
setInterval(function() {
    spiderAttack();
}, 400);

// Уклонение рыцаря

function dodge() {
    if (!canDodge || isDodging || health <= 0) return;

    isDodging = true;
    hasDodged = true;

    player.classList.add("dodging");

    message.textContent = "Ты уклонился от атаки!";

    setTimeout(function() {
        player.classList.remove("dodging");
        isDodging = false;
    }, 550);
}

// Нажатие на кнопку
dodgeButton.addEventListener("click", dodge);
// Атака рыцаря
function attack() {
    if (!hasDodged || health <= 0) {
        
        message.textContent = "Сначала уклонись от атаки паука!";
        return;
    }

    health -= 20;

    if (health < 0) {
        health = 0;
    }

    spiderHealth.style.width = health + "%";

    message.textContent = "Ты ударил паука! Его здоровье: " + health + "%";

    hasDodged = false;
    // Проверяем, побеждён ли паук
if (health <= 0) {
    createMagicExplosion();
    message.textContent = "Ты победил паука! 💜";

   spider.style.transition = "all 1.2s ease";
spider.style.opacity = "0";
spider.style.transform = "scale(0) rotate(180deg)";
    setTimeout(function() {
        spider.style.display = "none";

secretNote.style.display = "flex";
secretNote.style.opacity = "0";
secretNote.style.transition = "opacity 1s ease";

        setTimeout(function() {
            secretNote.style.opacity = "1";
        }, 50);

    }, 1200);
}
}
attackButton.addEventListener("click", attack);
// Находим элементы тайного послания
const secretMessage = document.getElementById("secretMessage");
const closeMessage = document.getElementById("closeMessage");

// Открываем послание при нажатии на бумажку
secretNote.addEventListener("click", function() {
    secretMessage.style.display = "block";
});

// Закрываем послание
closeMessage.addEventListener("click", function() {
    secretMessage.style.display = "none";
});
// Создание магического взрыва
function createMagicExplosion() {
    const explosion = document.getElementById("magicExplosion");

    // Создаём 50 частиц
    for (let i = 0; i < 50; i++) {
        const particle = document.createElement("div");

        particle.classList.add("magic-particle");
// Случайный цвет частицы
const colors = [
    "#d8a4ff",
    "#a855f7",
    "#7c3aed",
    "#ffffff",
    "#e9d5ff"
];

const randomColor = colors[
    Math.floor(Math.random() * colors.length)
];

particle.style.background = randomColor;
particle.style.boxShadow = `
    0 0 8px ${randomColor},
    0 0 18px ${randomColor},
    0 0 30px ${randomColor}
`;
        // Случайное направление полёта
        const angle = Math.random() * Math.PI * 2;
        const distance = 80 + Math.random() * 180;

        const x = Math.cos(angle) * distance;
        const y = Math.sin(angle) * distance;

        particle.style.setProperty("--x", x + "px");
        particle.style.setProperty("--y", y + "px");

        // Разный размер частиц
        const size = 4 + Math.random() * 8;
        particle.style.width = size + "px";
        particle.style.height = size + "px";

        explosion.appendChild(particle);

        // Удаляем частицу после анимации
        setTimeout(function() {
            particle.remove();
        }, 1300);
    }
}
// Парящие магические частицы арены
function createArenaParticles() {
    const arena = document.querySelector(".game-arena");

    setInterval(function() {
        const particle = document.createElement("div");

        particle.classList.add("arena-particle");

        particle.style.left = Math.random() * 100 + "%";
        particle.style.bottom = "0px";

        const size = 3 + Math.random() * 5;

        particle.style.width = size + "px";
        particle.style.height = size + "px";

        arena.appendChild(particle);

        setTimeout(function() {
            particle.remove();
        }, 5000);
    }, 350);
}

createArenaParticles();