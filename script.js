const navLinks = document.querySelectorAll('#top_row ul li a');
const navBar = document.getElementById('nav_bar');
const topBtn = document.getElementById('top_btn');

// Active nav link highlight on click
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        navLinks.forEach(item => item.classList.remove('active'));
        link.classList.add('active');
    });
});

// Sticky navbar fade-in & scroll-to-top button
window.addEventListener('scroll', () => {
    if (window.scrollY > 120) {
        if (navBar) navBar.classList.add('fade_in');
        if (topBtn) topBtn.classList.add('show');
    } else {
        if (navBar) navBar.classList.remove('fade_in');
        if (topBtn) topBtn.classList.remove('show');
    }
});

// Smooth scroll to top
if (topBtn) {
    topBtn.addEventListener('click', (e) => {
        e.preventDefault();
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

// Scroll reveal animations (entry + smooth exit without vibration)
const revealElements = document.querySelectorAll('.reveal, .reveal_right');

if (revealElements.length > 0) {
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
}

// About page: proficiency bars fill on scroll
const profSection = document.getElementById('proficiency');
const profBars = document.querySelectorAll('.prof_fill');

if (profSection && profBars.length > 0) {
    const profObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                profBars.forEach(bar => {
                    bar.style.width = bar.dataset.width;
                });
            } else if (entry.boundingClientRect.top > 0) {
                profBars.forEach(bar => {
                    bar.style.width = '0%';
                });
            }
        });
    }, {
        threshold: 0.2
    });

    profObserver.observe(profSection);
}

// About page: sidebar ScrollSpy
const aboutBlocks = document.querySelectorAll('.about_block');
const sideLinks = document.querySelectorAll('.side_link');

if (aboutBlocks.length > 0 && sideLinks.length > 0) {
    const spyObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                const currentId = entry.target.id;
                sideLinks.forEach(link => {
                    link.classList.toggle('active', link.getAttribute('href') === `#${currentId}`);
                });
            }
        });
    }, {
        rootMargin: '-30% 0px -55% 0px'
    });

    aboutBlocks.forEach(section => spyObserver.observe(section));
}

// Contact page: copy email button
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

// Contact page: form submit message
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
// Skills page: direct data (no skills.json needed) + hover preview + click lock
const hexGrid = document.getElementById('hex_grid');

