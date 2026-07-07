// Open Website and trigger actions
function openSite() {
    const intro = document.getElementById("intro");
    intro.style.opacity = "0";
    setTimeout(() => {
        intro.style.display = "none";
    }, 500);

    // Play Music
    document.getElementById("bgMusic").play();

    // Start typing effect
    typeEffect();

    // Smoothly reveal layout blocks as she scrolls
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("show");
            }
        });
    }, { threshold: 0.1 });

    document.querySelectorAll(".hidden").forEach(el => {
        observer.observe(el);
    });
}

/* TYPING TEXT EFFECT */
const text = "Happy 23rd Birthday Par, Ko Ko's A Tay Lay❤️ You are my happiness, my peace, and my forever. I love you so much. You are my forever and always ❤️";
let i = 0;

function typeEffect() {
    if (i < text.length) {
        document.getElementById("typeText").innerHTML += text.charAt(i);
        i++;
        setTimeout(typeEffect, 50);
    }
}

/* LIVE COUNTDOWN / UP JOURNEY COUNTER */
// JavaScript ရဲ့ Month သည် 0 မှစသဖြင့် February အတွက် 1 ဟု ထည့်ရပါမည်။
// 2026/2/1 16:18:58
const startDate = new Date(2026, 1, 1, 16, 18, 58); 

function updateCounter() {
    let now = new Date();
    
    // အကယ်၍ လက်ရှိအချိန်က သတ်မှတ်ရက်စွဲထက် စောနေသေးပါက (မဖြစ်နိုင်သော်လည်း Guard ထားခြင်း)
    if (now < startDate) return;

    let years = now.getFullYear() - startDate.getFullYear();
    let months = now.getMonth() - startDate.getMonth();
    let days = now.getDate() - startDate.getDate();
    
    let hours = now.getHours() - startDate.getHours();
    let minutes = now.getMinutes() - startDate.getMinutes();
    let seconds = now.getSeconds() - startDate.getSeconds();

    // စက္ကန့်ညှိခြင်း
    if (seconds < 0) {
        seconds += 60;
        minutes--;
    }
    // မိနစ်ညှိခြင်း
    if (minutes < 0) {
        minutes += 60;
        hours--;
    }
    // နာရီညှိခြင်း
    if (hours < 0) {
        hours += 24;
        days--;
    }
    // ရက်ညှိခြင်း
    if (days < 0) {
        // ပြီးခဲ့သည့်လ၏ စုစုပေါင်းရက်ကို ရှာရန်
        let previousMonth = new Date(now.getFullYear(), now.getMonth(), 0).getDate();
        days += previousMonth;
        months--;
    }
    // လညှိခြင်း
    if (months < 0) {
        months += 12;
        years--;
    }

    // HTML ထဲသို့ Data များ ထည့်သွင်းခြင်း
    document.getElementById("years").innerText = years;
    document.getElementById("months").innerText = months;
    document.getElementById("days").innerText = days;
    document.getElementById("hours").innerText = hours;
    document.getElementById("minutes").innerText = minutes;
    document.getElementById("seconds").innerText = seconds;
}

// 1 စက္ကန့်လျှင် တစ်ကြိမ် Update လုပ်ရန်
setInterval(updateCounter, 1000);
updateCounter(); // Run instantly once

/* AUDIO CONTROLLER */
function toggleMusic() {
    let music = document.getElementById("bgMusic");
    if (music.paused) {
        music.play();
    } else {
        music.pause();
    }
}

/* SHOW LOVE MODAL */
function showLove() {
    document.getElementById("loveModal").style.display = "block";
    startFireworks();
}

function closeModal() {
    document.getElementById("loveModal").style.display = "none";
}

/* SPARKLING FIREWORKS ENGINE */
function startFireworks() {
    let canvas = document.getElementById("fireworks");
    let ctx = canvas.getContext("2d");

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    window.addEventListener('resize', () => {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    });

    setInterval(() => {
        ctx.fillStyle = "rgba(255, 241, 245, 0.15)"; // Matches your soft background
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        // Randomly burst soft romantic neon colored sparks
        const colors = ["#ff4b6e", "#ff758c", "#ffb3c1", "#ffcad4", "#ff8fa3"];
        ctx.fillStyle = colors[Math.floor(Math.random() * colors.length)];

        ctx.beginPath();
        ctx.arc(Math.random() * canvas.width, Math.random() * canvas.height, Math.random() * 4 + 1, 0, Math.PI * 2);
        ctx.fill();
    }, 60);
}
