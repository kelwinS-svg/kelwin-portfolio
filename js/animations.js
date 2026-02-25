// Register ScrollTrigger
gsap.registerPlugin(ScrollTrigger);

// Initial Page Load Animation
window.addEventListener('load', () => {
    const tl = gsap.timeline();

    tl.from('.logo', { opacity: 0, y: -20, duration: 1, ease: 'power3.out' })
        .from('.nav-links li', { opacity: 0, y: -20, duration: 0.8, stagger: 0.1, ease: 'power3.out' }, '-=0.5')
        .from('.hero-content h1', { opacity: 0, scale: 0.8, duration: 1, ease: 'back.out(1.7)' }, '-=0.5')
        .from('.hero-content .subtitle', { opacity: 0, y: 20, duration: 0.8 }, '-=0.5')
        .from('.hero-content p', { opacity: 0, y: 20, duration: 0.8 }, '-=0.5')
        .from('.cta-buttons a', { opacity: 0, y: 20, stagger: 0.2, duration: 0.8 }, '-=0.5')
        .from('.scroll-indicator', { opacity: 0, y: 20, duration: 1 }, '-=0.5');

    // Glitch Effect for Hero Title
    const glitchText = document.querySelector('.glitch-text');
    if (glitchText) {
        // Simple manual glitch animation using CSS classes or text replacement could go here
        // For now, we rely on the CSS animation or add a GSAP twitch
        gsap.to(glitchText, {
            skewX: 5,
            duration: 0.1,
            repeat: -1,
            yoyo: true,
            repeatDelay: 2, // Random glitches
            ease: "power1.inOut"
        });
    }
});

// Scroll Animations for Sections
const sections = document.querySelectorAll('section:not(#hero)');

sections.forEach(section => {
    gsap.from(section.querySelector('.glass-panel') || section.children, {
        scrollTrigger: {
            trigger: section,
            start: "top 80%",
            end: "bottom 20%",
            toggleActions: "play none none reverse"
        },
        opacity: 0,
        y: 50,
        duration: 1,
        ease: 'power3.out'
    });
});

// Skills Animation
const skillTags = document.querySelectorAll('.skill-tag');
gsap.from(skillTags, {
    scrollTrigger: {
        trigger: '#skills',
        start: "top 70%"
    },
    opacity: 0,
    scale: 0,
    stagger: 0.05,
    duration: 0.5,
    ease: 'back.out(1.7)'
});

// Project Cards Stagger
const projectCards = document.querySelectorAll('.project-card');
gsap.from(projectCards, {
    scrollTrigger: {
        trigger: '#projects',
        start: "top 70%"
    },
    opacity: 0,
    y: 100,
    rotation: 5,
    stagger: 0.2,
    duration: 0.8,
    ease: 'power2.out'
});

// Timeline Animation
const timelineItems = document.querySelectorAll('.timeline-item');
timelineItems.forEach((item, index) => {
    // Animate the dot
    gsap.from(item.querySelector('.timeline-dot'), {
        scrollTrigger: {
            trigger: item,
            start: "top 80%"
        },
        scale: 0,
        duration: 0.5,
        ease: 'back.out(1.7)'
    });

    // Animate the content
    gsap.from(item.querySelector('.timeline-content'), {
        scrollTrigger: {
            trigger: item,
            start: "top 80%"
        },
        opacity: 0,
        x: index % 2 === 0 ? 50 : -50, // Alternate sides if we had a centered timeline, otherwise just slide in
        duration: 0.8,
        ease: 'power3.out'
    });
});

// Contact Form Input Animation
const formGroups = document.querySelectorAll('.form-group');
gsap.from(formGroups, {
    scrollTrigger: {
        trigger: '#contact',
        start: "top 70%"
    },
    opacity: 0,
    x: -30,
    stagger: 0.1,
    duration: 0.5,
    ease: 'power2.out'
});

// 3D Canvas Scroll Parallax (Linking Scroll to Three.js helper)
// We can dispatch events or update a global variable that three-scene.js listens to
// Or directly access the canvas style (less performant for 3D logic, but works for style)
gsap.to('#bg-canvas', {
    scrollTrigger: {
        trigger: 'body',
        start: "top top",
        end: "bottom bottom",
        scrub: 1
    },
    y: 100, // Parallax move the canvas slightly
    ease: 'none'
});