if (hexGrid) {
    const hexes = hexGrid.querySelectorAll('.hex');
    const sType = document.getElementById('skill_type');
    const sName = document.getElementById('skill_name');
    const sDesc = document.getElementById('skill_desc');
    const sUsed = document.getElementById('skill_used');
    const sLevel = document.getElementById('skill_level');
    const sIcon = document.getElementById('skill_icon');
    const sPlaceholder = document.getElementById('skill_icon_placeholder');
    const sBtn = document.getElementById('detail_btn');

    const skills = {
        html: {
            name: 'HTML',
            type: 'Web Technology',
            level: 'CORE',
            desc: 'Semantic page structure, forms, and accessible markup for responsive multi-page websites.',
            used: ['Portfolio', 'WanderEase Tourism'],
            link: 'projects.html',
            linkText: 'View Projects'
        },
        css: {
            name: 'CSS',
            type: 'Web Technology',
            level: 'CORE',
            desc: 'Flexbox, Grid, custom themes, glassmorphism, and smooth hover or scroll transitions.',
            used: ['Portfolio', 'WanderEase Tourism'],
            link: 'projects.html',
            linkText: 'View Projects'
        },
        javascript: {
            name: 'JavaScript',
            type: 'Web Technology',
            level: 'CORE',
            desc: 'DOM handling, scroll observers, and interactive UI logic in vanilla JS.',
            used: ['Portfolio', 'WanderEase Tourism'],
            link: 'projects.html',
            linkText: 'View Projects'
        },
        json: {
            name: 'JSON',
            type: 'Data Format',
            level: 'CORE',
            desc: 'Organizing structured datasets cleanly so frontend pages can render data dynamically.',
            used: ['WanderEase Tourism', 'Portfolio'],
            link: 'projects.html',
            linkText: 'View Projects'
        },
        mysql: {
            name: 'MySQL',
            type: 'Database',
            level: 'WORKING',
            desc: 'Relational tables, CRUD queries, filtering, and basic join concepts.',
            used: ['Coursework', 'Database Labs'],
            link: '',
            linkText: ''
        },
        python: {
            name: 'Python',
            type: 'Programming Language',
            level: 'CORE',
            desc: 'Clean scripting, logic building, and MicroPython basics for IoT setups.',
            used: ['SERVONIX IoT', 'Scripting Practice'],
            link: 'https://github.com/prathamjaiswal399-ops/robo_inovators/tree/main',
            linkText: 'View SERVONIX Repo'
        },
        java: {
            name: 'Java',
            type: 'Programming Language',
            level: 'CORE',
            desc: 'Object-oriented programming, core logic building, and Data Structures & Algorithms.',
            used: ['DSA Practice', 'Coursework'],
            link: '',
            linkText: ''
        },
        cpp: {
            name: 'C++',
            type: 'Programming Language',
            level: 'CORE',
            desc: 'OOP fundamentals, problem solving, and microcontroller sketches for hardware builds.',
            used: ['SERVONIX IoT', 'Coursework'],
            link: 'https://github.com/prathamjaiswal399-ops/robo_inovators/tree/main',
            linkText: 'View SERVONIX Repo'
        },
        c: {
            name: 'C',
            type: 'Programming Language',
            level: 'WORKING',
            desc: 'Core programming fundamentals, pointers, memory concepts, and basic data structures.',
            used: ['Coursework', 'Logic Building'],
            link: '',
            linkText: ''
        },
        git: {
            name: 'Git',
            type: 'Version Control',
            level: 'CORE',
            desc: 'Tracking commits, branches, remotes, and clean project history from the terminal.',
            used: ['Portfolio', 'All GitHub Repos'],
            link: 'https://github.com/prathamjaiswal399-ops',
            linkText: 'Visit GitHub'
        },
        github: {
            name: 'GitHub',
            type: 'Developer Platform',
            level: 'CORE',
            desc: 'Hosting repositories, collaborating on code, and deploying static sites via Pages.',
            used: ['Portfolio', 'SERVONIX IoT'],
            link: 'https://github.com/prathamjaiswal399-ops',
            linkText: 'Visit GitHub'
        },
        arduino: {
            name: 'Arduino IDE',
            type: 'IoT & Embedded',
            level: 'WORKING',
            desc: 'Writing sketches, reading sensor data, and controlling multi-sensor hardware setups.',
            used: ['SERVONIX IoT', 'RoboXTech\'26'],
            link: 'https://github.com/prathamjaiswal399-ops/robo_inovators/tree/main',
            linkText: 'View SERVONIX Repo'
        },
        msoffice: {
            name: 'MS Office',
            type: 'Productivity & Data',
            level: 'CORE',
            desc: 'Structured Excel inventory work, clean Word formatting, and presentation decks.',
            used: ['Freelance Data Ops', 'Docs & Slides'],
            link: 'experience.html',
            linkText: 'View Experience'
        },
        canva: {
            name: 'Canva',
            type: 'Design Tool',
            level: 'WORKING',
            desc: 'Designing event brochures, tri-fold pamphlets, posters, and clean certificates.',
            used: ['RoboXTech\'26', 'Brochures & Posters'],
            link: '',
            linkText: ''
        },
        vb: {
            name: 'Visual Basic',
            type: 'Programming Language',
            level: 'FAMILIAR',
            desc: 'Simple form-based desktop applications and event-driven programming basics.',
            used: ['Coursework', 'Academic Labs'],
            link: '',
            linkText: ''
        },
        qbasic: {
            name: 'QBasic',
            type: 'Programming Language',
            level: 'FAMILIAR',
            desc: 'Early coding foundation built around loops, conditions, and basic flow logic.',
            used: ['Coding Foundations'],
            link: '',
            linkText: ''
        },
        flash: {
            name: 'Adobe Flash CS6',
            type: 'Animation & Media',
            level: 'FAMILIAR',
            desc: 'Timeline-based 2D vector animation and basic interactive media creation.',
            used: ['2D Animation', 'Creative Practice'],
            link: '',
            linkText: ''
        },
        audacity: {
            name: 'Audacity',
            type: 'Audio Tool',
            level: 'FAMILIAR',
            desc: 'Basic audio trimming, noise cleanup, and simple voiceover track editing.',
            used: ['Audio Editing', 'Side Projects'],
            link: '',
            linkText: ''
        }
    };

    const defaultState = {
        type: sType.textContent,
        name: sName.textContent,
        level: sLevel.textContent,
        desc: sDesc.textContent.trim(),
        used: Array.from(sUsed.querySelectorAll('span')).map(el => el.textContent),
        link: 'projects.html',
        linkText: 'View Projects'
    };

    let selectedHex = null;

    function renderUsedPills(items) {
        sUsed.innerHTML = '';
        items.forEach(item => {
            const span = document.createElement('span');
            span.textContent = item;
            sUsed.appendChild(span);
        });
    }

    function showSkill(data, imgEl) {
        if (!data) return;

        sType.textContent = data.type;
        sName.textContent = data.name;
        sLevel.textContent = data.level;
        sDesc.textContent = data.desc;
        renderUsedPills(data.used || []);

        if (imgEl) {
            sIcon.src = imgEl.getAttribute('src');
            sIcon.alt = imgEl.getAttribute('alt');
            sIcon.hidden = false;
            sPlaceholder.hidden = true;
        } else {
            sIcon.hidden = true;
            sPlaceholder.hidden = false;
        }

        if (data.link) {
            sBtn.href = data.link;
            sBtn.textContent = `${data.linkText || 'View Projects'} ↗`;
            if (data.link.startsWith('http')) {
                sBtn.target = '_blank';
                sBtn.rel = 'noopener noreferrer';
            } else {
                sBtn.removeAttribute('target');
                sBtn.removeAttribute('rel');
            }
            sBtn.hidden = false;
        } else {
            sBtn.hidden = true;
        }
    }

    function getCenter(el) {
        return {
            x: el.offsetLeft + el.offsetWidth / 2,
            y: el.offsetTop + el.offsetHeight / 2
        };
    }

    function clearHover() {
        hexes.forEach(h => h.classList.remove('hovered', 'near'));
    }

    hexes.forEach(hex => {
        const key = hex.dataset.skill;
        const img = hex.querySelector('img');

        hex.addEventListener('mouseenter', () => {
            clearHover();
            hex.classList.add('hovered');

            const c1 = getCenter(hex);
            const gap = parseFloat(getComputedStyle(hex.parentElement).columnGap) || 10;
            const maxDist = (hex.offsetWidth + gap) * 1.25;

            hexes.forEach(other => {
                if (other === hex || other === selectedHex) return;
                const c2 = getCenter(other);
                if (Math.hypot(c2.x - c1.x, c2.y - c1.y) < maxDist) {
                    other.classList.add('near');
                }
            });

            if (!selectedHex) {
                showSkill(skills[key], img);
            }
        });

        hex.addEventListener('click', () => {
            if (selectedHex === hex) {
                hex.classList.remove('selected');
                selectedHex = null;
                hexGrid.classList.remove('has-selected');
                return;
            }

            if (selectedHex) {
                selectedHex.classList.remove('selected');
            }

            selectedHex = hex;
            hex.classList.remove('near');
            hex.classList.add('selected');
            hexGrid.classList.add('has-selected');
            showSkill(skills[key], img);
        });
    });

    hexGrid.addEventListener('mouseleave', () => {
        clearHover();
        if (!selectedHex) {
            showSkill(defaultState, null);
        }
    });
}