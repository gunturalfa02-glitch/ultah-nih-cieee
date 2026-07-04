// ===============================
// ELEMENT
// ===============================

const openBtn = document.getElementById("openBtn");
const nextBtn = document.getElementById("nextBtn");
const endingBtn = document.getElementById("endingBtn");

const welcome = document.getElementById("welcome");
const letterPage = document.getElementById("letterPage");
const galleryPage = document.getElementById("galleryPage");
const endingPage = document.getElementById("endingPage");

const typingText = document.getElementById("typingText");

const music = document.getElementById("bgMusic");

// ===============================
// UCAPAN
// ===============================

const message = `Halo Alya Qonitah yang hari ini lagi senyum-senyum sendiri nungguin kado! Selamat ulang tahun ya! 🥳

Berdasarkan hasil pantauan kalender, hari ini usiamu resmi bertambah. Coba ngaca sana, itu kerutan di ujung mata udah mulai menyaingi garis khatulistiwa belum? Inget ya, umur udah nambah, tolong jangan cuma angkanya doang yang naik, tapi jam tidurnya juga. Udah masuk fase gampang masuk angin kan? Nanti kado dariku isinya minyak angin cap kapak sama koyo cabe aja ya, biar encokmu mereda tiap habis jalan jauh.

Di hari yang spesial ini, aku juga mau ngucapin terima kasih sebesar-besarnya. Makasih udah bertahan sama aku yang kadang moody-an ini. Jujur aja, kadang aku mikir kamu ini aslinya manusia atau siluman sabar. Kalau kesabaran ngadepin aku bisa diuangkan, kamu pasti udah masuk majalah Forbes jadi orang terkaya di dunia sekarang.

Ngomong-ngomong soal kado... Aku sempet bingung banget mau ngasih apa. Mau ngasih barang mewah, dompetku langsung teriak minta tolong. Mau ngasih kejutan romantis ala drakor, takutnya kita malah diketawain temen-temenmu karena cringe.

Jadi, setelah perenungan panjang, aku memutuskan untuk ngasih kamu hal yang paling berharga dan tak ternilai harganya di dunia ini:

❤️ Kehadiranku seutuhnya di hidupmu ❤️

(Ea... ngeles aja hadiahnya nyusul sayy 😆)

Semoga di umur yang baru ini kamu makin sukses, rezekinya makin lancar (biar bisa makan seblak terus 🌶️), sehat selalu, dan yang pasti makin cantikkkkk.

Selamat menetas Sayyyy 🥳

Jangan lupa hembuskan napas perlahan waktu niup lilin nanti, jangan sampai nyembur kuah seblak 🤣

LOVE YOU SEKEBON ❤️`;

// ===============================
// EFEK MENGETIK
// ===============================

let index = 0;

function typeWriter() {

    if (index < message.length) {

        typingText.innerHTML += message.charAt(index);

        index++;

        setTimeout(typeWriter, 28);

    }

}

// ===============================
// TOMBOL BUKA
// ===============================

openBtn.addEventListener("click", () => {

    welcome.classList.remove("active");

    letterPage.classList.add("active");

    music.play();

    typeWriter();

});

// ===============================
// TOMBOL LANJUT
// ===============================

nextBtn.addEventListener("click", () => {

    letterPage.classList.remove("active");

    galleryPage.classList.add("active");

});

// ===============================
// TOMBOL AKHIR
// ===============================

endingBtn.addEventListener("click", () => {

    galleryPage.classList.remove("active");

    endingPage.classList.add("active");

});

// ===============================
// SLIDESHOW FOTO
// ===============================

const slides = document.querySelectorAll(".slide");

let currentSlide = 0;

function showSlide(index) {

    slides.forEach(slide => {
        slide.classList.remove("active");
    });

    slides[index].classList.add("active");

}

function nextSlide() {

    currentSlide++;

    if(currentSlide >= slides.length){
        currentSlide = 0;
    }

    showSlide(currentSlide);

}

setInterval(nextSlide,3000);

// ===============================
// HUJAN HATI
// ===============================

const heartsContainer = document.querySelector(".hearts");

function createHeart(){

    const heart = document.createElement("span");

    heart.innerHTML = [
        "💖",
        "💕",
        "💗",
        "💝",
        "💘",
        "❤️"
    ][Math.floor(Math.random()*6)];

    heart.style.left = Math.random()*100+"vw";

    heart.style.fontSize =
    (20+Math.random()*30)+"px";

    heart.style.animationDuration =
    (5+Math.random()*6)+"s";

    heartsContainer.appendChild(heart);

    setTimeout(()=>{
        heart.remove();
    },11000);

}

