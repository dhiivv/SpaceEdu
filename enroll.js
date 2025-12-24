// Enroll page functionality

// Course card interactions
const courseCards = document.querySelectorAll('.course-card');
const enrollButtons = document.querySelectorAll('.course-card .btn');

// Animate course cards on scroll
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, index) => {
        if (entry.isIntersecting) {
            setTimeout(() => {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }, index * 100);
        }
    });
}, observerOptions);

courseCards.forEach(card => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(30px)';
    card.style.transition = 'all 0.6s ease-out';
    observer.observe(card);
});

// Handle enroll button clicks
enrollButtons.forEach(button => {
    button.addEventListener('click', (e) => {
        e.preventDefault();
        const courseName = button.closest('.course-card').querySelector('h3').textContent;
        
        // Scroll to enrollment form
        document.querySelector('.enrollment-form-section').scrollIntoView({ 
            behavior: 'smooth' 
        });
        
        // Pre-select the course in the form
        const courseSelect = document.getElementById('course');
        if (courseSelect) {
            // Map course names to select values
            const courseMap = {
                'Introduction to Space Exploration': 'intro',
                'Planetary Science Fundamentals': 'planetary',
                'Amateur Astronomy Workshop': 'astronomy',
                'Orbital Mechanics & Spacecraft Design': 'orbital',
                'Cosmology & The Universe': 'cosmology',
                'Space Career Pathways': 'career'
            };
            
            const value = courseMap[courseName];
            if (value) {
                courseSelect.value = value;
            }
        }
    });
});

// Handle enrollment form submission
const enrollmentForm = document.getElementById('enrollmentForm');
if (enrollmentForm) {
    enrollmentForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Get form data
        const formData = {
            fullName: document.getElementById('fullName').value,
            email: document.getElementById('email').value,
            phone: document.getElementById('phone').value,
            course: document.getElementById('course').value,
            experience: document.getElementById('experience').value,
            message: document.getElementById('message').value,
            newsletter: document.getElementById('newsletter').checked
        };
        
        console.log('Enrollment form submitted:', formData);
        
        // Show success message
        const formContainer = enrollmentForm.closest('.form-container');
        const successMessage = document.createElement('div');
        successMessage.style.cssText = `
            padding: 2rem;
            background: rgba(34, 197, 94, 0.1);
            border: 1px solid rgba(34, 197, 94, 0.3);
            border-radius: 12px;
            text-align: center;
            margin-top: 2rem;
        `;
        successMessage.innerHTML = `
            <h3 style="color: #22c55e; margin-bottom: 1rem;">Enrollment Successful! 🎉</h3>
            <p style="color: var(--text-secondary);">
                Thank you for enrolling, ${formData.fullName}! 
                We've sent a confirmation email to ${formData.email}.
            </p>
        `;
        
        formContainer.appendChild(successMessage);
        
        // Reset form
        enrollmentForm.reset();
        
        // Remove success message after 5 seconds
        setTimeout(() => {
            successMessage.remove();
        }, 5000);
    });
}

// Testimonial cards animation
const testimonialCards = document.querySelectorAll('.testimonial-card');
testimonialCards.forEach((card, index) => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(30px)';
    card.style.transition = `all 0.6s ease-out ${index * 0.15}s`;
});

const testimonialObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, { threshold: 0.1 });

testimonialCards.forEach(card => testimonialObserver.observe(card));

// Form validation enhancements
const requiredFields = enrollmentForm?.querySelectorAll('[required]');
requiredFields?.forEach(field => {
    field.addEventListener('invalid', (e) => {
        e.preventDefault();
        field.style.borderColor = '#ef4444';
    });
    
    field.addEventListener('input', () => {
        if (field.validity.valid) {
            field.style.borderColor = 'var(--card-border)';
        }
    });
});

console.log('Enroll page initialized');
