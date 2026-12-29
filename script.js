const navLinks = document.querySelectorAll('#top_row ul li a');
const navBar = document.getElementById('nav_bar');
const topBtn = document.getElementById('top_btn');

// Active Nav Link Highlight on Click
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        navLinks.forEach(item => item.classList.remove('active'));
        link.classList.add('active');
    });
});

// Sticky Navbar Fade-In & Scroll-to-Top Button Visibility
window.addEventListener('scroll', () => {
    if (window.scrollY > 120) {
        navBar.classList.add('fade_in');
        topBtn.classList.add('show');
    } else {
        navBar.classList.remove('fade_in');
        topBtn.classList.remove('show');
    }
});

// Smooth Scroll to Top
if (topBtn) {
    topBtn.addEventListener('click', (e) => {
        e.preventDefault();
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

// Scroll Reveal Animations (Entry + Smooth Exit without Vibration)
const revealElements = document.querySelectorAll('.reveal, .reveal_right');

const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        } else if (entry.boundingClientRect.top > 0) {
            entry.target.classList.remove('visible');
        }
    });
}, {
    threshold: 0.12
});

revealElements.forEach(el => revealObserver.observe(el));

// Proficiency Progress Bars Scroll Animation
const profSection = document.getElementById('proficiency');
const profBars = document.querySelectorAll('.prof_fill');

if (profSection && profBars.length > 0) {
    const profObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                profBars.forEach((bar) => {
                    bar.style.width = bar.getAttribute('data-width');
                });
            } else if (entry.boundingClientRect.top > 0) {
                profBars.forEach((bar) => {
                    bar.style.width = '0%';
                });
            }
        });
    }, {
        threshold: 0.2
    });

    profObserver.observe(profSection);
}

// About Page Sidebar ScrollSpy
const aboutBlocks = document.querySelectorAll('.about_block');
const sideLinks = document.querySelectorAll('.side_link');

if (aboutBlocks.length > 0 && sideLinks.length > 0) {
    const spyObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                const currentId = entry.target.getAttribute('id');
                sideLinks.forEach((link) => {
                    link.classList.toggle('active', link.getAttribute('href') === `#${currentId}`);
                });
            }
        });
    }, {
        rootMargin: '-30% 0px -55% 0px'
    });

    aboutBlocks.forEach((section) => spyObserver.observe(section));
}

// Contact Page: Copy Email Button
const copyEmailBtn = document.getElementById('copy_email_btn');
const myEmail = document.getElementById('my_email');

if (copyEmailBtn && myEmail) {
    copyEmailBtn.addEventListener('click', () => {
        navigator.clipboard.writeText(myEmail.textContent.trim()).then(() => {
            copyEmailBtn.textContent = 'Copied!';
            setTimeout(() => {
                copyEmailBtn.textContent = 'Copy';
            }, 2000);
        });
    });
}

// Contact Page: Form Submission Handler
const contactForm = document.getElementById('contact_form');
const formStatus = document.getElementById('form_status');

if (contactForm && formStatus) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        formStatus.textContent = 'Thanks for reaching out! Your message has been sent.';
        contactForm.reset();
        setTimeout(() => {
            formStatus.textContent = '';
        }, 4000);
    });
}

