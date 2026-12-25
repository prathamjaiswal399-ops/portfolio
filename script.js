const navLinks = document.querySelectorAll('#top_row ul li a');
const navBar = document.getElementById('nav_bar');
const topBtn = document.getElementById('top_btn');

navLinks.forEach(link => {
    link.addEventListener('click', () => {
        navLinks.forEach(item => item.classList.remove('active'));
        link.classList.add('active');
    });
});

window.addEventListener('scroll', () => {
    if (window.scrollY > 120) {
        navBar.classList.add('fade_in');
        topBtn.classList.add('show');
    } else {
        navBar.classList.remove('fade_in');
        topBtn.classList.remove('show');
    }
});

topBtn.addEventListener('click', (e) => {
    e.preventDefault();
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

const revealElements = document.querySelectorAll('.reveal, .reveal_right');

const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        } else {
            entry.target.classList.remove('visible');
        }
    });
}, {
    threshold: 0.15
});

revealElements.forEach(el => revealObserver.observe(el));