setInterval(createHeart,350);

// ===============================
// CONFETTI
// ===============================

const confettiContainer =
document.getElementById("confetti");

function launchConfetti(){

    for(let i=0;i<180;i++){

        const confetti =
        document.createElement("div");

        confetti.style.position="fixed";

        confetti.style.left=
        Math.random()*100+"vw";

        confetti.style.top="-20px";

        confetti.style.width="8px";

        confetti.style.height="14px";

        confetti.style.borderRadius="3px";

        const colors=[
            "#ff4fa2",
            "#ffd93d",
            "#7bed9f",
            "#70a1ff",
            "#ffffff",
            "#ff6b81",
            "#e056fd"
        ];

        confetti.style.background=
        colors[Math.floor(Math.random()*colors.length)];

        confetti.style.opacity=".9";

        confetti.style.transform=
        `rotate(${Math.random()*360}deg)`;

        confetti.style.transition=
        `all ${3+Math.random()*2}s linear`;

        confettiContainer.appendChild(confetti);

        setTimeout(()=>{

            confetti.style.top="110vh";

            confetti.style.left=
            (Math.random()*100)+"vw";

            confetti.style.transform=
            `rotate(${720+Math.random()*360}deg)`;

        },20);

        setTimeout(()=>{

            confetti.remove();

        },5500);

    }

}

// ===============================
// CONFETTI SAAT MASUK SURAT
// ===============================

openBtn.addEventListener("click",()=>{

    launchConfetti();

});

// ===============================
// CONFETTI SAAT GALERI
// ===============================

nextBtn.addEventListener("click",()=>{

    launchConfetti();

});

// ===============================
// CONFETTI SAAT ENDING
// ===============================

endingBtn.addEventListener("click",()=>{

    launchConfetti();

});

// ===============================
// EFEK ZOOM FOTO
// ===============================

slides.forEach(slide=>{

    slide.style.transition="1s";

});

setInterval(()=>{

    const active=document.querySelector(".slide.active");

    if(active){

        active.animate([

            {
                transform:"scale(1)"
            },

            {
                transform:"scale(1.08)"
            }

        ],{

            duration:3000,
            fill:"forwards"

        });

    }

},3000);

// ===================================
// FIREWORK PREMIUM
// ===================================

const canvas = document.getElementById("fireworks");
const ctx = canvas.getContext("2d");

function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}

resizeCanvas();
window.addEventListener("resize", resizeCanvas);

let particles = [];

class Particle {

    constructor(x, y, color) {
        this.x = x;
        this.y = y;

        this.color = color;

        this.radius = Math.random() * 3 + 2;

        this.speedX = (Math.random() - 0.5) * 10;

        this.speedY = (Math.random() - 0.5) * 10;

        this.alpha = 1;
    }

    update() {

        this.x += this.speedX;

        this.y += this.speedY;

        this.speedY += 0.05;

        this.alpha -= 0.01;
    }

    draw() {

        ctx.save();

        ctx.globalAlpha = this.alpha;

        ctx.beginPath();

        ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);

        ctx.fillStyle = this.color;

        ctx.fill();

        ctx.restore();

    }

}

function createFirework() {

    const x = Math.random() * canvas.width;

    const y = Math.random() * canvas.height / 2;

    const colors = [

        "#ff4fa2",
        "#ffdd59",
        "#70a1ff",
        "#7bed9f",
        "#ffffff",
        "#ff6b81",
        "#e056fd"

    ];

    const color = colors[Math.floor(Math.random() * colors.length)];

    for (let i = 0; i < 80; i++) {

        particles.push(new Particle(x, y, color));

    }

}

function animateFirework() {

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    particles.forEach((particle, index) => {

        particle.update();

        particle.draw();

        if (particle.alpha <= 0) {

            particles.splice(index, 1);

        }

    });

    requestAnimationFrame(animateFirework);

}

animateFirework();

setInterval(createFirework, 1500);

// ===================================
// PELUK VIRTUAL ❤️
// ===================================

function heartExplosion() {

    for (let i = 0; i < 80; i++) {

        createHeart();

    }

    launchConfetti();

    createFirework();

}

endingBtn.addEventListener("click", () => {

    heartExplosion();

});

// ===================================
// PESAN TERAKHIR
// ===================================

setTimeout(() => {

    console.log("Happy Birthday Alya ❤️");

}, 1000);