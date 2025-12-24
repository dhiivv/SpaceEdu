// Observatory page functionality

// Update moon phase based on current date
function updateMoonPhase() {
    const now = new Date();
    const year = now.getFullYear();
    const month = now.getMonth();
    const day = now.getDate();
    
    // Simple moon phase calculation (approximation)
    const c = Math.floor((year - 2000) * 12.3685);
    const e = (c + month + day) % 30;
    
    const moonShadow = document.getElementById('moonShadow');
    const phaseName = document.getElementById('phaseName');
    
    if (moonShadow) {
        // Adjust shadow position based on phase
        const shadowPosition = (e / 30) * 100;
        moonShadow.style.right = `${100 - shadowPosition}%`;
        
        // Determine phase name
        if (e < 2) {
            phaseName.textContent = 'New Moon';
        } else if (e < 7) {
            phaseName.textContent = 'Waxing Crescent';
        } else if (e < 9) {
            phaseName.textContent = 'First Quarter';
        } else if (e < 14) {
            phaseName.textContent = 'Waxing Gibbous';
        } else if (e < 16) {
            phaseName.textContent = 'Full Moon';
        } else if (e < 21) {
            phaseName.textContent = 'Waning Gibbous';
        } else if (e < 23) {
            phaseName.textContent = 'Last Quarter';
        } else {
            phaseName.textContent = 'Waning Crescent';
        }
    }
}

// Update sun times (using placeholder data)
function updateSunTimes() {
    const now = new Date();
    const sunrise = document.getElementById('sunrise');
    const sunset = document.getElementById('sunset');
    const dayLength = document.getElementById('dayLength');
    
    if (sunrise && sunset && dayLength) {
        // These would typically come from an API based on user location
        // Using placeholder values for demonstration
        const sunriseTime = new Date(now);
        sunriseTime.setHours(6, 42, 0);
        
        const sunsetTime = new Date(now);
        sunsetTime.setHours(17, 18, 0);
        
        sunrise.textContent = sunriseTime.toLocaleTimeString('en-US', { 
            hour: 'numeric', 
            minute: '2-digit' 
        });
        
        sunset.textContent = sunsetTime.toLocaleTimeString('en-US', { 
            hour: 'numeric', 
            minute: '2-digit' 
        });
        
        const diff = sunsetTime - sunriseTime;
        const hours = Math.floor(diff / (1000 * 60 * 60));
        const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
        dayLength.textContent = `${hours}h ${minutes}m`;
    }
}

// Simulate ISS position updates
function updateISSPosition() {
    const issIcon = document.getElementById('issIcon');
    const issLat = document.getElementById('issLat');
    const issLon = document.getElementById('issLon');
    const issAlt = document.getElementById('issAlt');
    const issVel = document.getElementById('issVel');
    
    if (issLat && issLon && issAlt && issVel) {
        // Simulated data - in production, this would come from an ISS tracking API
        const lat = (Math.random() * 180 - 90).toFixed(2);
        const lon = (Math.random() * 360 - 180).toFixed(2);
        const alt = (400 + Math.random() * 20).toFixed(0);
        const vel = (27500 + Math.random() * 200).toFixed(0);
        
        issLat.textContent = `${Math.abs(lat)}° ${lat >= 0 ? 'N' : 'S'}`;
        issLon.textContent = `${Math.abs(lon)}° ${lon >= 0 ? 'E' : 'W'}`;
        issAlt.textContent = `${alt} km`;
        issVel.textContent = `${vel} km/h`;
    }
}

// Notify button handler
const notifyBtn = document.getElementById('notifyBtn');
if (notifyBtn) {
    notifyBtn.addEventListener('click', () => {
        if ('Notification' in window) {
            Notification.requestPermission().then(permission => {
                if (permission === 'granted') {
                    notifyBtn.textContent = 'Notification Set ✓';
                    notifyBtn.style.background = 'var(--secondary)';
                    
                    // Show confirmation
                    setTimeout(() => {
                        notifyBtn.textContent = 'Notify Me';
                        notifyBtn.style.background = '';
                    }, 3000);
                } else {
                    alert('Please enable notifications to receive ISS pass alerts.');
                }
            });
        } else {
            alert('Your browser does not support notifications.');
        }
    });
}

// Animate cards on scroll
const cards = document.querySelectorAll('.sky-card, .event-card');
cards.forEach((card, index) => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(30px)';
    card.style.transition = `all 0.6s ease-out ${index * 0.1}s`;
});

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, { threshold: 0.1 });

cards.forEach(card => observer.observe(card));

// Initialize
updateMoonPhase();
updateSunTimes();
updateISSPosition();

// Update ISS position every 5 seconds
setInterval(updateISSPosition, 5000);

console.log('Observatory page initialized');
