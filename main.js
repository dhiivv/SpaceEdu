// Main JavaScript for SpaceEdu

// Video Modal Functionality - Load First!
document.addEventListener('DOMContentLoaded', function() {
    console.log('DOM loaded, initializing video modal...');
    
    const videoModal = document.getElementById('videoModal');
    const videoFrame = document.getElementById('videoFrame');
    const videoClose = document.querySelector('.video-close');
    const trailerBtn = document.getElementById('playTrailerBtn');

    // Solar System Tour Video URL (YouTube embed)
    const videoURL = 'https://www.youtube.com/embed/libKVRa01L8?autoplay=1&rel=0';

    console.log('Video modal elements found:', {
        modal: !!videoModal,
        frame: !!videoFrame,
        closeBtn: !!videoClose,
        trailerBtn: !!trailerBtn
    });

    if (trailerBtn) {
        console.log('Adding click listener to trailer button');
        trailerBtn.addEventListener('click', function(e) {
            e.preventDefault();
            e.stopPropagation();
            console.log('Play Trailer button clicked!');
            
            if (videoModal && videoFrame) {
                videoModal.style.display = 'flex';
                videoModal.classList.add('active');
                videoFrame.src = videoURL;
                document.body.style.overflow = 'hidden';
                console.log('Video modal opened with URL:', videoURL);
            } else {
                console.error('Video modal or frame not found!');
            }
        });
    } else {
        console.error('Trailer button not found!');
    }

    if (videoClose) {
        videoClose.addEventListener('click', function(e) {
            e.preventDefault();
            closeVideoModal();
        });
    }

    if (videoModal) {
        videoModal.addEventListener('click', function(e) {
            if (e.target === videoModal) {
                closeVideoModal();
            }
        });
    }

    function closeVideoModal() {
        console.log('Closing video modal');
        if (videoModal && videoFrame) {
            videoModal.classList.remove('active');
            videoModal.style.display = 'none';
            videoFrame.src = '';
            document.body.style.overflow = 'auto';
        }
    }

    // Close modal with Escape key
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && videoModal && videoModal.classList.contains('active')) {
            closeVideoModal();
        }
    });
});

// Smooth scrolling for anchor links (but not for #trailer)
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (href === '#trailer') {
            return; // Let the video modal handler take care of this
        }
        e.preventDefault();
        const target = document.querySelector(href);
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Navbar scroll effect
let lastScroll = 0;
const navbar = document.querySelector('.navbar');

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    
    if (currentScroll > 100) {
        navbar.style.background = 'rgba(10, 10, 15, 0.98)';
        navbar.style.boxShadow = '0 4px 20px rgba(99, 102, 241, 0.1)';
    } else {
        navbar.style.background = 'rgba(10, 10, 15, 0.95)';
        navbar.style.boxShadow = 'none';
    }
    
    lastScroll = currentScroll;
});

// Animate elements on scroll
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe all stat cards and info cards
document.querySelectorAll('.stat-card, .info-card').forEach(card => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(30px)';
    card.style.transition = 'all 0.6s ease-out';
    observer.observe(card);
});

// Counter animation for stats
function animateCounter(element, target, duration = 2000) {
    let start = 0;
    const increment = target / (duration / 16);
    
    const timer = setInterval(() => {
        start += increment;
        if (start >= target) {
            element.textContent = target;
            clearInterval(timer);
        } else {
            element.textContent = Math.floor(start);
        }
    }, 16);
}

// Trigger counter animation when stats section is visible
const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const numbers = entry.target.querySelectorAll('.stat-number');
            numbers.forEach(num => {
                const text = num.textContent;
                const value = parseInt(text.replace(/\D/g, ''));
                if (value && !num.classList.contains('animated')) {
                    num.classList.add('animated');
                    const suffix = text.replace(/[0-9]/g, '');
                    animateCounter(num, value, 2000);
                    setTimeout(() => {
                        num.textContent = text;
                    }, 2000);
                }
            });
            statsObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.5 });

const statsSection = document.querySelector('.stats');
if (statsSection) {
    statsObserver.observe(statsSection);
}

// Add parallax effect to starry background
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const stars1 = document.querySelector('.stars');
    const stars2 = document.querySelector('.stars2');
    const stars3 = document.querySelector('.stars3');
    
    if (stars1) stars1.style.transform = `translateY(${scrolled * 0.5}px)`;
    if (stars2) stars2.style.transform = `translateY(${scrolled * 0.3}px)`;
    if (stars3) stars3.style.transform = `translateY(${scrolled * 0.1}px)`;
});

// Mobile menu toggle (for future implementation)
const createMobileMenu = () => {
    // This can be enhanced later if needed
    console.log('Mobile menu functionality ready');
};

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    createMobileMenu();
    console.log('SpaceEdu initialized');
});
