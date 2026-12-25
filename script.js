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

const revealElements = document.querySelectorAll('.reveal');

const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry, index) => {
        if (entry.isIntersecting) {
            setTimeout(() => {
                entry.target.classList.add('visible');
            }, index * 100);
            observer.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.15
});

revealElements.forEach(el => revealObserver.observe(el));