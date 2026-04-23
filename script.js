// Настройка авторов
const creatorNames = [
    "Keepitreal", "DigiLab", "GravityOne", "Juanie", "BlueWhale", "Mr Fox",
    "Shroomie", "Robotica", "RustyRobot", "Animakid", "Dotgu", "Ghiblier"
];

const container = document.getElementById('creatorsContainer');
const roboApiUrl = "https://robohash.org/";

if (container) {
    creatorNames.forEach((name, index) => {
        const card = document.createElement('div');
        card.className = 'creator-card';
        // set=set4 делает их котиками, set=set1 делает их роботами. 
        // Добавляем случайный параметр cache, чтобы не кэшировались одинаковые
        const avaUrl = `${roboApiUrl}${name}.png?set=set4&size=100x100&cache=${Date.now()}`;

        card.innerHTML = `
            <span class="rank">${index + 1}</span>
            <img src="${avaUrl}" alt="${name} Avatar">
            <h4>${name}</h4>
            <p>Total Sales: <span style="color:white; font-family:'Space Mono'">34.53 ETH</span></p>
        `;
        container.appendChild(card);
    });
}

// Настройка динамических NFT картинок через Unsplash
const unsplashApiUrl = "https://source.unsplash.com/random/";

// Генерирует уникальную ссылку для Unsplash, добавляя случайный параметр
function getRandomUnsplashUrl(width, height, query) {
    const timestamp = Date.now();
    const randomSuffix = Math.random().toString(36).substring(7); // Случайная строка
    return `${unsplashApiUrl}${width}x${height}/?${query}&cache=${timestamp}-${randomSuffix}`;
}

// 1. Главная картинка в Hero
const heroImg = document.getElementById('heroMainImg');
const heroAuthor = document.getElementById('heroAuthor');
if (heroImg) {
    heroImg.style.backgroundImage = `url(${getRandomUnsplashUrl(450, 350, 'space,fantasy,ai')})`;
}
if (heroAuthor) {
    heroAuthor.innerHTML = `<img src="${roboApiUrl}Animakid.png?set=set4&size=40x40" class="ava"> Animakid`;
}

// 2. Картинки в коллекциях Trending
const collectionImgs = document.querySelectorAll('.dynamic-collection-img');
const collectionThemes = ['ai,monster', 'ai,art', 'fractal,color', 'ai,art,cyberpunk'];

collectionImgs.forEach((img, index) => {
    // Каждой картинке даем свою тему из списка (зацикливаем, если картинок больше)
    const theme = collectionThemes[index % collectionThemes.length];

    if (img.classList.contains('sub')) {
        img.style.backgroundImage = `url(${getRandomUnsplashUrl(150, 100, theme)})`;
    } else {
        img.style.backgroundImage = `url(${getRandomUnsplashUrl(330, 300, theme)})`;
    }
});

// 3. Картинки для фона категорий
const catBgImgs = document.querySelectorAll('.dynamic-cat-bg');
const catThemes = ['canvas,portrait,texture', 'vinyl,record,stage', 'camera,landscape', 'basketball,court'];

catBgImgs.forEach((bg, index) => {
    const theme = catThemes[index % catThemes.length];
    bg.style.backgroundImage = `url(${getRandomUnsplashUrl(400, 300, theme)})`;
});

// 4. Картинка для большого баннера аукциона
const banner = document.getElementById('auctionBanner');
if (banner) {
    banner.style.backgroundImage = `url(${getRandomUnsplashUrl(1200, 600, 'fractal,ai,psychedelic')})`;
}

// Таймер (без изменений, просто чтобы работал)
function updateTimer() {
    const h = document.getElementById('h');
    const m = document.getElementById('m');
    const s = document.getElementById('s');

    if (!h || !m || !s) return;

    let seconds = 59;
    let minutes = 59;
    let hours = 59;

    setInterval(() => {
        seconds--;
        if (seconds < 0) {
            seconds = 59;
            minutes--;
        }
        if (minutes < 0) {
            minutes = 59;
            hours--;
        }

        h.innerText = hours.toString().padStart(2, '0');
        m.innerText = minutes.toString().padStart(2, '0');
        s.innerText = seconds.toString().padStart(2, '0');
    }, 1000);
}

updateTimer();

console.log("Living demo project initialized. Dynamic images applied.");