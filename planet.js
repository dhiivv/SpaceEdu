// Planet page interactive features

// Season slider functionality
const seasonSlider = document.getElementById('seasonSlider');
const earthPosition = document.getElementById('earthPosition');
const seasonName = document.getElementById('seasonName');
const seasonDesc = document.getElementById('seasonDesc');

if (seasonSlider && earthPosition) {
    const seasonData = [
        {
            name: "Northern Summer Solstice",
            desc: "The Northern Hemisphere is tilted toward the Sun, receiving the most direct sunlight. This creates the longest day of the year in the north and the shortest in the south.",
            range: [0, 45]
        },
        {
            name: "Northern Fall Equinox",
            desc: "Day and night are approximately equal in length across the globe. The Sun crosses the celestial equator heading south.",
            range: [46, 135]
        },
        {
            name: "Northern Winter Solstice",
            desc: "The Northern Hemisphere is tilted away from the Sun, receiving less direct sunlight. This creates the shortest day of the year in the north and the longest in the south.",
            range: [136, 225]
        },
        {
            name: "Northern Spring Equinox",
            desc: "Day and night are approximately equal in length across the globe. The Sun crosses the celestial equator heading north.",
            range: [226, 315]
        },
        {
            name: "Northern Summer Solstice",
            desc: "The Northern Hemisphere is tilted toward the Sun, receiving the most direct sunlight. This creates the longest day of the year in the north and the shortest in the south.",
            range: [316, 360]
        }
    ];

    seasonSlider.addEventListener('input', (e) => {
        const angle = e.target.value;
        
        // Rotate Earth's position around the orbit
        earthPosition.style.transform = `translateX(-50%) rotate(${angle}deg) translateX(175px) rotate(-${angle}deg)`;
        
        // Update season information
        const currentSeason = seasonData.find(season => 
            angle >= season.range[0] && angle <= season.range[1]
        );
        
        if (currentSeason && seasonName && seasonDesc) {
            seasonName.textContent = currentSeason.name;
            seasonDesc.textContent = currentSeason.desc;
        }
    });
}

// Animate glance cards on scroll
const glanceCards = document.querySelectorAll('.glance-card');
glanceCards.forEach((card, index) => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(30px)';
    card.style.transition = `all 0.6s ease-out ${index * 0.1}s`;
});

const glanceObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, { threshold: 0.1 });

glanceCards.forEach(card => glanceObserver.observe(card));

// Animate timeline items
const timelineItems = document.querySelectorAll('.timeline-item');
timelineItems.forEach((item, index) => {
    item.style.opacity = '0';
    item.style.transform = 'translateX(-30px)';
    item.style.transition = `all 0.6s ease-out ${index * 0.15}s`;
});

const timelineObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateX(0)';
        }
    });
}, { threshold: 0.1 });

timelineItems.forEach(item => timelineObserver.observe(item));

// Animate footprint cards
const footprintCards = document.querySelectorAll('.footprint-card');
footprintCards.forEach((card, index) => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(30px)';
    card.style.transition = `all 0.6s ease-out ${index * 0.1}s`;
});

const footprintObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, { threshold: 0.1 });

footprintCards.forEach(card => footprintObserver.observe(card));

// Planet sphere rotation effect
const planetSphere = document.querySelector('.planet-sphere');
if (planetSphere) {
    let rotation = 0;
    setInterval(() => {
        rotation += 0.1;
        planetSphere.style.background = `radial-gradient(circle at ${30 + Math.sin(rotation) * 10}% ${30 + Math.cos(rotation) * 10}%, #4a90e2, #2e7d32, #1a5490)`;
    }, 50);
}

// Add hover effect for "read more" links
const readMoreLinks = document.querySelectorAll('.read-more');
readMoreLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        // This would navigate to a blog post in a real implementation
        console.log('Navigate to deep dive article');
    });
});

// Parallax effect for planet page
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const planetHero = document.querySelector('.planet-hero');
    
    if (planetHero && scrolled < window.innerHeight) {
        planetHero.style.transform = `translateY(${scrolled * 0.3}px)`;
        planetHero.style.opacity = 1 - (scrolled / window.innerHeight) * 0.5;
    }
});

// Initialize seasonal position
if (seasonSlider) {
    seasonSlider.value = 0;
    seasonSlider.dispatchEvent(new Event('input'));
}

console.log('Planet page interactive features initialized');
