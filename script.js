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

// Contact page: real email submit via Web3Forms
const contactForm = document.getElementById('contact_form');
const formStatus = document.getElementById('form_status');

if (contactForm && formStatus) {
    contactForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        const submitBtn = contactForm.querySelector('.submit_btn');
        const originalText = submitBtn.textContent;

        submitBtn.textContent = 'Sending...';
        submitBtn.disabled = true;
        formStatus.style.color = '#4A4A4A';
        formStatus.textContent = 'Sending your message...';

        try {
            const formData = new FormData(contactForm);
            const response = await fetch('https://api.web3forms.com/submit', {
                method: 'POST',
                body: formData
            });
            const result = await response.json();

            if (result.success) {
                formStatus.style.color = '#15803D';
                formStatus.textContent = 'Thanks! Your message has been sent to my inbox.';
                contactForm.reset();
            } else {
                formStatus.style.color = '#DC2626';
                formStatus.textContent = 'Something went wrong. Please email me directly.';
            }
        } catch (error) {
            formStatus.style.color = '#DC2626';
            formStatus.textContent = 'Network error. Please try again later.';
        } finally {
            submitBtn.textContent = originalText;
            submitBtn.disabled = false;
            setTimeout(() => {
                formStatus.textContent = '';
            }, 5000);
        }
    });
}
// Skills page: json fecth karke + fixed card + active/inactive buttons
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

    let skills = {};

    fetch('./skills.json')
        .then(response => {
            if (!response.ok) {
                throw new Error(`HTTP Error: ${response.status} (skills.json nahi mili)`);
            }
            return response.json();
        })
        .then(data => {
            skills = data;
        })
        .catch(err => {
            console.error('JSON Load Error:', err);
            sDesc.textContent = 'Live Server se open karo taaki skills.json load ho sake.';
        });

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

    if (sBtn) {
        sBtn.addEventListener('click', (e) => {
            if (sBtn.classList.contains('inactive')) {
                e.preventDefault();
            }
        });
    }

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

        if (sBtn) {
            if (data.link) {
                sBtn.classList.remove('inactive');
                sBtn.setAttribute('href', data.link);
                sBtn.removeAttribute('aria-disabled');
                sBtn.removeAttribute('tabindex');
                sBtn.textContent = `${data.linkText || 'View Projects'} ↗`;

                if (data.link.startsWith('http')) {
                    sBtn.target = '_blank';
                    sBtn.rel = 'noopener noreferrer';
                } else {
                    sBtn.removeAttribute('target');
                    sBtn.removeAttribute('rel');
                }
            } else {
                sBtn.classList.add('inactive');
                sBtn.removeAttribute('href');
                sBtn.removeAttribute('target');
                sBtn.removeAttribute('rel');
                sBtn.setAttribute('aria-disabled', 'true');
                sBtn.setAttribute('tabindex', '-1');
                sBtn.textContent = 'View Projects';
            }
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

// Work Experience page: dynamic zig-zag track + scroll draw + card slide-in
const expTimeline = document.getElementById('exp_timeline');

if (expTimeline) {
    const svg = document.getElementById('exp_line_svg');
    const grad = document.getElementById('exp_track_grad');
    const lineBase = document.getElementById('exp_line_base');
    const lineDraw = document.getElementById('exp_line_draw');
    const rows = expTimeline.querySelectorAll('.exp_row');
    const nodes = expTimeline.querySelectorAll('.exp_node');
    const cards = expTimeline.querySelectorAll('.exp_card');

    let totalLen = 0;
    let firstDraw = true;

    function getCenterInTimeline(el) {
        let x = el.offsetWidth / 2;
        let y = el.offsetHeight / 2;
        let cur = el;
        while (cur && cur !== expTimeline) {
            x += cur.offsetLeft;
            y += cur.offsetTop;
            cur = cur.offsetParent;
        }
        return { x, y };
    }

    function updateLineProgress() {
        if (!totalLen) return;
        const rect = expTimeline.getBoundingClientRect();
        const triggerY = window.innerHeight * 0.88;
        const raw = (triggerY - rect.top) / (rect.height || 1);
        const progress = Math.max(0.1, Math.min(1, raw));
        lineDraw.style.strokeDashoffset = totalLen * (1 - progress);
    }

    function drawTrack() {
        if (nodes.length < 2 || rows.length < 2) return;

        const w = expTimeline.offsetWidth;
        const h = expTimeline.offsetHeight;
        svg.setAttribute('viewBox', `0 0 ${w} ${h}`);

        const isMobile = window.innerWidth <= 860;
        const pts = Array.from(nodes).map(getCenterInTimeline);

        grad.setAttribute('x1', '0');
        grad.setAttribute('y1', pts[0].y);
        grad.setAttribute('x2', '0');
        grad.setAttribute('y2', pts[pts.length - 1].y);

        let d = `M ${pts[0].x} ${pts[0].y}`;
        for (let i = 0; i < pts.length - 1; i++) {
            const a = pts[i];
            const b = pts[i + 1];

            if (isMobile) {
                d += ` L ${b.x} ${b.y}`;
            } else {
                const rowABottom = rows[i].offsetTop + rows[i].offsetHeight;
                const rowBTop = rows[i + 1].offsetTop;
                const midY = (rowABottom + rowBTop) / 2;
                const r = Math.min(22, Math.abs(b.x - a.x) / 2, Math.abs(midY - a.y), Math.abs(b.y - midY));
                const dir = b.x > a.x ? 1 : -1;

                d += ` L ${a.x} ${midY - r}`
                   + ` Q ${a.x} ${midY} ${a.x + dir * r} ${midY}`
                   + ` L ${b.x - dir * r} ${midY}`
                   + ` Q ${b.x} ${midY} ${b.x} ${midY + r}`
                   + ` L ${b.x} ${b.y}`;
            }
        }

        lineBase.setAttribute('d', d);
        lineDraw.setAttribute('d', d);

        totalLen = lineDraw.getTotalLength();
        lineDraw.style.strokeDasharray = totalLen;

        if (firstDraw) {
            lineDraw.style.transition = 'none';
            lineDraw.style.strokeDashoffset = totalLen;
            lineDraw.getBoundingClientRect();
            lineDraw.style.transition = 'stroke-dashoffset 1.2s cubic-bezier(0.22, 1, 0.36, 1)';
            firstDraw = false;
        } else {
            lineDraw.style.transition = 'stroke-dashoffset 0.25s ease-out';
        }

        updateLineProgress();
    }

    const cardObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add('show');
            } else if (entry.boundingClientRect.top > 0) {
                entry.target.classList.remove('show');
            }
        });
    }, {
        threshold: 0.14
    });

    cards.forEach(card => cardObserver.observe(card));

    drawTrack();
    window.addEventListener('load', drawTrack);
    window.addEventListener('resize', drawTrack);
    window.addEventListener('scroll', updateLineProgress, { passive: true });
    if (document.fonts && document.fonts.ready) {
        document.fonts.ready.then(drawTrack);
    }
}