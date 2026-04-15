const section = document.querySelectorAll('section');
const linkNav = document.querySelectorAll('.navigation a');
const header = document.querySelector('header');
const menulcon = document.querySelector('#menu_burger');
const nav = document.querySelector('.navigation');

const burgerActive = () => {
    menulcon.classList.toggle('bx-x');
    nav.classList.toggle('active');
}

const scrollActive = () => {
    section.forEach(section => {
        let top = window.scrollY;
        let offset = section.offsetTop - 150;
        let height = section.offsetHeight;
        let id = section.getAttribute('id');

        if (top >= offset && top < offset + height) {
            linkNav.forEach(links => {
                links.classList.remove('active');
            });
            let activeLink = document.querySelector('.navigation a[href="#' + id + '"]');
            if (activeLink) activeLink.classList.add('active');
        }
    });
}

const typed = new Typed('.multipe', {
    strings: ["Web developeuse", "Web developeuse", "Web developeuse"],
    typeSpeed: 100,
    backSpeed: 100,
    backDelay: 1000,
    loop: true
});

menulcon.addEventListener('click', burgerActive);
window.addEventListener('scroll', scrollActive);


// ✨ Effet curseur brillant
const canvas = document.createElement('canvas');
canvas.style.cssText = `
    position: fixed;
    top: 0;
    left: 0;
    pointer-events: none;
    z-index: 9999;
`;
document.body.appendChild(canvas);
const ctx = canvas.getContext('2d');

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

window.addEventListener('resize', () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
});

let particles = [];

window.addEventListener('mousemove', (e) => {
    for (let i = 0; i < 5; i++) {
        particles.push({
            x: e.clientX,
            y: e.clientY,
            size: Math.random() * 6 + 1,
            speedX: (Math.random() - 0.5) * 3,
            speedY: (Math.random() - 0.5) * 3,
            opacity: 1,
            color: Math.random() > 0.5 ? '255, 105, 180' : '255, 255, 255'
        });
    }
});

function animateParticles() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    particles.forEach((p, index) => {
        p.x += p.speedX;
        p.y += p.speedY;
        p.opacity -= 0.03;
        p.size *= 0.97;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${p.color}, ${p.opacity})`;
        ctx.shadowBlur = 10;
        ctx.shadowColor = `rgba(${p.color}, ${p.opacity})`;
        ctx.fill();

        if (p.opacity <= 0) particles.splice(index, 1);
    });

    requestAnimationFrame(animateParticles);
}

animateParticles();

