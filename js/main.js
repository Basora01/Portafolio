// Main JavaScript - Portfolio

document.addEventListener('DOMContentLoaded', () => {

    // Custom Cursor
    const cursorDot = document.querySelector('[data-cursor-dot]');
    const cursorOutline = document.querySelector('[data-cursor-outline]');

    window.addEventListener('mousemove', (e) => {
        const posX = e.clientX;
        const posY = e.clientY;

        cursorDot.style.left = `${posX}px`;
        cursorDot.style.top = `${posY}px`;

        // Add some small delay/lag for the outline to make it feel organic
        cursorOutline.animate({
            left: `${posX}px`,
            top: `${posY}px`
        }, { duration: 500, fill: 'forwards' });
    });

    // Mobile Menu Toggle
    const menuBtn = document.querySelector('.menu-btn');
    const mobileMenu = document.querySelector('.mobile-menu');
    const mobileLinks = document.querySelectorAll('.mobile-link');
    const bars = document.querySelectorAll('.bar');

    menuBtn.addEventListener('click', () => {
        mobileMenu.classList.toggle('active');

        // Hamburger animation toggle
        if (mobileMenu.classList.contains('active')) {
            bars[0].style.transform = 'rotate(45deg) translate(5px, 6px)';
            bars[1].style.opacity = '0';
            bars[2].style.transform = 'rotate(-45deg) translate(5px, -6px)';
        } else {
            bars[0].style.transform = 'none';
            bars[1].style.opacity = '1';
            bars[2].style.transform = 'none';
        }
    });

    mobileLinks.forEach(link => {
        link.addEventListener('click', () => {
            mobileMenu.classList.remove('active');
            bars[0].style.transform = 'none';
            bars[1].style.opacity = '1';
            bars[2].style.transform = 'none';
        });
    });

    // Scroll Reveal Animation using Intersection Observer
    const revealElements = document.querySelectorAll('[data-reveal], .reveal-text');

    const revealCallback = (entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');

                // Animate progress bars if they are within a revealed container
                if (entry.target.querySelector('.progress')) {
                    const progressBar = entry.target.querySelector('.progress');
                    // Reset width to force animation or just let CSS handle it if 0 -> width
                }

                observer.unobserve(entry.target); // Reveal only once
            }
        });
    };

    const revealOptions = {
        threshold: 0.15, // Trigger when 15% of element is visible
        rootMargin: "0px 0px -50px 0px"
    };

    const revealObserver = new IntersectionObserver(revealCallback, revealOptions);

    revealElements.forEach(el => revealObserver.observe(el));

    // Skill Bar Animation Trigger specifically
    const skillSection = document.getElementById('skills');
    const skillBars = document.querySelectorAll('.progress');

    const skillObserver = new IntersectionObserver((entries) => {
        if (entries[0].isIntersecting) {
            skillBars.forEach(bar => {
                // Determine width from inline style or data attribute conceptually, 
                // but since inline styles are set in HTML, we just need to 'refresh' or ensure transition happens.
                // The logical CSS setup has width set, but we can set it to 0 initially in JS and then fill it here for cleaner effect.
                const targetWidth = bar.style.width;
                bar.style.width = '0';
                setTimeout(() => {
                    bar.style.width = targetWidth;
                }, 100);
            });
            skillObserver.disconnect();
        }
    }, { threshold: 0.3 });

    if (skillSection) {
        skillObserver.observe(skillSection);
    }
});
