// Main Interactions

// Mobile Menu Toggle
const menuToggle = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');

if (menuToggle) {
    menuToggle.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        // Simple GSAP animation for mobile menu
        if (navLinks.classList.contains('active')) {
            gsap.fromTo('.nav-links li',
                { opacity: 0, x: 20 },
                { opacity: 1, x: 0, stagger: 0.1, duration: 0.3 }
            );
            navLinks.style.display = 'flex';
            navLinks.style.flexDirection = 'column';
            navLinks.style.position = 'absolute';
            navLinks.style.top = '70px';
            navLinks.style.right = '20px';
            navLinks.style.background = 'rgba(5, 5, 16, 0.9)';
            navLinks.style.padding = '20px';
            navLinks.style.borderRadius = '10px';
            navLinks.style.border = '1px solid var(--glass-border)';
        } else {
            navLinks.style.display = 'none'; // Or revert to css media query state
            // Better to handle this via CSS class toggle and CSS transitions, 
            // but for quick JS implementation:
            if (window.innerWidth > 768) navLinks.style.display = 'flex';
        }
    });
}


// Theme Toggle
const themeToggle = document.querySelector('.theme-toggle');
const themeIcon = themeToggle ? themeToggle.querySelector('i') : null;

// Check for saved theme preference
const savedTheme = localStorage.getItem('theme');
if (savedTheme === 'light') {
    document.documentElement.setAttribute('data-theme', 'light');
    if (themeIcon) {
        themeIcon.classList.remove('fa-moon');
        themeIcon.classList.add('fa-sun');
    }
}

if (themeToggle) {
    themeToggle.addEventListener('click', () => {
        const currentTheme = document.documentElement.getAttribute('data-theme');

        if (currentTheme === 'light') {
            document.documentElement.removeAttribute('data-theme');
            localStorage.setItem('theme', 'dark');
            if (themeIcon) {
                themeIcon.classList.remove('fa-sun');
                themeIcon.classList.add('fa-moon');
            }
        } else {
            document.documentElement.setAttribute('data-theme', 'light');
            localStorage.setItem('theme', 'light');
            if (themeIcon) {
                themeIcon.classList.remove('fa-moon');
                themeIcon.classList.add('fa-sun');
            }
        }
    });
}

// Vanilla Tilt Initialization
if (typeof VanillaTilt !== 'undefined') {
    VanillaTilt.init(document.querySelectorAll(".glass-panel"), {
        max: 5,
        speed: 400,
        glare: true,
        "max-glare": 0.1,
    });
}

// Live AI Demo: Sentiment Analysis Simulation
const analyzeBtn = document.getElementById('analyze-btn');
const sentimentInput = document.getElementById('sentiment-input');
const sentimentResult = document.getElementById('sentiment-result');
const confidenceResult = document.getElementById('confidence-result');
const demoOrb = document.getElementById('demo-orb');

if (analyzeBtn && sentimentInput) {
    analyzeBtn.addEventListener('click', () => {
        const text = sentimentInput.value.trim();

        if (!text) {
            alert('Please enter some text to analyze.');
            return;
        }

        // Simulate "Processing" state
        analyzeBtn.textContent = 'Processing...';
        analyzeBtn.disabled = true;
        demoOrb.style.animation = 'pulse-ring 0.5s infinite'; // Fast pulse

        setTimeout(() => {
            // Fake Analysis Logic
            const positiveWords = ['good', 'great', 'awesome', 'amazing', 'love', 'happy', 'excellent'];
            const negativeWords = ['bad', 'terrible', 'hate', 'sad', 'poor', 'awful', 'worst'];

            let score = 0;
            const words = text.toLowerCase().split(/\s+/);

            words.forEach(word => {
                if (positiveWords.includes(word)) score += 1;
                if (negativeWords.includes(word)) score -= 1;
            });

            // Determine Result
            let sentiment = 'Neutral';
            let color = '#555'; // Grey
            let confidence = Math.random() * 20 + 50; // Random 50-70% for neutral

            if (score > 0) {
                sentiment = 'Positive';
                color = '#00ff88'; // Green
                confidence = Math.min(Math.random() * 20 + 75 + (score * 5), 99.9);
            } else if (score < 0) {
                sentiment = 'Negative';
                color = '#ff0055'; // Red
                confidence = Math.min(Math.random() * 20 + 75 + (Math.abs(score) * 5), 99.9);
            }

            // Update UI
            sentimentResult.textContent = sentiment;
            sentimentResult.style.color = color;
            confidenceResult.textContent = confidence.toFixed(1) + '%';
            demoOrb.style.background = color;
            demoOrb.style.boxShadow = `0 0 30px ${color}`;
            demoOrb.style.animation = 'none'; // Stop fast pulse

            analyzeBtn.textContent = 'Process Data';
            analyzeBtn.disabled = false;

            // Trigger a GSAP shake if negative, bounce if positive
            if (sentiment === 'Negative') {
                gsap.to(demoOrb, { x: 5, duration: 0.1, repeat: 5, yoyo: true });
            } else if (sentiment === 'Positive') {
                gsap.to(demoOrb, { scale: 1.2, duration: 0.2, yoyo: true, repeat: 1 });
            }

        }, 1500); // 1.5s simulated delay
    });
}
