function changeColor() {
    const colors = ["#4b79a1", "#6a3093", "#008080", "#b33939", "#0a3d62"];
    const randomColor = colors[Math.floor(Math.random() * colors.length)];

    document.querySelector("header").style.background = randomColor;
    document.querySelectorAll("h2").forEach(h => h.style.color = randomColor);
}

// Fade-in on scroll
const elements = document.querySelectorAll('.fade-in');

function showOnScroll() {
    elements.forEach(el => {
        const rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight - 100) {
            el.classList.add('visible');
        }
    });
}

window.addEventListener('scroll', showOnScroll);
showOnScroll(); // for elements already in view
