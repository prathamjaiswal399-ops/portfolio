const navLinks = document.querySelectorAll('#top_row ul li a');

        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                navLinks.forEach(item => item.classList.remove('active'));
                link.classList.add('active');
            });
        });
const navBar = document.getElementById('nav_bar');

window.addEventListener('scroll', () => {
    if (window.scrollY > 60) {
        navBar.classList.add('sticky');
    } else {
        navBar.classList.remove('sticky');
    }
});